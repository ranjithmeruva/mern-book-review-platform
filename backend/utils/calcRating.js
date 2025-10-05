const Book = require('../models/Book');
const Review = require('../models/Review');
module.exports = async function updateBookRating(bookId) {
  const agg = await Review.aggregate([
    { $match: { bookId: bookId } },
    { $group: { _id: '$bookId', avg: { $avg: '$rating' }, count: { $sum: 1 } } }
  ]);
  if (agg.length) {
    await Book.findByIdAndUpdate(bookId, { avgRating: agg[0].avg, reviewsCount: agg[0].count });
  } else {
    await Book.findByIdAndUpdate(bookId, { avgRating: 0, reviewsCount: 0 });
  }
};
