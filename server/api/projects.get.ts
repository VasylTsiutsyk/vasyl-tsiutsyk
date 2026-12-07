import type { PortfolioProject } from '~/types/project';

interface SquidexField<T> { iv?: T }
interface SquidexProjectData {
  title?: SquidexField<string>;
  link?: SquidexField<string>;
  img?: SquidexField<string[]>;
  technologies?: SquidexField<Array<{ technology: string }>>;
  priority?: SquidexField<number>;
  summary?: SquidexField<string>;
  role?: SquidexField<string>;
  outcome?: SquidexField<string>;
}
interface SquidexProject { id: string; data: SquidexProjectData }
interface SquidexResponse { items: SquidexProject[] }
interface TokenResponse { access_token: string }

function field<T>(value: SquidexField<T> | T | undefined): T | undefined {
  if (value === undefined) return undefined;
  return typeof value === 'object' && value !== null && 'iv' in value
    ? (value as SquidexField<T>).iv
    : value as T;
}

export default defineEventHandler(async (): Promise<PortfolioProject[]> => {
  const clientId = process.env.SQUIDEX_CLIENT_ID;
  const clientSecret = process.env.SQUIDEX_CLIENT_SECRET;
  const appName = process.env.SQUIDEX_APP_NAME;

  if (!clientId || !clientSecret || !appName) {
    throw createError({ statusCode: 503, statusMessage: 'Squidex configuration is missing.' });
  }

  try {
    const token = await $fetch<TokenResponse>('https://cloud.squidex.io/identity-server/connect/token', {
      method: 'POST',
      body: new URLSearchParams({ grant_type: 'client_credentials', client_id: clientId, client_secret: clientSecret, scope: 'squidex-api' }),
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    const response = await $fetch<SquidexResponse>(`https://cloud.squidex.io/api/content/${appName}/projects`, {
      headers: { Authorization: `Bearer ${token.access_token}` },
    });

    if (!response.items.length) {
      throw new Error('Squidex returned no projects.');
    }

    return response.items.map(({ id, data }) => {
      const imageId = field(data.img)?.[0];
      return {
        id,
        title: field(data.title) ?? 'Untitled project',
        imageUrl: imageId ? `https://cloud.squidex.io/api/assets/${appName}/${imageId}` : null,
        link: /^https?:\/\//i.test(field(data.link) ?? '') ? field(data.link) ?? null : null,
        technologies: (field(data.technologies) ?? []).map((item) => item.technology).filter(Boolean),
        priority: field(data.priority) ?? null,
        summary: field(data.summary) ?? null,
        role: field(data.role) ?? null,
        outcome: field(data.outcome) ?? null,
      };
    });
  } catch (error) {
    console.error('Unable to load Squidex projects.', error);
    throw createError({ statusCode: 503, statusMessage: 'Unable to load portfolio projects.' });
  }
});
