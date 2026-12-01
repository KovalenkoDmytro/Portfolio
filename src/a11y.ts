import type { SxProps, Theme } from '@mui/material/styles';

// Hides text visually while keeping it in the accessible name and the link text crawlers read.
// Plain CSS strings: MUI's sx would turn numeric width/margin into percentages or spacing units.
export const visuallyHidden: SxProps<Theme> = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 'none',
};
