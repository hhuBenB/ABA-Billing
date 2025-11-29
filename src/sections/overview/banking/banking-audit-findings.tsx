import type { CardProps } from '@mui/material/Card';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';

// ----------------------------------------------------------------------

type Props = CardProps & {
  title?: string;
  subheader?: string;
  list: {
    id: string;
    title: string;
    description: string;
    severity: 'info' | 'warning' | 'error';
  }[];
};

export function BankingAuditFindings({ title, subheader, list, sx, ...other }: Props) {
  return (
    <Card sx={sx} {...other}>
      <CardHeader title={title} subheader={subheader} sx={{ mb: 1 }} />

      <Scrollbar sx={{ maxHeight: 400 }}>
        <Stack spacing={3} sx={{ p: 3 }}>
          {list.map((item) => (
            <Item key={item.id} item={item} />
          ))}
        </Stack>
      </Scrollbar>

      <Box sx={{ p: 2, textAlign: 'right' }}>
        <Button
          size="small"
          color="inherit"
          endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={18} sx={{ ml: -0.5 }} />}
        >
          View all
        </Button>
      </Box>
    </Card>
  );
}

// ----------------------------------------------------------------------

type ItemProps = {
  item: Props['list'][number];
};

function Item({ item }: ItemProps) {
  const theme = useTheme();

  const icon =
    (item.severity === 'error' && 'solar:danger-triangle-bold') ||
    (item.severity === 'warning' && 'solar:shield-warning-bold') ||
    'solar:info-circle-bold';

  const color =
    (item.severity === 'error' && theme.palette.error.main) ||
    (item.severity === 'warning' && theme.palette.warning.main) ||
    theme.palette.info.main;

  const bgcolor =
    (item.severity === 'error' && theme.palette.error.lighter) ||
    (item.severity === 'warning' && theme.palette.warning.lighter) ||
    theme.palette.info.lighter;

  return (
    <Stack direction="row" spacing={2} alignItems="center">
      <Box
        sx={{
          width: 48,
          height: 48,
          flexShrink: 0,
          display: 'flex',
          borderRadius: 1.5,
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor,
          color,
        }}
      >
        <Iconify icon={icon} width={24} />
      </Box>

      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Typography variant="subtitle2" noWrap>
          {item.title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} noWrap>
          {item.description}
        </Typography>
      </Box>
    </Stack>
  );
}
