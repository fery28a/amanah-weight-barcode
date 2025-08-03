import React, { useState, useEffect } from 'react';
import { getItems } from '../api/items';
import JsBarcode from 'jsbarcode';

const PrintBarcode = () => {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [weight, setWeight] = useState('');
  const [barcodeValue, setBarcodeValue] = useState('');

  useEffect(() => {
    fetchItems();
  }, []);

  useEffect(() => {
    if (barcodeValue) {
      JsBarcode('#barcode-display', barcodeValue, {
        format: 'CODE128',
        displayValue: true,
        fontSize: 20,
        textMargin: 2,
        height: 50,
      });
    }
  }, [barcodeValue]);

  const fetchItems = async () => {
    const { data } = await getItems();
    setItems(data);
  };

  const handleItemSelect = (item) => {
    setSelectedItem(item);
    setWeight('');
    setBarcodeValue('');
    setTimeout(() => {
      document.getElementById('weightInput')?.focus();
    }, 100);
  };

  const handleWeightChange = (e) => {
    const newWeight = e.target.value;
    setWeight(newWeight);
    
    if (selectedItem && newWeight) {
      const formattedWeight = String(newWeight).padStart(6, '0');
      const newBarcodeValue = `20${selectedItem.kodeItem}${formattedWeight}`;
      setBarcodeValue(newBarcodeValue);
    } else {
      setBarcodeValue('');
    }
  };

  const handlePrint = () => {
    if (!selectedItem || !weight || !barcodeValue) {
      alert('Pilih item dan masukkan berat terlebih dahulu.');
      return;
    }
    
    const printWindow = window.open('', '', 'height=600,width=800');
    
    const printContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Cetak Barcode</title>
        <style>
          @page {
            size: 70mm auto;
            margin: 0;
          }
          body { 
            font-family: sans-serif; 
            text-align: center; 
            margin: 0;
            padding: 5mm;
          }
          svg { 
            width: 100%; 
            height: auto; 
            margin-bottom: 10px; 
          }
          h3, p { margin: 0; }
        </style>
      </head>
      <body>
        <h3>Amanah</h3>
        <p style="margin-top: 5px; font-size: 14px;">${selectedItem.namaItem}</p>
        <svg id="barcode-print"></svg>
        <script src="https://cdn.jsdelivr.net/npm/jsbarcode@3.11.5/dist/JsBarcode.all.min.js"></script>
        <script>
          document.addEventListener('DOMContentLoaded', () => {
            JsBarcode("#barcode-print", "${barcodeValue}", {
              format: "CODE128",
              displayValue: true,
              fontSize: 24,
              textMargin: 5,
              height: 60
            });
            setTimeout(() => {
              window.print();
              window.close();
            }, 300);
          });
        </script>
      </body>
      </html>
    `;

    printWindow.document.write(printContent);
    printWindow.document.close();
  };

  return (
    <main className="print-page-container">
      <h2>Cetak Barcode</h2>

      <div className="print-layout">
        {/* Kolom Kiri: Daftar Item */}
        <div className="item-list-container">
          {items.map((item) => (
            <div 
              key={item._id} 
              className={`print-card-item ${selectedItem?._id === item._id ? 'selected' : ''}`}
              onClick={() => handleItemSelect(item)}
              tabIndex={0}
            >
              <h4>{item.namaItem}</h4>
              <p>Kode: {item.kodeItem}</p>
            </div>
          ))}
        </div>

        {/* Kolom Kanan: Panel Cetak Barcode */}
        <div className="print-panel-container">
          <div className="print-panel-slot">
            {selectedItem ? (
              <>
                <div className="slot-header">
                  <h3>Cetak Barcode: {selectedItem.namaItem}</h3>
                </div>
                <p>Kode: {selectedItem.kodeItem}</p>
                <label htmlFor="weightInput" style={{marginTop: '1rem'}}>Berat (kg):</label>
                <input
                  type="number"
                  id="weightInput"
                  value={weight}
                  onChange={handleWeightChange}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && weight) {
                      handlePrint();
                    }
                  }}
                  autoFocus
                />
                {weight && (
                  <div className="barcode-preview">
                    <svg id="barcode-display"></svg>
                  </div>
                )}
                <button
                  onClick={() => handlePrint()}
                  className="print-button"
                  disabled={!weight}
                >
                  Cetak Barcode
                </button>
              </>
            ) : (
              <p>Pilih item dari daftar di kiri untuk mencetak barcode.</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default PrintBarcode;