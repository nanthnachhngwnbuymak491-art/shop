import React from 'react';

export default function ProductCard({ place }) {
  return (
    <div className="product-card">
      <img src={place?.image} alt={place?.name} className="product-img" />
      <div className="product-info">
        <span className="product-type">{place?.type}</span>
        <h3>{place?.name}</h3>
        <p className="price">💰 {place?.price}</p>
        <p className="desc">{place?.description}</p>
        
        <hr className="card-divider" />
        
        {/* ข้อ 5: แสดงข้อมูลจำนวนสินค้า stock */}
        <p className="stock-text">📦 จำนวนสินค้าในระบบ: <b>{place?.stock ?? 0}</b> ชิ้น</p>
        
        <div className="badge-container">
          {/* ข้อ 6: เพิ่มข้อความ "พร้อมขาย" */}
          {place?.isReady && <span className="status-ready">🟢 พร้อมขาย</span>}
          
          {/* ข้อ 7: เพิ่มข้อความ "สินค้าขายดี" */}
          {place?.isBestSeller && <span className="badge-bestseller">🔥 สินค้าขายดี</span>}
        </div>
      </div>
    </div>
  );
}