import React, { useState, useContext } from 'react';
import { AuthContext } from '../auth/AuthContext';
import { useNavigate } from 'react-router-dom';
export default function Login(){
  const [form,setForm] = useState({ email:'', password:'' });
  const { login } = useContext(AuthContext);
  const nav = useNavigate();
  const submit = async (e)=>{ e.preventDefault(); await login(form.email, form.password); nav('/'); };
  return (
    <form onSubmit={submit} className="form">
      <h2>Login</h2>
      <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email" required />
      <input value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Password" type="password" required />
      <button type="submit">Login</button>
    </form>
  );
}
