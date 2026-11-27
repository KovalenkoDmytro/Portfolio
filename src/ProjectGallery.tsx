'use client';

import { useCallback, useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ChevronLeft from '@mui/icons-material/ChevronLeft';
import ChevronRight from '@mui/icons-material/ChevronRight';
import Close from '@mui/icons-material/Close';
import ZoomIn from '@mui/icons-material/ZoomIn';
import type { ProjectGalleryGroup } from './projects';

type Props = { groups: readonly ProjectGalleryGroup[]; width?: number; height?: number };

export const ProjectGallery = ({ groups, width = 1920, height = 1072 }: Props) => {
  const shots = groups.flatMap(group => group.shots.map(shot => ({ ...shot, group: group.title })));
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((delta: number) => setOpen(current => current === null ? current : (current + delta + shots.length) % shots.length), [shots.length]);
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  };
  const active = open === null ? null : shots[open];

  return <>
    {groups.map(group => <Box key={group.title} sx={{ '& + &': { mt: { xs: 5, md: 6 } } }}>
      <Typography component="h3" sx={{ fontSize: { xs: '1.3rem', md: '1.5rem' }, letterSpacing: '-.03em' }}>{group.title}</Typography>
      {group.description && <Typography variant="body2" color="text.secondary" sx={{ mt: 1, maxWidth: '70ch' }}>{group.description}</Typography>}
      <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: 3, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' }, gap: { xs: 3, md: 3.5 } }}>
        {group.shots.map(shot => {
          const shotIndex = shots.findIndex(item => item.src === shot.src);
          return <Box component="li" key={shot.src} sx={{ minWidth: 0 }}>
            <Box component="figure" sx={{ m: 0 }}>
              <ButtonBase onClick={() => setOpen(shotIndex)} aria-label={`Enlarge screenshot: ${shot.caption}`} sx={{ display: 'block', width: '100%', position: 'relative', border: 1, borderColor: 'divider', borderRadius: 2, overflow: 'hidden', bgcolor: 'background.default', '&:hover .zoom, &:focus-visible .zoom': { opacity: 1 }, '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: 2 } }}>
                <Image src={shot.src} alt={shot.alt} width={width} height={height} loading="lazy" sizes="(max-width: 599px) calc(100vw - 48px), (max-width: 1199px) 50vw, 33vw" style={{ display: 'block', width: '100%', height: 'auto' }} />
                <Box className="zoom" aria-hidden="true" sx={{ position: 'absolute', right: 12, bottom: 12, display: 'grid', placeItems: 'center', width: 36, height: 36, borderRadius: '50%', bgcolor: 'primary.main', color: 'primary.contrastText', opacity: { xs: 1, md: 0 }, transition: 'opacity .2s' }}><ZoomIn fontSize="small" /></Box>
              </ButtonBase>
              <Typography component="figcaption" variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>{shot.caption}</Typography>
            </Box>
          </Box>;
        })}
      </Box>
    </Box>)}

    <Dialog open={active !== null} onClose={close} onKeyDown={onKeyDown} maxWidth={false} aria-label={active ? `${active.group}: ${active.caption}` : 'Screenshot'} slotProps={{ paper: { sx: { bgcolor: 'background.paper', backgroundImage: 'none', m: { xs: 1, md: 3 }, width: 'min(1600px, calc(100vw - 16px))', maxWidth: 'none', borderRadius: 2 } } }}>
      {active && <Box>
        <Stack direction="row" alignItems="center" justifyContent="space-between" gap={2} sx={{ px: { xs: 2, md: 3 }, py: 1.5 }}>
          <Box sx={{ minWidth: 0 }}><Typography variant="overline" color="primary.main">{active.group} · {(open ?? 0) + 1} / {shots.length}</Typography><Typography sx={{ fontWeight: 500 }}>{active.caption}</Typography></Box>
          <IconButton onClick={close} aria-label="Close screenshot"><Close /></IconButton>
        </Stack>
        <Box sx={{ position: 'relative' }}>
          <Image src={active.src} alt={active.alt} width={width} height={height} sizes="(max-width: 1615px) 100vw, 1600px" style={{ display: 'block', width: '100%', height: 'auto' }} />
          <IconButton onClick={() => step(-1)} aria-label="Previous screenshot" sx={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', bgcolor: 'primary.main', color: 'primary.contrastText', '&:hover': { bgcolor: 'primary.main' } }}><ChevronLeft /></IconButton>
          <IconButton onClick={() => step(1)} aria-label="Next screenshot" sx={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', bgcolor: 'primary.main', color: 'primary.contrastText', '&:hover': { bgcolor: 'primary.main' } }}><ChevronRight /></IconButton>
        </Box>
      </Box>}
    </Dialog>
  </>;
};
