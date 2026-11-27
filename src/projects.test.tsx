import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { ThemeProvider } from '@mui/material/styles';
import ProjectPage, { generateMetadata, generateStaticParams } from './app/projects/[slug]/page';
import { findProject, projects } from './projects';
import { theme } from './theme';

describe('Project detail pages', () => {
  it('prerenders all five personal projects', () => {
    expect(generateStaticParams().map(item => item.slug)).toEqual(['estatehub', 'arcs', 'trackflow', 'changetrail', 'cooknext']);
  });

  it.each(projects)('renders $name with a unique canonical and visible content', async project => {
    const props = { params: Promise.resolve({ slug: project.slug }) };
    const page = await ProjectPage(props);
    const metadata = await generateMetadata(props);
    const html = renderToStaticMarkup(<ThemeProvider theme={theme}>{page}</ThemeProvider>);
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect(html).toContain(project.summary.replaceAll('&', '&amp;').replaceAll("'", '&#x27;'));
    expect(html).toContain(`href="${project.url}"`);
    expect(html).toContain('application/ld+json');
    expect(metadata.alternates?.canonical).toBe(`/projects/${project.slug}`);
    expect(metadata.description).toBe(project.card);
    expect(html).not.toMatch(/universemt/i);
    expect(html).not.toContain('Kovalenko Admin Change Audit');
    expect(html).not.toMatch(/\bARC\b/);
  });

  it('renders the EstateHub gallery grouped by role with lazy images and an enlarge control', async () => {
    const estate = findProject('estatehub');
    const gallery = estate?.gallery ?? [];
    expect(gallery.map(group => group.title)).toEqual(['Buyer', 'Seller', 'Lawyer']);
    const shots = gallery.flatMap(group => group.shots);
    expect(shots).toHaveLength(15);
    for (const shot of shots) expect(existsSync(join(process.cwd(), 'public', shot.src))).toBe(true);
    const html = renderToStaticMarkup(<ThemeProvider theme={theme}>{await ProjectPage({ params: Promise.resolve({ slug: 'estatehub' }) })}</ThemeProvider>);
    expect(html).toContain('id="screenshots-title"');
    for (const shot of shots) {
      const img = html.match(new RegExp(`<img[^>]*alt="${shot.alt}"[^>]*>`))?.[0];
      expect(img).toBeDefined();
      expect(img).toContain('loading="lazy"');
      expect(html).toContain(`aria-label="Enlarge screenshot: ${shot.caption}"`);
    }
    for (const heading of ['Seller', 'Buyer', 'Lawyer', 'Shared deal features', 'Admin']) expect(html).toContain(`>${heading}</h3>`);
    expect(html).toContain('18 notification types');
    expect(html).toContain('lawyer number');
  });

  it('renders the ARCS gallery with lazy images, enlarge controls and the post-redesign copy', async () => {
    const arcs = findProject('arcs');
    const gallery = arcs?.gallery ?? [];
    expect(gallery.map(group => group.title)).toEqual(['Signed-in app', 'Public pages', 'Phone layout']);
    expect(gallery[0]?.shots[0]?.src).toBe('/works/arcs/08-overview-dashboard.webp');
    const shots = gallery.flatMap(group => group.shots);
    expect(shots).toHaveLength(15);
    for (const shot of shots) expect(existsSync(join(process.cwd(), 'public', shot.src))).toBe(true);
    const html = renderToStaticMarkup(<ThemeProvider theme={theme}>{await ProjectPage({ params: Promise.resolve({ slug: 'arcs' }) })}</ThemeProvider>);
    expect(html).toContain('id="screenshots-title"');
    for (const shot of shots) {
      const img = html.match(new RegExp(`<img[^>]*alt="${shot.alt}"[^>]*>`))?.[0];
      expect(img).toBeDefined();
      expect(img).toContain('loading="lazy"');
      expect(html).toContain(`aria-label="Enlarge screenshot: ${shot.caption.replaceAll('&', '&amp;')}"`);
    }
    for (const heading of ['Research and scoring', 'Watchlist and portfolio', 'Redesigned interface', 'Plans and limits', 'Data, analytics and deployment', 'Known issues and next steps']) expect(html).toContain(`>${heading}</h3>`);
    expect(html).toContain('5, 30 or 60 AI requests a day');
    expect(html).toContain('deploy.sh');
    expect(html).not.toMatch(/sentry/i);
    expect(html).not.toContain('/api/tickers');
  });

  it('keeps pages without a gallery working without the screenshots section', async () => {
    for (const project of projects.filter(item => !('gallery' in item))) {
      const html = renderToStaticMarkup(<ThemeProvider theme={theme}>{await ProjectPage({ params: Promise.resolve({ slug: project.slug }) })}</ThemeProvider>);
      expect(html).not.toContain('id="screenshots-title"');
      expect(html).toContain('Key features');
    }
  });

  it('returns not-found for an unrecognized project', async () => {
    await expect(ProjectPage({ params: Promise.resolve({ slug: 'not-a-project' }) })).rejects.toThrow('NEXT_HTTP_ERROR_FALLBACK;404');
  });
});
