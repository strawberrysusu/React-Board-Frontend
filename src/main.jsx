import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom' // 👈 이거 추가 1

ReactDOM.createRoot(document.getElementById('root')).render(
  // 👇 <BrowserRouter> 로 App을 감싸야 한다! (추가 2)
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)