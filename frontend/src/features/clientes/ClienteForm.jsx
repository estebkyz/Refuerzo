import { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  CircularProgress,
  Alert,
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';

const camposVacios = { documento: '', nombre: '', direccion: '', telefono: '' };

function ClienteForm({ open, onClose, onSave, clienteEditar }) {
  const [form, setForm] = useState(camposVacios);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (clienteEditar) {
      setForm({
        documento: clienteEditar.documento,
        nombre: clienteEditar.nombre,
        direccion: clienteEditar.direccion,
        telefono: clienteEditar.telefono,
      });
    } else {
      setForm(camposVacios);
    }
    setError('');
  }, [clienteEditar, open]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await onSave(form);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ fontWeight: 'bold', color: '#1a237e' }}>
        {clienteEditar ? 'Editar Cliente' : 'Nuevo Cliente'}
      </DialogTitle>

      <Box component="form" onSubmit={handleSubmit}>
        <DialogContent dividers>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Documento"
                name="documento"
                value={form.documento}
                onChange={handleChange}
                fullWidth
                required
                disabled={!!clienteEditar} 
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Teléfono"
                name="telefono"
                value={form.telefono}
                onChange={handleChange}
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Nombre completo"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Dirección"
                name="direccion"
                value={form.direccion}
                onChange={handleChange}
                fullWidth
                required
                multiline
                rows={2}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
          <Button
            onClick={onClose}
            variant="outlined"
            color="inherit"
            startIcon={<CancelIcon />}
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="contained"
            startIcon={loading ? <CircularProgress size={16} color="inherit" /> : <SaveIcon />}
            disabled={loading}
            sx={{
              background: 'linear-gradient(135deg, #1565c0, #42a5f5)',
              '&:hover': { background: 'linear-gradient(135deg, #0d47a1, #1565c0)' },
            }}
          >
            {loading ? 'Guardando...' : 'Guardar'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}

export default ClienteForm;
