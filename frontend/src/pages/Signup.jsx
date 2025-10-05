import React, { useState, useContext } from 'react';
import { AuthContext } from '../auth/AuthContext';
import { useNavigate } from 'react-router-dom';
export default function Signup(){
  const [form,setForm] = useState({ name:'', email:'', password:'' });
  const { signup } = useContext(AuthContext);
  const nav = useNavigate();
  const submit = async (e)=>{ e.preventDefault(); await signup(form.name, form.email, form.password); nav('/login'); };
  return (
    <form onSubmit={submit} className="form">
      <h2>Signup</h2>
      <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name" required />
      <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email" required />
      <input value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Password" type="password" required />
      <button type="submit">Signup</button>
    </form>
  );
}
