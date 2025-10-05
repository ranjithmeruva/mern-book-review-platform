import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../api';
import { AuthContext } from '../auth/AuthContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
export default function BookDetails(){
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({ rating:5, reviewText:'' });
  const fetch = async ()=>{
    const b = await API.get(`/books/${id}`); setBook(b.data);
    const r = await API.get(`/reviews/${id}`); setReviews(r.data);
  };
  useEffect(()=>{ fetch(); },[]);
  const submit = async (e)=>{ e.preventDefault(); await API.post(`/reviews`, { bookId:id, rating: form.rating, reviewText: form.reviewText }); setForm({ rating:5, reviewText:'' }); fetch(); };
  const del = async (revId)=>{ await API.delete(`/reviews/${revId}`); fetch(); };
  const distribution = [1,2,3,4,5].map(star => ({ star, count: reviews.filter(r=>r.rating===star).length }));
  return (
    <div>
      {book && <>
        <h2>{book.title}</h2>
        <p>{book.author} • {book.genre} • {book.year}</p>
        <p>{book.description}</p>
        <p>Avg Rating: {book.avgRating ? book.avgRating.toFixed(1) : 'No ratings'}</p>
        {user && user.id === book.addedBy && <Link to={`/edit/${book._id}`}>Edit Book</Link>}
      </>}
      <section>
        <h3>Reviews</h3>
        {reviews.map(r => (
          <div key={r._id} className="review">
            <strong>{r.userId.name}</strong>
            <span> - {r.rating} ⭐</span>
            <p>{r.reviewText}</p>
            {user && user.id === r.userId._id && <button onClick={()=>del(r._id)}>Delete</button>}
          </div>
        ))}
      </section>
      {user && (
        <form onSubmit={submit} className="form">
          <h4>Add / Update Review</h4>
          <label>Rating
            <select value={form.rating} onChange={e=>setForm({...form, rating: parseInt(e.target.value)})}>
              {[5,4,3,2,1].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
          <textarea value={form.reviewText} onChange={e=>setForm({...form, reviewText: e.target.value})} placeholder="Review text" />
          <button type="submit">Submit</button>
        </form>
      )}
      <div style={{height:260, marginTop:24}}>
        <h4>Rating Distribution</h4>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={distribution} layout="vertical">
            <XAxis type="number" />
            <YAxis dataKey="star" type="category" />
            <Tooltip />
            <Bar dataKey="count" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
