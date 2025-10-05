const router = require('express').Router();
const auth = require('../middleware/auth');
const ctrl = require('../controllers/reviewController');
router.post('/', auth, ctrl.addOrUpdateReview);
router.delete('/:id', auth, ctrl.deleteReview);
router.get('/:bookId', ctrl.getReviewsForBook);
router.get('/user/me', auth, ctrl.getMyReviews);
module.exports = router;
