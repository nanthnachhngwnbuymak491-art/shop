import React from 'react';
import places from './data/product';
import ProductCard from './components/ProductCard';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="main-header">
        {/* ข้อ 2: เปลี่ยนชื่อร้านค้าเรียบร้อย */}
        <h1>💎 Omsin's Online Apparel & Shoes 💎</h1>
        <p>ร้านค้าแฟชั่นออนไลน์ของออมสิน ศูนย์รวมเสื้อผ้าแนวสตรีทและรองเท้ายอดนิยม</p>
      </header>
      
      <main className="product-grid">
        {places.map((place) => (
          <ProductCard key={place.id} place={place} />
        ))}
      </main>
    </div>
  );
}

export default App;