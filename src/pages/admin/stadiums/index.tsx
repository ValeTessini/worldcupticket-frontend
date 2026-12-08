import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { getAdminStadiums, updateStadiumSectors } from '@/features/admin/api';
import type { AdminStadium, AdminStadiumSector } from '@/features/admin/types';

export default function AdminStadiums() {
  const [stadiums, setStadiums] = useState<AdminStadium[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<AdminStadium | null>(null);
  const [sectors, setSectors] = useState<AdminStadiumSector[]>([]);
  const [saving, setSaving] = useState(false);

  async function refreshData() {
    try {
      setStadiums(await getAdminStadiums());
      setError('');
    } catch (err) {
      console.error(err);
      setError('No se pudieron cargar los estadios.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const data = await getAdminStadiums();
        if (!cancelled) {
          setStadiums(data);
          setError('');
        }
      } catch (err) {
        if (!cancelled) {
          console.error(err);
          setError('No se pudieron cargar los estadios.');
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

  function openEdit(stadium: AdminStadium) {
    setEditing(stadium);
    setSectors(stadium.sectors.map((sector) => ({ ...sector })));
    setDialogOpen(true);
  }

  function updateSector(index: number, patch: Partial<AdminStadiumSector>) {
    setSectors((current) =>
      current.map((sector, currentIndex) =>
        currentIndex === index ? { ...sector, ...patch } : sector,
      ),
    );
  }

  function addSector() {
    setSectors((current) => [
      ...current,
      { id: '', name: '', capacity: 0, type: 'GENERAL' },
    ]);
  }

  function removeSector(index: number) {
    setSectors((current) => current.filter((_, currentIndex) => currentIndex !== index));
  }

  async function handleSave() {
    if (!editing) {
      return;
    }
    try {
      setSaving(true);
      await updateStadiumSectors(
        editing.id,
        sectors.map((sector) => ({ ...sector, capacity: Number(sector.capacity) })),
      );
      setDialogOpen(false);
      await refreshData();
    } catch (err) {
      console.error(err);
      setError('No se pudieron guardar los sectores.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Stack spacing={2}>
      <Typography color="text.secondary">
        Editá capacidad, nombre y tipo (GENERAL/VIP) de los sectores de cada estadio.
      </Typography>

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
                  <TableCell>Estadio</TableCell>
                  <TableCell>Ciudad</TableCell>
                  <TableCell>País</TableCell>
                  <TableCell align="right">Sectores</TableCell>
                  <TableCell align="right">Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {stadiums.map((stadium) => (
                  <TableRow key={stadium.id}>
                    <TableCell>{stadium.name}</TableCell>
                    <TableCell>{stadium.city}</TableCell>
                    <TableCell>{stadium.country}</TableCell>
                    <TableCell align="right">{stadium.sectors.length}</TableCell>
                    <TableCell align="right">
                      <IconButton onClick={() => openEdit(stadium)} aria-label="Editar sectores">
                        <EditIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Sectores de {editing?.name}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            {sectors.map((sector, index) => (
              <Box
                key={`${sector.id || 'nuevo'}-${index}`}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: '2fr 1fr 1fr auto' },
                  gap: 2,
                  alignItems: 'center',
                }}
              >
                <TextField
                  label="Nombre"
                  size="small"
                  value={sector.name}
                  onChange={(event) => updateSector(index, { name: event.target.value })}
                />
                <TextField
                  label="Capacidad"
                  type="number"
                  size="small"
                  value={sector.capacity}
                  onChange={(event) =>
                    updateSector(index, { capacity: Number(event.target.value) })
                  }
                />
                <TextField
                  select
                  label="Tipo"
                  size="small"
                  value={sector.type}
                  onChange={(event) =>
                    updateSector(index, {
                      type: event.target.value as AdminStadiumSector['type'],
                    })
                  }
                >
                  <MenuItem value="GENERAL">GENERAL</MenuItem>
                  <MenuItem value="VIP">VIP</MenuItem>
                </TextField>
                <IconButton color="error" onClick={() => removeSector(index)} aria-label="Eliminar sector">
                  <DeleteIcon />
                </IconButton>
              </Box>
            ))}
            <Box>
              <Button startIcon={<AddIcon />} onClick={addSector}>
                Agregar sector
              </Button>
            </Box>
          </Stack>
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
