import React, { useEffect, useState } from 'react';
import API from '../api';
import { Link } from 'react-router-dom';
import Pagination from '../components/Pagination';
export default function BookList(){
  const [books,setBooks] = useState([]);
  const [page,setPage] = useState(1);
  const [totalPages,setTotalPages] = useState(1);
  const [search,setSearch] = useState('');
  const [sort,setSort] = useState('newest');
  const [genre,setGenre] = useState('');
  useEffect(()=>{ (async ()=>{
    const res = await API.get(`/books?page=${page}&search=${encodeURIComponent(search)}&sort=${sort}&genre=${genre}`);
    setBooks(res.data.books); setTotalPages(res.data.totalPages);
  })(); },[page,search,sort,genre]);
  return (
    <div>
      <h2>Books</h2>
      <div style={{display:'flex',gap:8,marginBottom:8}}>
        <input placeholder="Search title or author" value={search} onChange={e=>setSearch(e.target.value)} />
        <select value={sort} onChange={e=>setSort(e.target.value)}>
          <option value="newest">Newest</option>
          <option value="year_desc">Year (new → old)</option>
          <option value="year_asc">Year (old → new)</option>
          <option value="rating_desc">Top rated</option>
        </select>
        <input placeholder="Genre" value={genre} onChange={e=>setGenre(e.target.value)} />
      </div>
      <ul>
        {books.map(b=> (
          <li key={b._id} className="book-item">
            <Link to={`/books/${b._id}`}><h3>{b.title}</h3></Link>
            <p>{b.author} • {b.genre} • {b.year}</p>
            <p>Avg: {b.avgRating ? b.avgRating.toFixed(1) : 'No ratings'}</p>
          </li>
        ))}
      </ul>
      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
    </div>
  );
}
