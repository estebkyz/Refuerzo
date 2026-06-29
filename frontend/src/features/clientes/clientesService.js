const API_URL = 'http://localhost:4000/api/clientes';

const getAuthHeader = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${localStorage.getItem('token')}`,
});

export const getClientes = async () => {
  const res = await fetch(API_URL, { headers: getAuthHeader() });
  if (!res.ok) throw new Error('Error al obtener clientes');
  return res.json();
};

export const createCliente = async (cliente) => {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: getAuthHeader(),
    body: JSON.stringify(cliente),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.msg || 'Error al crear cliente');
  return data;
};

export const updateCliente = async (id, cliente) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: getAuthHeader(),
    body: JSON.stringify(cliente),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.msg || 'Error al actualizar cliente');
  return data;
};

export const deleteCliente = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
    headers: getAuthHeader(),
  });
  if (!res.ok) throw new Error('Error al eliminar cliente');
  return res.json();
};
