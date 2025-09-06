import React from 'react';
import BhpFuncComp from './BhpFuncComp';
import BhpClassComp from './BhpClassComp';
import BhpRenderList from './BhpRenderList';   // Thêm import để render danh sách

function BhpApp() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>👨‍💻 Bùi Hữu Phúc</h1>
      <h2>Ôn tập: Component / Props / State / Render List + Key</h2>
      <hr />

      {/* Function Component */}
      <BhpFuncComp fullname="Bùi Hữu A" age={21} subject="ReactJS" />

      <hr />

      {/* Class Component */}
      <BhpClassComp name="Bùi Hữu Phúc" age={22} subject="NodeJS" />

      <hr />

      {/* Render List với 5 đối tượng */}
      <BhpRenderList />
    </div>
  );
}

export default BhpApp;
