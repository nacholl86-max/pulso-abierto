import { Link, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import NotFoundPage from './pages/NotFoundPage';
export default function App() { return <>
  <a className="skip-link" href="#contenido">Ir al contenido principal</a>
  <header className="site-header"><div className="container"><p className="eyebrow">INFORMACIÓN PÚBLICA · CRIPTOMONEDAS</p>
    <h1>Pulso Abierto</h1><p className="subtitle">Consultá los precios de Bitcoin, Ethereum y Solana en dólares estadounidenses.</p>
    <nav aria-label="Navegación principal"><Link className="header-link" to="/">Inicio y cotizaciones</Link></nav>
  </div></header>
  <Routes><Route path="/" element={<HomePage/>}/><Route path="/criptomonedas/:id" element={<DetailPage/>}/><Route path="*" element={<NotFoundPage/>}/></Routes>
  <footer className="site-footer"><div className="container">Fuente: <a href="https://www.coingecko.com/" target="_blank" rel="noopener noreferrer">CoinGecko</a>. Datos públicos sujetos a actualización. Proyecto académico.</div></footer>
</>; }
