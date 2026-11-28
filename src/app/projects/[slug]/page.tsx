import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowOutward from '@mui/icons-material/ArrowOutward';
import { findProject, projectPath, projects } from '../../../projects';
import { profile } from '../../../content';
import { SiteHeader, SiteFooter } from '../../../SiteNavigation';
import { ProjectGallery } from '../../../ProjectGallery';
import { jsonLd, siteUrl } from '../../../seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.slug }));
}

const getProject = (slug: string) => findProject(slug) ?? notFound();

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  const url = projectPath(project.slug);
  const title = `${project.name} — ${project.category}`;
  return {
    title,
    description: project.card,
    alternates: { canonical: url, languages: { 'en-CA': url, 'en-US': url, 'x-default': url } },
    openGraph: { type: 'website', locale: 'en_CA', title, description: project.card, url, siteName: `${profile.name} — Development in Calgary` },
    twitter: { card: 'summary', title, description: project.card },
  };
}

const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <Box component="section" aria-labelledby={id} sx={{ py: 5, borderTop: 1, borderColor: 'divider' }}>
    <Typography id={id} variant="h2" sx={{ fontSize: { xs: '1.6rem', md: '2rem' } }}>{title}</Typography>
    <Box sx={{ mt: 3, '& p': { maxWidth: '70ch' } }}>{children}</Box>
  </Box>
);

const BulletList = ({ items }: { items: readonly string[] }) => (
  <Box component="ul" sx={{ pl: 2, m: 0 }}>{items.map(item => <Box component="li" key={item} sx={{ mb: 2, pl: 1, color: 'text.secondary', maxWidth: '70ch', '&::marker': { color: 'primary.main' } }}>{item}</Box>)}</Box>
);

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  const pageUrl = new URL(projectPath(project.slug), siteUrl).href;
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.fullName ?? project.name,
    alternateName: project.fullName ? project.name : undefined,
    description: project.summary,
    url: pageUrl,
    sameAs: [project.url, ...(project.secondaryLinks ?? []).map(link => link.url)],
    creator: { '@id': `${siteUrl.href}#person` },
  };
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl.href },
      { '@type': 'ListItem', position: 2, name: 'Work', item: new URL('/#work', siteUrl).href },
      { '@type': 'ListItem', position: 3, name: project.name, item: pageUrl },
    ],
  };

  return <Container maxWidth={false} sx={{ px: { xs: 3, md: 5, lg: 7, xl: 8 } }}>
    <Link href="#main" sx={{ position: 'absolute', top: -100, left: 24, zIndex: 10, bgcolor: 'primary.main', color: 'primary.contrastText', p: 2, '&:focus': { top: 16 } }}>Skip to content</Link>
    <SiteHeader />
    <Box component="main" id="main" sx={{ py: { xs: 6, md: 10 } }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs) }} />
      <Stack component="nav" aria-label="Breadcrumb" direction="row" flexWrap="wrap" gap={1} sx={{ mb: 5 }}><Link href="/" color="text.secondary">Home</Link><Typography aria-hidden="true">/</Typography><Link href="/#work" color="text.secondary">Work</Link><Typography aria-hidden="true">/</Typography><Typography aria-current="page">{project.name}</Typography></Stack>
      <Typography variant="overline" color="primary.main">{project.category}</Typography>
      <Typography component="h1" sx={{ fontSize: { xs: '2.75rem', md: '4.5rem' }, letterSpacing: '-.055em', lineHeight: 1.08, maxWidth: 850, mt: 3 }}>{project.name}</Typography>
      {project.stage && <Chip label={project.stage} size="small" variant="outlined" sx={{ mt: 2, color: 'text.secondary' }} />}
      {project.fullName && <Typography color="text.secondary" sx={{ mt: 1.5 }}>{project.fullName}</Typography>}
      <Typography sx={{ fontSize: { xs: '1.25rem', md: '1.7rem' }, mt: 3, color: 'primary.main' }}>{project.headline}</Typography>
      <Typography color="text.secondary" sx={{ maxWidth: 720, mt: 3 }}>{project.summary}</Typography>
      {project.intro?.map(paragraph => <Typography key={paragraph} color="text.secondary" sx={{ maxWidth: 720, mt: 2 }}>{paragraph}</Typography>)}
      <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 720, mt: 2 }}>{project.status}</Typography>
      <Stack direction="row" flexWrap="wrap" alignItems="center" gap={2} sx={{ mt: 4 }}>
        <Button href={project.url} target="_blank" rel="noreferrer" variant="contained" endIcon={<ArrowOutward />}>{project.action}</Button>
        {project.secondaryLinks?.map(link => <Button key={link.url} href={link.url} target="_blank" rel="noreferrer" endIcon={<ArrowOutward />}>{link.label}</Button>)}
      </Stack>

      {project.gallery
        ? <Box component="section" aria-labelledby="screenshots-title" sx={{ mt: { xs: 6, md: 8 } }}>
            <Typography id="screenshots-title" variant="h2" sx={{ fontSize: { xs: '1.6rem', md: '2rem' } }}>Screenshots</Typography>
            <Typography color="text.secondary" sx={{ mt: 1.5, mb: 4, maxWidth: '70ch' }}>Select a screenshot to enlarge it.</Typography>
            <ProjectGallery groups={project.gallery} {...project.gallerySize} />
          </Box>
        : project.image && <Box sx={{ position: 'relative', aspectRatio: '16 / 10', maxWidth: 1100, mt: { xs: 6, md: 8 }, border: 1, borderColor: 'divider', borderRadius: 2, overflow: 'hidden', bgcolor: 'background.default' }}>
          <Image src={project.image.src} alt={project.image.alt} fill priority sizes="(max-width: 1199px) calc(100vw - 48px), 1100px" style={{ objectFit: 'cover', objectPosition: 'top' }} />
        </Box>}

      <Box sx={{ mt: { xs: 7, md: 10 } }}>
        <Section id="features-title" title={project.featureGroups ? 'Features' : 'Key features'}>
          {project.featureGroups
            ? <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, minmax(0, 1fr))' }, gap: { xs: 3, md: 4 } }}>
                {project.featureGroups.map(group => <Box key={group.title} sx={{ p: { xs: 3, md: 4 }, border: 1, borderColor: 'divider', borderRadius: 2, bgcolor: 'background.paper' }}>
                  <Typography component="h3" sx={{ fontSize: { xs: '1.3rem', md: '1.5rem' }, letterSpacing: '-.03em', mb: 2.5 }}>{group.title}</Typography>
                  <BulletList items={group.items} />
                </Box>)}
              </Box>
            : <BulletList items={project.features} />}
        </Section>
        <Section id="role-title" title="What I built"><BulletList items={project.role} /></Section>
        <Section id="stack-title" title="Stack"><Typography color="text.secondary">{project.stack}</Typography></Section>
        {(project.timeline || project.numbers) && <Section id="facts-title" title="Timeline & numbers">
          {project.timeline && <Typography color="text.secondary">{project.timeline}</Typography>}
          {project.numbers && <Typography color="text.secondary" sx={{ mt: project.timeline ? 2 : 0 }}>{project.numbers}</Typography>}
        </Section>}
      </Box>

      <Box sx={{ mt: 3, p: { xs: 3, md: 4 }, border: 1, borderColor: 'divider', borderRadius: 2, bgcolor: 'background.paper' }}><Typography component="h2" sx={{ fontSize: '1.6rem' }}>Have a product or workflow in mind?</Typography><Typography color="text.secondary" sx={{ mt: 1, maxWidth: '65ch' }}>Let’s talk about the people using it, the problem to solve and what a useful first release could look like.</Typography><Stack direction="row" flexWrap="wrap" alignItems="center" gap={3} sx={{ mt: 3 }}><Button href="/#contact" variant="contained" data-cta="project-bottom" endIcon={<ArrowOutward />}>Discuss your project</Button><Link href={`mailto:${profile.email}`}>Prefer email? ↗</Link></Stack></Box>
      <Box component="section" aria-labelledby="related-title" sx={{ pt: 5, mt: 3, borderTop: 1, borderColor: 'divider' }}><Typography id="related-title" variant="h2" sx={{ fontSize: '1.6rem' }}>More projects</Typography><Stack direction="row" flexWrap="wrap" gap={3} sx={{ mt: 3 }}>{projects.filter(item => item.slug !== project.slug).map(item => <Link key={item.slug} href={projectPath(item.slug)} sx={{ py: 1 }}>{item.name} ↗</Link>)}</Stack></Box>
    </Box>
    <SiteFooter />
  </Container>;
}
