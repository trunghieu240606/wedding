import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import SidePortal from './components/SidePortal';
import './index.css';

// Nếu URL có ?nha=trai hoặc ?nha=gai thì render thẳng bản thiệp tương ứng;
// nếu không có param thì hiển thị Cổng chọn Thiệp Nhà Trai / Thiệp Nhà Gái.
function RootEntry() {
  const params = new URLSearchParams(window.location.search);
  const nhaParam = (params.get('nha') || '').toLowerCase();

  if (nhaParam === 'trai' || nhaParam === 'gai') {
    return <App side={nhaParam} />;
  }

  return <SidePortal />;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RootEntry />
  </React.StrictMode>
);
