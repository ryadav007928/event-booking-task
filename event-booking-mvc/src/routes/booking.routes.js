const router = require('express').Router();
const bookingController = require('../controllers/booking/booking.controller');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.post('/', protect, authorize('user', 'admin'), bookingController.bookEvent);
router.get('/my', protect, authorize('user', 'admin'), bookingController.myBookings);
router.get('/export', protect, authorize('admin'), bookingController.exportBookings);

module.exports = router;
