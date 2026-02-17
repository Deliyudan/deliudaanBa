// material-ui
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

export default function Footer() {
  return (
    <Stack
      direction="row"
      sx={{
        background: 'linear-gradient(110deg, #ecd5ffff 100%, rgba(240,194,26,0.06) 0%)',
        borderRadius: '8px',
        alignItems: 'center',
        justifyContent: 'space-between',
        p: '24px 16px 0px',
        mt: 'auto'
      }}
    >
      <Typography variant="caption">
        &copy; All rights reserved{' '}
        <Link href="/" target="_blank" underline="hover">
          Evargo service private limited
        </Link>
      </Typography>
      <Stack direction="row" sx={{ gap: 1.5, alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="caption">
          Distributed by{' '}
          <Link href="/" target="_blank" underline="hover">
            Evargo service private limited
          </Link>
        </Typography>
      </Stack>
    </Stack>
  );
}
