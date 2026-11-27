import type { MetadataRoute } from 'next';
import { siteUrl } from '../seo';
import { services } from '../services';
import { projectPath, projects } from '../projects';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl.href, changeFrequency: 'monthly', priority: 1 },
    ...services.map(service => ({ url: new URL(`/services/${service.slug}`, siteUrl).href, changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...projects.map(project => ({ url: new URL(projectPath(project.slug), siteUrl).href, changeFrequency: 'monthly' as const, priority: 0.7 })),
  ];
}
