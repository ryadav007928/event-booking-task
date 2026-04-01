const router = require('express').Router();
const eventController = require('../controllers/event/event.controller');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.get('/', eventController.getEvents);
router.post('/', protect, authorize('admin'), eventController.createEvent);
router.put('/:id', protect, authorize('admin'), eventController.updateEvent);
router.delete('/:id', protect, authorize('admin'), eventController.deleteEvent);

module.exports = router;
