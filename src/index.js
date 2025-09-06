import React from 'react';
import ReactDOM from 'react-dom/client';
import BhpApp from './BhpApp';

const bhpRoot = ReactDOM.createRoot(document.getElementById('bhpRoot'));
bhpRoot.render(
  <React.StrictMode>
    <BhpApp />
  </React.StrictMode>
);
