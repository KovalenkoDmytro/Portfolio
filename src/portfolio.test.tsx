import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { ThemeProvider } from '@mui/material/styles';
import { App } from './App';
import { theme } from './theme';
import { profile } from './content';
import { projects } from './projects';

describe('Portfolio accessibility and navigation', () => {
  const html = renderToStaticMarkup(<ThemeProvider theme={theme}><App /></ThemeProvider>);

  it('exposes one primary heading and resolves all local fragment links', () => {
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
    for (const match of html.matchAll(/href="#([^"]+)"/g)) expect(ids.has(match[1])).toBe(true);
  });

  it('renders the four featured projects with named headings and preview images', () => {
    expect(html).toContain('id="estate-title"');
    expect(html).toContain('id="arcs-title"');
    expect(html).toContain('id="trackflow-title"');
    expect(html.match(/id="trackflow-title"/g)).toHaveLength(1);
    expect(html).toContain('TrackFlow overview dashboard showing tracking health and delivery rates for Google Ads, Meta and GA4');
    expect(html).toContain('trackflow.webp');
    expect(html.match(/id="changetrail-title"/g)).toHaveLength(1);
    expect(html).toContain('ChangeTrail activity log showing a new device recognised as a known computer, with session details and coloured user and device labels');
    expect(html).toContain('changetrail.webp');
    expect(html).toContain('EstateHub seller workspace showing appointments and property listings');
    expect(html).toContain('ARCS financial research dashboard showing a company analysis');
    expect(html).not.toMatch(/\bARC\b/);
  });

  it('renders every project card with a read-more link to its detail page', () => {
    for (const project of projects) {
      expect(html).toContain(`id="${project.slug === 'estatehub' ? 'estate' : project.slug}-title"`);
      expect(html).toContain(`href="/projects/${project.slug}"`);
      expect(html).toMatch(new RegExp(`>Read more(?:<style[^<]*</style>)?<span[^>]*> about ${project.name}</span>`));
    }
    expect(html).toContain('ChangeTrail');
    expect(html).not.toContain('Kovalenko Admin Change Audit');
    expect(html).not.toMatch(/universemt/i);
  });

  it('offers contact and the confirmed project destinations', () => {
    expect(html).toContain(`href="mailto:${profile.email}"`);
    expect(html).toContain('https://mprealestate.dmytro-kovalenko.ca/demo');
    expect(html).toContain('href="https://arcs.dmytro-kovalenko.ca/"');
    expect(html).toContain('href="https://apps.shopify.com/trackflow-1"');
    expect(html).toContain('href="https://en-ca.wordpress.org/plugins/kovalenko-admin-change-audit/"');
    expect(html).toContain('href="https://demo.cooknext.ca/"');
    expect(html).toContain('Digital marketing agency');
    expect(html).toContain('Software company');
    expect(html).toContain('Ecommerce software company');
    expect(html).not.toContain('Breakwater Vantage');
  });

  it('provides contextual calls to action that lead to the contact form', () => {
    for (const source of ['hero', 'services', 'selected-projects', 'employer', 'experience']) {
      expect(html).toMatch(new RegExp(`href="#contact"[^>]*data-cta="${source}"`));
    }
    expect(html).toContain('data-enquiry="Hiring / opportunity"');
    expect(html).toContain('id="contact-enquiry"');
    expect(html).toContain('name="message"');
  });

  it('renders an accessible responsive portrait in the initial HTML', () => {
    expect(html).toContain('alt="Dmytro Kovalenko, Senior Full-Stack Developer in Calgary"');
    expect(html).toContain('developer.webp');
    expect(html).toContain('width="650" height="939"');
    expect(html).toContain('srcSet=');
    const portrait = html.match(/<img[^>]*alt="Dmytro Kovalenko, Senior Full-Stack Developer in Calgary"[^>]*>/)?.[0];
    expect(portrait).toBeDefined();
    expect(portrait).not.toContain('loading="lazy"');
    expect(html).not.toContain('aria-label="Code examples"');
  });
});
