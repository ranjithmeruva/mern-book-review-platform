const Review = require('../models/Review');
const updateBookRating = require('../utils/calcRating');
exports.addOrUpdateReview = async (req, res) => {
  const { rating, reviewText, bookId } = req.body;
  const userId = req.user._id;
  try {
    const existing = await Review.findOne({ bookId, userId });
    if (existing) {
      existing.rating = rating; existing.reviewText = reviewText; await existing.save();
      await updateBookRating(bookId);
      return res.json(existing);
    }
    const review = await Review.create({ bookId, userId, rating, reviewText });
    await updateBookRating(bookId);
    res.status(201).json(review);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: 'Not found' });
    if (review.userId.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' });
    const bookId = review.bookId;
    await review.remove();
    await updateBookRating(bookId);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
exports.getReviewsForBook = async (req, res) => {
  try {
    const reviews = await Review.find({ bookId: req.params.bookId }).populate('userId', 'name').sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
exports.getMyReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ userId: req.user._id }).populate('bookId', 'title author').sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
