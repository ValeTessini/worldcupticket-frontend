import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  IconButton,
  MenuItem,
  Paper,
  Stack,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import PauseIcon from '@mui/icons-material/Pause';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import {
  createMatch,
  deleteMatch,
  getAdminMatches,
  getAdminStadiums,
  getAdminTeams,
  setMatchSales,
  updateMatch,
} from '@/features/admin/api';
import type { AdminMatch, AdminStadium, AdminTeam, MatchRequest } from '@/features/admin/types';

const STAGES: Array<{ value: AdminMatch['stage']; label: string }> = [
  { value: 'GROUP_STAGE', label: 'Fase de grupos' },
  { value: 'ROUND_OF_32', label: 'Dieciseisavos' },
  { value: 'ROUND_OF_16', label: 'Octavos' },
  { value: 'QUARTER_FINALS', label: 'Cuartos' },
  { value: 'SEMI_FINALS', label: 'Semifinales' },
  { value: 'THIRD_PLACE', label: 'Tercer puesto' },
  { value: 'FINAL', label: 'Final' },
];

type MatchForm = {
  stadiumId: string;
  localTeamId: string;
  awayTeamId: string;
  date: string;
  stage: AdminMatch['stage'];
  salesEnabled: boolean;
  prices: Record<string, string>;
};

const dateFormatter = new Intl.DateTimeFormat('es-AR', {
  dateStyle: 'short',
  timeStyle: 'short',
});

function stageLabel(stage: AdminMatch['stage']) {
  return STAGES.find((item) => item.value === stage)?.label ?? stage;
}

function buildPrices(stadium: AdminStadium, existing?: Record<string, string>) {
  return Object.fromEntries(
    stadium.sectors.map((sector) => [sector.id, existing?.[sector.id] ?? '0']),
  );
}

export default function AdminMatches() {
  const [matches, setMatches] = useState<AdminMatch[]>([]);
  const [stadiums, setStadiums] = useState<AdminStadium[]>([]);
  const [teams, setTeams] = useState<AdminTeam[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<AdminMatch | null>(null);
  const [form, setForm] = useState<MatchForm | null>(null);
  const [saving, setSaving] = useState(false);

  async function refreshData() {
    try {
      const [matchData, stadiumData, teamData] = await Promise.all([
        getAdminMatches(),
        getAdminStadiums(),
        getAdminTeams(),
      ]);
      setMatches(matchData);
      setStadiums(stadiumData);
      setTeams(teamData);
      setError('');
    } catch (err) {
      console.error(err);
      setError('No se pudieron cargar los partidos.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [matchData, stadiumData, teamData] = await Promise.all([
          getAdminMatches(),
          getAdminStadiums(),
          getAdminTeams(),
        ]);
        if (!cancelled) {
          setMatches(matchData);
          setStadiums(stadiumData);
          setTeams(teamData);
          setError('');
        }
      } catch (err) {
        if (!cancelled) {
          console.error(err);
          setError('No se pudieron cargar los partidos.');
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

  function openCreate() {
    const stadium = stadiums[0];
    if (!stadium || teams.length === 0) {
      setError('Primero necesitás al menos un estadio y equipos cargados.');
      return;
    }

    setEditing(null);
    setForm({
      stadiumId: stadium.id,
      localTeamId: teams[0].id,
      awayTeamId: teams[1]?.id ?? teams[0].id,
      date: new Date(Date.now() + 86400000).toISOString().slice(0, 16),
      stage: 'GROUP_STAGE',
      salesEnabled: true,
      prices: buildPrices(stadium),
    });
    setDialogOpen(true);
  }

  function openEdit(match: AdminMatch) {
    const stadium = stadiums.find((item) => item.id === match.stadium.id);
    if (!stadium) {
      setError('No se encontró el estadio del partido.');
      return;
    }

    const existing = Object.fromEntries(
      match.sectorsPrice.map((sector) => [sector.sectorId, String(sector.price)]),
    );

    setEditing(match);
    setForm({
      stadiumId: match.stadium.id,
      localTeamId: match.localTeam.id,
      awayTeamId: match.awayTeam.id,
      date: match.date.slice(0, 16),
      stage: match.stage,
      salesEnabled: match.salesEnabled ?? true,
      prices: buildPrices(stadium, existing),
    });
    setDialogOpen(true);
  }

  function handleStadiumChange(stadiumId: string) {
    const stadium = stadiums.find((item) => item.id === stadiumId);
    if (!stadium) {
      return;
    }
    setForm((current) =>
      current
        ? { ...current, stadiumId, prices: buildPrices(stadium, current.prices) }
        : current,
    );
  }

  async function handleSave() {
    const stadium = stadiums.find((item) => item.id === form?.stadiumId);
    if (!form || !stadium) {
      return;
    }

    const request: MatchRequest = {
      stadiumId: form.stadiumId,
      sectorsPrice: stadium.sectors.map((sector) => ({
        sectorId: sector.id,
        price: Number(form.prices[sector.id] || 0),
      })),
      localTeamId: form.localTeamId,
      awayTeamId: form.awayTeamId,
      date: form.date.length === 16 ? `${form.date}:00` : form.date,
      stage: form.stage,
      salesEnabled: form.salesEnabled,
    };

    try {
      setSaving(true);
      if (editing) {
        await updateMatch(editing.id, request);
      } else {
        await createMatch(request);
      }
      setDialogOpen(false);
      await refreshData();
    } catch (err) {
      console.error(err);
      setError('No se pudo guardar el partido.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(match: AdminMatch) {
    if (!window.confirm('¿Eliminar este partido?')) {
      return;
    }
    try {
      await deleteMatch(match.id);
      await refreshData();
    } catch (err) {
      console.error(err);
      setError('No se pudo eliminar el partido.');
    }
  }

  async function handleToggleSales(match: AdminMatch) {
    try {
      await setMatchSales(match.id, !(match.salesEnabled ?? true));
      await refreshData();
    } catch (err) {
      console.error(err);
      setError('No se pudo cambiar el estado de ventas.');
    }
  }

  return (
    <Stack spacing={2}>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography color="text.secondary">
          Alta, edición, baja y pausa de ventas de los partidos.
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={openCreate}>
          Nuevo partido
        </Button>
      </Stack>

      {error ? <Alert severity="error">{error}</Alert> : null}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Paper variant="outlined">
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Partido</TableCell>
                  <TableCell>Fecha</TableCell>
                  <TableCell>Estadio</TableCell>
                  <TableCell>Fase</TableCell>
                  <TableCell>Ventas</TableCell>
                  <TableCell align="right">Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {matches.map((match) => (
                  <TableRow key={match.id}>
                    <TableCell>
                      {match.localTeam.country} vs {match.awayTeam.country}
                    </TableCell>
                    <TableCell>{dateFormatter.format(new Date(match.date))}</TableCell>
                    <TableCell>{match.stadium.name}</TableCell>
                    <TableCell>{stageLabel(match.stage)}</TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        label={match.salesEnabled === false ? 'Pausadas' : 'Activas'}
                        color={match.salesEnabled === false ? 'default' : 'success'}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Tooltip title={match.salesEnabled === false ? 'Reanudar ventas' : 'Pausar ventas'}>
                        <IconButton onClick={() => void handleToggleSales(match)}>
                          {match.salesEnabled === false ? <PlayArrowIcon /> : <PauseIcon />}
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Editar">
                        <IconButton onClick={() => openEdit(match)}>
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Eliminar">
                        <IconButton color="error" onClick={() => void handleDelete(match)}>
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
                {matches.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ py: 4, color: 'text.secondary' }}>
                      No hay partidos cargados.
                    </TableCell>
                  </TableRow>
                ) : null}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>{editing ? 'Editar partido' : 'Nuevo partido'}</DialogTitle>
        <DialogContent>
          {form ? (
            <Stack spacing={2} sx={{ pt: 1 }}>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                  gap: 2,
                }}
              >
                <TextField
                  select
                  label="Estadio"
                  value={form.stadiumId}
                  onChange={(event) => handleStadiumChange(event.target.value)}
                  fullWidth
                >
                  {stadiums.map((stadium) => (
                    <MenuItem key={stadium.id} value={stadium.id}>
                      {stadium.name} - {stadium.city}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField
                  select
                  label="Fase"
                  value={form.stage}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      stage: event.target.value as AdminMatch['stage'],
                    })
                  }
                  fullWidth
                >
                  {STAGES.map((stage) => (
                    <MenuItem key={stage.value} value={stage.value}>
                      {stage.label}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField
                  select
                  label="Equipo local"
                  value={form.localTeamId}
                  onChange={(event) => setForm({ ...form, localTeamId: event.target.value })}
                  fullWidth
                >
                  {teams.map((team) => (
                    <MenuItem key={team.id} value={team.id}>
                      {team.country}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField
                  select
                  label="Equipo visitante"
                  value={form.awayTeamId}
                  onChange={(event) => setForm({ ...form, awayTeamId: event.target.value })}
                  fullWidth
                >
                  {teams.map((team) => (
                    <MenuItem key={team.id} value={team.id}>
                      {team.country}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField
                  label="Fecha y hora"
                  type="datetime-local"
                  value={form.date}
                  onChange={(event) => setForm({ ...form, date: event.target.value })}
                  slotProps={{ inputLabel: { shrink: true } }}
                  fullWidth
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={form.salesEnabled}
                      onChange={(event) =>
                        setForm({ ...form, salesEnabled: event.target.checked })
                      }
                    />
                  }
                  label="Ventas activas"
                />
              </Box>

              <Box>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                  Precios por sector (US$)
                </Typography>
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
                    gap: 2,
                  }}
                >
                  {stadiums
                    .find((stadium) => stadium.id === form.stadiumId)
                    ?.sectors.map((sector) => (
                      <TextField
                        key={sector.id}
                        label={`${sector.name} (${sector.type})`}
                        type="number"
                        size="small"
                        value={form.prices[sector.id] ?? ''}
                        onChange={(event) =>
                          setForm({
                            ...form,
                            prices: { ...form.prices, [sector.id]: event.target.value },
                          })
                        }
                      />
                    ))}
                </Box>
              </Box>
            </Stack>
          ) : null}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancelar</Button>
          <Button variant="contained" onClick={() => void handleSave()} disabled={saving}>
            {saving ? 'Guardando...' : 'Guardar'}
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
