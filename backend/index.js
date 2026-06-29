const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB conectado'))
  .catch((err) => console.error('Error conectando a Mongo DB:', err.message));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/clientes', require('./routes/clientes'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Servidor escuchando el puerto ${PORT}`));
