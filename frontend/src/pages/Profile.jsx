import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../auth/AuthContext';
import API from '../api';
import { Link } from 'react-router-dom';
export default function Profile(){
  const { user } = useContext(AuthContext);
  const [myBooks, setMyBooks] = useState([]);
  const [myReviews, setMyReviews] = useState([]);
  useEffect(()=>{ if (user) API.get('/books').then(r=>{ setMyBooks(r.data.books.filter(b => b.addedBy === user.id)); }); if (user) API.get('/reviews/user/me').then(r=>setMyReviews(r.data)); },[user]);
  return (
    <div>
      <h2>{user?.name}'s Profile</h2>
      <h3>My Books</h3>
      <ul>{myBooks.map(b => <li key={b._id}><Link to={`/books/${b._id}`}>{b.title}</Link></li>)}</ul>
      <h3>My Reviews</h3>
      <ul>{myReviews.map(r => <li key={r._id}><Link to={`/books/${r.bookId._id}`}>{r.bookId.title}</Link> — {r.rating} ⭐ — {r.reviewText}</li>)}</ul>
    </div>
  );
}
