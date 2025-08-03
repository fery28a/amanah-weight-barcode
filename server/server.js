const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const Item = require('./models/Item');

// Memuat variabel lingkungan dari .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

// Middleware
app.use(cors());
app.use(express.json());

// Koneksi ke MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Terhubung ke MongoDB'))
  .catch(err => console.error('Gagal terhubung ke MongoDB:', err));

// Endpoint API untuk Items
// Menambah item baru
app.post('/api/items', async (req, res) => {
  try {
    const { kodeItem, namaItem } = req.body;
    const newItem = new Item({ kodeItem, namaItem });
    await newItem.save();
    res.status(201).json(newItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Mendapatkan semua item
app.get('/api/items', async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Mengupdate item
app.put('/api/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { namaItem } = req.body;
    const updatedItem = await Item.findByIdAndUpdate(id, { namaItem }, { new: true });
    if (!updatedItem) return res.status(404).json({ message: 'Item tidak ditemukan' });
    res.json(updatedItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Menghapus item
app.delete('/api/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedItem = await Item.findByIdAndDelete(id);
    if (!deletedItem) return res.status(404).json({ message: 'Item tidak ditemukan' });
    res.json({ message: 'Item berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Mulai server
app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});