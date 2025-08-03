import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ItemList from './pages/ItemList';
import PrintBarcode from './pages/PrintBarcode';

const App = () => {
  return (
    <Router>
      <div style={{ fontFamily: 'sans-serif' }}>
        <header>
          <div className="logo-container">
            <h1>Amanah</h1>
            <p>Weight Barcode Generator</p>
          </div>
          <nav>
            <Link to="/daftar-item">Daftar Item</Link>
            <Link to="/cetak-barcode">Cetak Barcode</Link>
          </nav>
        </header>
        <Routes>
          <Route path="/daftar-item" element={<ItemList />} />
          <Route path="/cetak-barcode" element={<PrintBarcode />} />
          <Route path="/" element={<ItemList />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;