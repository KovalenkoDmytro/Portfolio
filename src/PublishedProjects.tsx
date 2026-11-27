import Image from 'next/image';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowOutward from '@mui/icons-material/ArrowOutward';
import ArrowForward from '@mui/icons-material/ArrowForward';
import RestaurantMenu from '@mui/icons-material/RestaurantMenu';
import { findProject, projectPath, type Project } from './projects';

type Badge = { logo: string; logoAlt: string } | { wordmark: string };

const published: readonly { slug: string; features: readonly string[]; badge: Badge }[] = [
  {
    slug: 'trackflow',
    features: ['Server-side conversion tracking', 'Google Ads, Meta and GA4 integrations', 'Event activity and delivery status dashboard'],
    badge: { logo: '/logos/shopify.svg', logoAlt: 'Shopify' },
  },
  {
    slug: 'changetrail',
    features: ['Owner-only activity log with filters', 'Readable before-and-after content changes', 'Optional extra password and log retention'],
    badge: { logo: '/logos/wordpress.svg', logoAlt: 'WordPress' },
  },
  {
    slug: 'cooknext',
    features: ['Cook storefronts with menus and delivery settings', 'Order time negotiation with push notifications', 'Custom price requests'],
    badge: { wordmark: 'CookNext' },
  },
];

const publishedProjects = published.map(item => ({ ...item, ...(findProject(item.slug) as Project) }));

export const PublishedProjects = () => (
  <Box sx={{ mt: { xs: 7, md: 10 }, pt: 5, borderTop: 1, borderColor: 'divider' }}>
    <Typography variant="overline" color="primary.main">Built, published & maintained</Typography>
    <Typography component="h3" sx={{ fontSize: { xs: '1.6rem', md: '2.1rem' }, letterSpacing: '-.035em', mt: 1.5 }}>Products that go beyond the portfolio.</Typography>
    <Typography color="text.secondary" sx={{ mt: 1.5, maxWidth: 720 }}>A Shopify app, a WordPress plugin and a local food marketplace I developed and maintain for merchants, site owners and home cooks. Practical examples of my platform development work.</Typography>
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 3, mt: 4 }}>
      {publishedProjects.map(project => <Box component="article" key={project.slug} aria-labelledby={`${project.slug}-title`} sx={{ p: { xs: 3, md: 4 }, border: 1, borderColor: 'divider', borderRadius: 2, bgcolor: 'background.paper', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        <Stack direction="row" alignItems="center" sx={{ width: '100%', mb: 3 }}>
          {'logo' in project.badge
            ? <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 164, height: 58, px: 2, bgcolor: '#fff', borderRadius: 1.5 }}><Image src={project.badge.logo} alt={project.badge.logoAlt} width={132} height={40} style={{ width: '100%', height: 'auto', maxHeight: 40, objectFit: 'contain' }} /></Box>
            : <Box aria-hidden="true" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, width: 164, height: 58, px: 2, bgcolor: 'primary.main', color: 'primary.contrastText', borderRadius: 1.5 }}><RestaurantMenu sx={{ fontSize: 24 }} /><Typography component="span" sx={{ fontWeight: 600, letterSpacing: '-.03em', fontSize: '1.1rem' }}>{project.badge.wordmark}</Typography></Box>}
        </Stack>
        <Typography variant="overline" color="primary.main">{project.category}</Typography>
        <Typography id={`${project.slug}-title`} component="h4" sx={{ fontSize: { xs: '1.5rem', md: '1.8rem' }, lineHeight: 1.2, letterSpacing: '-.035em', mt: 1 }}>{project.name}</Typography>
        <Typography sx={{ mt: 2, fontWeight: 500 }}>{project.headline}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>{project.card}</Typography>
        <Box component="ul" sx={{ m: 0, mt: 2.5, mb: 3, pl: 2, '& li': { pl: .5, mb: 1, '&::marker': { color: 'primary.main' } } }}>{project.features.map(feature => <Typography key={feature} component="li" variant="body2" color="text.secondary">{feature}</Typography>)}</Box>
        <Box sx={{ mt: 'auto' }}>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '.75rem', mb: 1 }}>{project.status}</Typography>
          <Stack direction="row" flexWrap="wrap" gap={1}>
            <Button href={project.url} target="_blank" rel="noreferrer" endIcon={<ArrowOutward />}>{project.action}</Button>
            <Button href={projectPath(project.slug)} color="inherit" endIcon={<ArrowForward />} aria-label={`Read more about ${project.name}`}>Read more</Button>
          </Stack>
        </Box>
      </Box>)}
    </Box>
  </Box>
);
