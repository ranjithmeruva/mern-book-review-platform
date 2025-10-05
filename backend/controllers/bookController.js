const Book = require('../models/Book');
const Review = require('../models/Review');
exports.createBook = async (req, res) => {
  const { title, author, description, genre, year } = req.body;
  const addedBy = req.user._id;
  try {
    const book = await Book.create({ title, author, description, genre, year, addedBy });
    res.status(201).json(book);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
exports.getBooks = async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page || '1'));
  const limit = 5;
  const skip = (page - 1) * limit;
  const search = req.query.search || '';
  const genre = req.query.genre || '';
  const sort = req.query.sort || 'newest'; // newest | year_asc | year_desc | rating_desc
  try {
    const filter = {};
    if (search) filter.$or = [{ title: new RegExp(search, 'i') }, { author: new RegExp(search, 'i') }];
    if (genre) filter.genre = genre;
    let q = Book.find(filter);
    if (sort === 'year_asc') q = q.sort({ year: 1 });
    else if (sort === 'year_desc') q = q.sort({ year: -1 });
    else if (sort === 'rating_desc') q = q.sort({ avgRating: -1 });
    else q = q.sort({ createdAt: -1 });
    const total = await Book.countDocuments(filter);
    const books = await q.skip(skip).limit(limit).lean();
    res.json({ books, page, totalPages: Math.ceil(total / limit), total });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
exports.getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).lean();
    if (!book) return res.status(404).json({ message: 'Not found' });
    res.json(book);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Not found' });
    if (book.addedBy.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' });
    Object.assign(book, req.body);
    await book.save();
    res.json(book);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Not found' });
    if (book.addedBy.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' });
    await Review.deleteMany({ bookId: book._id });
    await book.remove();
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
