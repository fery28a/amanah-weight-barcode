import React, { useState, useEffect } from 'react';
import { getItems, addItem, updateItem, deleteItem } from '../api/items';

const ItemList = () => {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({ kodeItem: '', namaItem: '' });
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const { data } = await getItems();
    setItems(data);
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      await addItem(newItem);
      setNewItem({ kodeItem: '', namaItem: '' });
      fetchItems();
      document.getElementById('kodeItemInput')?.focus();
    } catch (error) {
      alert('Gagal menambah item. Pastikan kode item 5 digit dan unik.');
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateItem(editingItem._id, { namaItem: editingItem.namaItem });
      setEditingItem(null);
      fetchItems();
    } catch (error) {
      alert('Gagal mengupdate item.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus item ini?')) {
      await deleteItem(id);
      fetchItems();
    }
  };

  const handleInputKeydown = (e, nextInputId) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      document.getElementById(nextInputId)?.focus();
    }
  };

  return (
    <main>
      <h2>Daftar Item</h2>
      
      <form onSubmit={handleAddSubmit} className="form-container">
        <input 
          id="kodeItemInput"
          type="text" 
          placeholder="Kode Item (5 digit)" 
          value={newItem.kodeItem}
          onChange={(e) => setNewItem({ ...newItem, kodeItem: e.target.value })}
          maxLength="5"
          onKeyDown={(e) => handleInputKeydown(e, 'namaItemInput')}
          required
        />
        <input
          id="namaItemInput"
          type="text"
          placeholder="Nama Item"
          value={newItem.namaItem}
          onChange={(e) => setNewItem({ ...newItem, namaItem: e.target.value })}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleAddSubmit(e);
            }
          }}
          required
        />
        <button type="submit">Tambah Item</button>
      </form>

      <div className="item-list">
        {items.map((item) => (
          <div key={item._id} className="item-card">
            {editingItem?._id === item._id ? (
              <form onSubmit={handleEditSubmit} style={{ display: 'flex', flex: 1, gap: '1rem', alignItems: 'center' }}>
                <div className="item-details">
                    <h4>{item.kodeItem}</h4>
                </div>
                <input
                  type="text"
                  value={editingItem.namaItem}
                  onChange={(e) => setEditingItem({ ...editingItem, namaItem: e.target.value })}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleEditSubmit(e);
                    } else if (e.key === 'Escape') {
                      setEditingItem(null);
                    }
                  }}
                  autoFocus
                />
                <div className="actions">
                    <button type="submit">Simpan</button>
                    <button type="button" onClick={() => setEditingItem(null)}>Batal</button>
                </div>
              </form>
            ) : (
              <>
                <div className="item-details">
                    <h4>{item.namaItem}</h4>
                    <p>Kode: {item.kodeItem}</p>
                </div>
                <div className="actions">
                    <button onClick={() => setEditingItem(item)} className="edit-btn">Edit</button>
                    <button onClick={() => handleDelete(item._id)} className="delete-btn">Hapus</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </main>
  );
};

export default ItemList;