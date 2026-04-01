const bookingService = require('../../services/bookingService');

async function bookEvent(req, res, next) {
  try {
    const booking = await bookingService.bookEvent(req.body, req.user._id);
    res.status(201).json({
      success: true,
      message: 'Event booked successfully',
      booking
    });
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
}

async function myBookings(req, res, next) {
  try {
    const bookings = await bookingService.myBookings(req.user._id);
    res.json({
      success: true,
      message: 'Bookings fetched successfully',
      count: bookings.length,
      bookings
    });
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
}

async function exportBookings(req, res, next) {
  try {
    const csv = await bookingService.exportBookingsCsv();
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="bookings.csv"');
    res.status(200).send(csv);
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
}

module.exports = { bookEvent, myBookings, exportBookings };
