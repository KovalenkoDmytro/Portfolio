import Image from 'next/image';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowOutward from '@mui/icons-material/ArrowOutward';
import ArrowForward from '@mui/icons-material/ArrowForward';
import RestaurantMenu from '@mui/icons-material/RestaurantMenu';
import { visuallyHidden } from './a11y';
import { findProject, projectPath, type Project } from './projects';

const published: readonly { slug: string; features: readonly string[]; badge: { wordmark: string } }[] = [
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
    <Typography color="text.secondary" sx={{ mt: 1.5, maxWidth: 720 }}>A local food marketplace I developed and maintain for home cooks and their customers. A practical example of my platform development work.</Typography>
    <Box sx={{ display: 'grid', gap: 3, mt: 4, maxWidth: 720 }}>
      {publishedProjects.map(project => <Box component="article" key={project.slug} aria-labelledby={`${project.slug}-title`} sx={{ p: { xs: 3, md: 4 }, border: 1, borderColor: 'divider', borderRadius: 2, bgcolor: 'background.paper', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        {project.image && <Box component="a" href={projectPath(project.slug)} tabIndex={-1} aria-hidden="true" sx={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '16 / 10', mb: 3, border: 1, borderColor: 'divider', borderRadius: 1.5, overflow: 'hidden', bgcolor: 'background.default', '& img': { transition: 'transform .4s ease' }, '&:hover img': { transform: 'scale(1.02)' } }}>
          <Image src={project.image.src} alt={project.image.alt} fill sizes="(max-width: 767px) calc(100vw - 48px), 656px" style={{ objectFit: 'cover', objectPosition: 'top' }} />
        </Box>}
        <Stack direction="row" alignItems="center" gap={1.5} sx={{ width: '100%', mb: 3 }}>
          <Box aria-hidden="true" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, width: 164, height: 58, px: 2, bgcolor: 'primary.main', color: 'primary.contrastText', borderRadius: 1.5 }}><RestaurantMenu sx={{ fontSize: 24 }} /><Typography component="span" sx={{ fontWeight: 600, letterSpacing: '-.03em', fontSize: '1.1rem' }}>{project.badge.wordmark}</Typography></Box>
          {project.stage && <Chip label={project.stage} size="small" variant="outlined" sx={{ color: 'text.secondary' }} />}
        </Stack>
        <Typography variant="overline" color="primary.main">{project.category}</Typography>
        <Typography id={`${project.slug}-title`} component="h4" sx={{ fontSize: { xs: '1.5rem', md: '1.8rem' }, lineHeight: 1.2, letterSpacing: '-.035em', mt: 1 }}><Link href={project.url || projectPath(project.slug)} target="_blank" rel="noopener noreferrer" color="inherit" underline="hover">{project.name}</Link></Typography>
        <Typography sx={{ mt: 2, fontWeight: 500 }}>{project.headline}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>{project.card}</Typography>
        <Box component="ul" sx={{ m: 0, mt: 2.5, mb: 3, pl: 2, '& li': { pl: .5, mb: 1, '&::marker': { color: 'primary.main' } } }}>{project.features.map(feature => <Typography key={feature} component="li" variant="body2" color="text.secondary">{feature}</Typography>)}</Box>
        <Box sx={{ mt: 'auto' }}>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '.75rem', mb: 1 }}>{project.status}</Typography>
          <Stack direction="row" flexWrap="wrap" gap={1}>
            <Button href={project.url} target="_blank" rel="noreferrer" endIcon={<ArrowOutward />}>{project.action}</Button>
            <Button href={projectPath(project.slug)} color="inherit" endIcon={<ArrowForward />}>Read more<Box component="span" sx={visuallyHidden}> about {project.name}</Box></Button>
          </Stack>
        </Box>
      </Box>)}
    </Box>
  </Box>
);
