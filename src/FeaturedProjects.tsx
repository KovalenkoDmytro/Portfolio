import Image from 'next/image';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowOutward from '@mui/icons-material/ArrowOutward';
import ArrowForward from '@mui/icons-material/ArrowForward';
import CandlestickChart from '@mui/icons-material/CandlestickChart';
import RealEstateAgent from '@mui/icons-material/RealEstateAgent';
import type { SvgIconComponent } from '@mui/icons-material';
import { visuallyHidden } from './a11y';
import { findProject, projectPath, type Project } from './projects';

const featured: readonly { slug: string; id: string; note: string; icon?: SvgIconComponent }[] = [
  { slug: 'estatehub', id: 'estate', note: 'Demo accounts included · No signup required', icon: RealEstateAgent },
  { slug: 'arcs', id: 'arcs', note: 'Adaptive Rules for Capital Score', icon: CandlestickChart },
  { slug: 'trackflow', id: 'trackflow', note: 'Published on the Shopify App Store' },
  { slug: 'changetrail', id: 'changetrail', note: 'Published on WordPress.org · 30+ active installations' },
];

const projects = featured.map(item => ({ ...item, ...(findProject(item.slug) as Project) }));

export const FeaturedProjects = () => (
  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' }, gap: { xs: 3, md: 4 } }}>
    {projects.map(project => <Box component="article" key={project.id} aria-labelledby={`${project.id}-title`} sx={{ '&:last-of-type:nth-of-type(odd)': { gridColumn: { md: '1 / -1' } }, display: 'flex', flexDirection: 'column', minWidth: 0, border: 1, borderColor: 'divider', borderRadius: 2, overflow: 'hidden', bgcolor: 'background.paper' }}>
        {project.image && <Box component="a" href={projectPath(project.slug)} tabIndex={-1} aria-hidden="true" sx={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden', bgcolor: 'background.default', display: 'grid', placeItems: 'center', backgroundImage: 'radial-gradient(ellipse at 50% 100%, rgba(210,252,134,.13), transparent 65%)', '& img': { transition: 'transform .4s ease' }, '&:hover img': { transform: 'scale(1.02)' } }}>
          <Image src={project.image.src} alt={project.image.alt} fill sizes="(max-width: 899px) calc(100vw - 48px), (max-width: 1439px) 50vw, 660px" style={{ objectFit: 'cover', objectPosition: 'top' }} />
        </Box>}
        <Stack sx={{ p: { xs: 3, md: 4 }, flexGrow: 1 }} alignItems="flex-start">
          {project.icon && <Box aria-hidden="true" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48, mb: 2, bgcolor: 'primary.main', color: 'primary.contrastText', borderRadius: 1.5 }}><project.icon sx={{ fontSize: 26 }} /></Box>}
          <Typography variant="overline" color="primary.main">{project.category}</Typography>
          <Typography component="h3" id={`${project.id}-title`} sx={{ fontSize: { xs: '2rem', md: '2.5rem' }, letterSpacing: '-.045em', lineHeight: 1.1, mt: 1.5 }}><Link href={project.url || projectPath(project.slug)} target="_blank" rel="noopener noreferrer" color="inherit" underline="hover">{project.name}</Link></Typography>
          <Typography sx={{ fontSize: '1.15rem', lineHeight: 1.4, mt: 2 }}>{project.headline}</Typography>
          <Typography color="text.secondary" sx={{ mt: 2, mb: 3 }}>{project.card}</Typography>
          <Box sx={{ mt: 'auto' }}>
            <Stack direction="row" flexWrap="wrap" gap={1}>
              <Button href={project.url} target="_blank" rel="noreferrer" endIcon={<ArrowOutward />}>{project.action}</Button>
              <Button href={projectPath(project.slug)} color="inherit" endIcon={<ArrowForward />}>Read more<Box component="span" sx={visuallyHidden}> about {project.name}</Box></Button>
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>{project.note}</Typography>
          </Box>
        </Stack>
      </Box>)}
  </Box>
);
