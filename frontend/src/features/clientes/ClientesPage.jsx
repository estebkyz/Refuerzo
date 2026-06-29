import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Tooltip,
  Snackbar,
  Alert,
  Chip,
  CircularProgress,
  AppBar,
  Toolbar,
  Avatar,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import LogoutIcon from '@mui/icons-material/Logout';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import ClienteForm from './ClienteForm';
import { getClientes, createCliente, updateCliente, deleteCliente } from './clientesService';
import { logout } from '../auth/authService';

function ClientesPage() {
  const navigate = useNavigate();
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openForm, setOpenForm] = useState(false);
  const [clienteEditar, setClienteEditar] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const username = localStorage.getItem('username') || 'admin';

  useEffect(() => {
    cargarClientes();
  }, []);

  const cargarClientes = async () => {
    setLoading(true);
    try {
      const data = await getClientes();
      setClientes(data);
    } catch (err) {
      mostrarSnackbar('Error al cargar clientes', 'error');
    } finally {
      setLoading(false);
    }
  };

  const mostrarSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleAbrirCrear = () => {
    setClienteEditar(null);
    setOpenForm(true);
  };

  const handleAbrirEditar = (cliente) => {
    setClienteEditar(cliente);
    setOpenForm(true);
  };

  const handleGuardar = async (formData) => {
    if (clienteEditar) {
      await updateCliente(clienteEditar._id, formData);
      mostrarSnackbar('Cliente actualizado correctamente');
    } else {
      await createCliente(formData);
      mostrarSnackbar('Cliente creado correctamente');
    }
    await cargarClientes();
  };

  const handleEliminar = async (cliente) => {
    if (!window.confirm(`¿Eliminar al cliente ${cliente.nombre}?`)) return;
    try {
      await deleteCliente(cliente._id);
      mostrarSnackbar('Cliente eliminado');
      await cargarClientes();
    } catch (err) {
      mostrarSnackbar('Error al eliminar cliente', 'error');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f0f4ff' }}>
      <AppBar
        position="static"
        elevation={0}
        sx={{
          background: 'linear-gradient(135deg, #1a237e 0%, #0d47a1 100%)',
        }}
      >
        <Toolbar>
          <PeopleAltIcon sx={{ mr: 1.5 }} />
          <Typography variant="h6" fontWeight="bold" sx={{ flexGrow: 1 }}>
            Sistema de clientes
          </Typography>
          <Chip
            avatar={<Avatar sx={{ bgcolor: '#42a5f5' }}>{username[0].toUpperCase()}</Avatar>}
            label={username}
            sx={{ color: 'white', borderColor: 'white', mr: 2 }}
            variant="outlined"
          />
          <Tooltip title="Cerrar sesión">
            <IconButton color="inherit" onClick={handleLogout}>
              <LogoutIcon />
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 4 }}>
        {/* Cabecera */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h5" fontWeight="bold" color="#1a237e">
              Gestión de clientes
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {clientes.length} cliente(s) registrado(s)
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAbrirCrear}
            sx={{
              borderRadius: 3,
              fontWeight: 'bold',
              background: 'linear-gradient(135deg, #1565c0, #42a5f5)',
              '&:hover': { background: 'linear-gradient(135deg, #0d47a1, #1565c0)' },
            }}
          >
            Nuevo Cliente
          </Button>
        </Box>

        <Paper elevation={3} sx={{ borderRadius: 3, overflow: 'hidden' }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: 'linear-gradient(135deg, #1a237e, #0d47a1)' }}>
                  {['Documento', 'Nombre', 'Dirección', 'Teléfono', 'Acciones'].map((col) => (
                    <TableCell
                      key={col}
                      sx={{ color: 'white', fontWeight: 'bold', fontSize: '0.9rem' }}
                    >
                      {col}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                      <CircularProgress />
                      <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
                        Cargando clientes...
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : clientes.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                      <Typography color="text.secondary">
                        No hay clientes registrados.
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  clientes.map((cliente, index) => (
                    <TableRow
                      key={cliente._id}
                      sx={{
                        bgcolor: index % 2 === 0 ? '#fff' : '#f5f8ff',
                        '&:hover': { bgcolor: '#e8eeff', transition: '0.2s' },
                      }}
                    >
                      <TableCell>
                        <Chip label={cliente.documento} size="small" color="primary" variant="outlined" />
                      </TableCell>
                      <TableCell sx={{ fontWeight: 500 }}>{cliente.nombre}</TableCell>
                      <TableCell>{cliente.direccion}</TableCell>
                      <TableCell>{cliente.telefono}</TableCell>
                      <TableCell>
                        <Tooltip title="Editar">
                          <IconButton
                            size="small"
                            color="primary"
                            onClick={() => handleAbrirEditar(cliente)}
                            sx={{ mr: 1 }}
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Eliminar">
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => handleEliminar(cliente)}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>

      <ClienteForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSave={handleGuardar}
        clienteEditar={clienteEditar}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          variant="filled"
          sx={{ borderRadius: 2 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default ClientesPage;
