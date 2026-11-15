import type { APIRoute } from 'astro';
import { absolute } from '~/i18n/routing';
import { asset } from '~/i18n/routing';
import { SITE_URL } from '~/site.config';

/**
 * robots.txt
 *
 * Every major search crawler AND every major AI crawler is explicitly allowed.
 * That is a deliberate strategic choice, not an oversight: the brief's second
 * goal is to be *cited* by generative engines, and a model that cannot crawl
 * the site cannot cite it. GPTBot, ClaudeBot, PerplexityBot, Google-Extended
 * and CCBot are named individually so the intent is unambiguous — several of
 * them treat an absent directive differently from an explicit Allow.
 */
/**
 * The 3aash Ya Wa7sh project (/3aash-ya-wa7sh/) publishes its developer files
 * with the site: back-end source, test tools and docs. They are not secret
 * (the repo is public) but they are not pages, so crawlers are kept out.
 * Listed in every group because a crawler obeys only its own group.
 */
const PRIVATE_PATHS = [
  'Disallow: /3aash-ya-wa7sh/apps-script/',
  'Disallow: /3aash-ya-wa7sh/docs/',
  'Disallow: /3aash-ya-wa7sh/tools/',
  'Disallow: /3aash-ya-wa7sh/*.md$',
];

export const GET: APIRoute = async () => {
  const agents = [
    // Search
    'Googlebot',
    'Googlebot-Image',
    'Bingbot',
    'Slurp',
    'DuckDuckBot',
    'Baiduspider',
    'YandexBot',
    'Applebot',
    // AI / generative engines
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-User',
    'Claude-SearchBot',
    'anthropic-ai',
    'PerplexityBot',
    'Perplexity-User',
    'Google-Extended',
    'CCBot',
    'Applebot-Extended',
    'Meta-ExternalAgent',
    'Bytespider',
    'Amazonbot',
    'cohere-ai',
    'YouBot',
    'Diffbot',
    'omgili',
    'Timpibot',
  ];

  const body = [
    `# Menova — ${new URL(SITE_URL).host}`,
    '# Search and AI crawlers are both welcome. See /llms.txt for a plain-text',
    '# summary written specifically for language models.',
    '',
    ...agents.flatMap((agent) => [`User-agent: ${agent}`, 'Allow: /', ...PRIVATE_PATHS, '']),
    'User-agent: *',
    'Allow: /',
    ...PRIVATE_PATHS,
    '',
    `Sitemap: ${absolute(asset('sitemap.xml'))}`,
    // 3aash Ya Wa7sh is a separate GitHub Pages project served under this domain.
    `Sitemap: ${SITE_URL}/3aash-ya-wa7sh/sitemap.xml`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
