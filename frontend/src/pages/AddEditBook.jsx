import React, { useState, useEffect, useContext } from 'react';
import API from '../api';
import { useNavigate, useParams } from 'react-router-dom';
import { AuthContext } from '../auth/AuthContext';
export default function AddEditBook(){
  const { id } = useParams();
  const nav = useNavigate();
  const { user } = useContext(AuthContext);
  const [form, setForm] = useState({ title:'', author:'', description:'', genre:'', year:new Date().getFullYear() });
  useEffect(()=>{ if (id) API.get(`/books/${id}`).then(r=>setForm(r.data)); },[id]);
  const submit = async (e)=>{ e.preventDefault(); if (id) await API.put(`/books/${id}`, form); else await API.post(`/books`, form); nav('/'); };
  return (
    <form onSubmit={submit} className="form">
      <h2>{id ? 'Edit' : 'Add'} Book</h2>
      <input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Title" required />
      <input value={form.author} onChange={e=>setForm({...form,author:e.target.value})} placeholder="Author" required />
      <input value={form.genre} onChange={e=>setForm({...form,genre:e.target.value})} placeholder="Genre" />
      <input type="number" value={form.year} onChange={e=>setForm({...form,year:parseInt(e.target.value)})} placeholder="Year" />
      <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Description" />
      <button type="submit">Save</button>
    </form>
  );
}
