import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Card,
  CardContent,
  CircularProgress,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { getAdminMatches, getSalesReport } from '@/features/admin/api';
import type { AdminMatch, SalesReport } from '@/features/admin/types';

const money = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export default function AdminDashboard() {
  const [report, setReport] = useState<SalesReport | null>(null);
  const [matches, setMatches] = useState<AdminMatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        const [reportData, matchesData] = await Promise.all([getSalesReport(), getAdminMatches()]);
        if (!cancelled) {
          setReport(reportData);
          setMatches(matchesData);
          setError('');
        }
      } catch (err) {
        if (!cancelled) {
          console.error(err);
          setError('No se pudieron cargar los reportes.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const matchLabels = new Map(
    matches.map((match) => [
      match.id,
      `${match.localTeam.country} vs ${match.awayTeam.country}`,
    ]),
  );

  const sectorLabels = new Map<string, string>();
  for (const match of matches) {
    for (const sector of match.stadium.sectors) {
      sectorLabels.set(`${match.id}|${sector.id}`, sector.name);
    }
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Stack spacing={3}>
      {error ? <Alert severity="error">{error}</Alert> : null}

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: 2,
        }}
      >
        <Card>
          <CardContent>
            <Typography variant="body2" color="text.secondary">
              Órdenes completadas
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {report?.completedOrders ?? 0}
            </Typography>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <Typography variant="body2" color="text.secondary">
              Entradas vendidas
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {report?.ticketsSold ?? 0}
            </Typography>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <Typography variant="body2" color="text.secondary">
              Ingresos (USD)
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {money.format(report?.totalRevenue ?? 0)}
            </Typography>
          </CardContent>
        </Card>
      </Box>

      <Paper variant="outlined">
        <Box sx={{ px: 2, py: 1.5, borderBottom: '1px solid', borderColor: 'divider' }}>
          <Typography variant="h6">Ventas por partido y sector</Typography>
        </Box>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Partido</TableCell>
                <TableCell>Sector</TableCell>
                <TableCell align="right">Entradas</TableCell>
                <TableCell align="right">Ingresos (USD)</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {(report?.bySector ?? []).map((row) => (
                <TableRow key={`${row.matchId}-${row.sectorId}`}>
                  <TableCell>{matchLabels.get(row.matchId) ?? row.matchId}</TableCell>
                  <TableCell>
                    {sectorLabels.get(`${row.matchId}|${row.sectorId}`) ?? row.sectorId}
                  </TableCell>
                  <TableCell align="right">{row.quantity}</TableCell>
                  <TableCell align="right">{money.format(row.revenue)}</TableCell>
                </TableRow>
              ))}
              {(report?.bySector.length ?? 0) === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} align="center" sx={{ py: 4, color: 'text.secondary' }}>
                    Todavía no hay ventas completadas.
                  </TableCell>
                </TableRow>
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Stack>
  );
}
