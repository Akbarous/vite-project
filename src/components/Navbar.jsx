import { NavLink } from 'react-router-dom';
import { Gamepad2 } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        <Gamepad2 size={28} /> AKBAROUS GAME
      </NavLink>
      <div className="nav-links">
        <NavLink to="/">Beranda</NavLink>
        <NavLink to="/consoles">Konsol PS3-PS5</NavLink>
        <NavLink to="/games">Katalog Game</NavLink>
        <NavLink to="/packages">Paket Harga</NavLink>
        <NavLink to="/booking">Booking</NavLink>
        <NavLink to="/status">Cek Unit</NavLink>
        <NavLink to="/about">Tentang & Aturan</NavLink>
        <NavLink to="/contact">Kontak</NavLink>
      </div>
    </nav>
  );
}
