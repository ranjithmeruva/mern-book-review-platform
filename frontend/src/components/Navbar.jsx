import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../auth/AuthContext';
export default function Navbar(){
  const { user, logout } = useContext(AuthContext);
  const nav = useNavigate();
  const [dark, setDark] = useState(() => localStorage.getItem('dark') === '1');
  const toggle = () => { const v = !dark; setDark(v); document.body.classList.toggle('dark', v); localStorage.setItem('dark', v ? '1' : '0'); };
  return (
    <nav className="nav">
      <Link to="/">Home</Link>
      <label style={{marginLeft:8}}>Search</label>
      <Link to="/">Search</Link>
      {user ? <>
        <Link to="/add">Add Book</Link>
        <Link to="/profile">Profile</Link>
        <button onClick={() => { logout(); nav('/login'); }}>Logout</button>
      </> : <>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
      </>}
      <button onClick={toggle} style={{marginLeft:8}}>{dark ? 'Light' : 'Dark'}</button>
    </nav>
  );
}
