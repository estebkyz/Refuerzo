const express = require('express');
const router = express.Router();
const Cliente = require('../models/Cliente');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  try {
    const clientes = await Cliente.find().sort({ createdAt: -1 });
    res.json(clientes);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error en el servidor');
  }
});

router.post('/', auth, async (req, res) => {
  const { documento, nombre, direccion, telefono } = req.body;

  try {
    let cliente = await Cliente.findOne({ documento });
    if (cliente) {
      return res.status(400).json({ msg: 'El cliente con este documento ya existe' });
    }

    cliente = new Cliente({
      documento,
      nombre,
      direccion,
      telefono
    });

    await cliente.save();
    res.status(201).json(cliente);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error en el servidor');
  }
});

router.put('/:id', auth, async (req, res) => {
  const { documento, nombre, direccion, telefono } = req.body;

  const clienteFields = {};
  if (documento) clienteFields.documento = documento;
  if (nombre) clienteFields.nombre = nombre;
  if (direccion) clienteFields.direccion = direccion;
  if (telefono) clienteFields.telefono = telefono;

  try {
    let cliente = await Cliente.findById(req.params.id);

    if (!cliente) return res.status(404).json({ msg: 'Cliente no encontrado' });

    cliente = await Cliente.findByIdAndUpdate(
      req.params.id,
      { $set: clienteFields },
      { new: true }
    );

    res.json(cliente);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error en el servidor');
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    let cliente = await Cliente.findById(req.params.id);

    if (!cliente) return res.status(404).json({ msg: 'Cliente no encontrado' });

    await Cliente.findByIdAndDelete(req.params.id);

    res.json({ msg: 'Cliente eliminado' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error en el servidor');
  }
});

module.exports = router;
