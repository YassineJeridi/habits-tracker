require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL, { useNewUrlParser: true, useUnifiedTopology: true });

const habitRoutes = require('./routes/habitRoutes');
app.use('/api/habits', habitRoutes);

app.listen(4000, () => console.log('Backend running on http://localhost:4000'));