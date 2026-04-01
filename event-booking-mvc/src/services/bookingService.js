const { stringify } = require('csv-stringify/sync');
const Booking = require('../models/Booking');
const Event = require('../models/Event');

async function bookEvent({ eventId, seats = 1 }, userId) {
  const event = await Event.findById(eventId);
  if (!event) {
    const error = new Error('Event not found');
    error.statusCode = 404;
    throw error;
  }

  const existingBooking = await Booking.findOne({ user: userId, event: eventId });
  if (existingBooking) {
    const error = new Error('You have already booked this event');
    error.statusCode = 409;
    throw error;
  }

  if (event.availableSeats < seats) {
    const error = new Error('Not enough seats available');
    error.statusCode = 400;
    throw error;
  }

  event.availableSeats -= seats;
  await event.save();

  const booking = await Booking.create({
    user: userId,
    event: eventId,
    seats
  });

  return Booking.findById(booking._id).populate('user', 'name email').populate('event', 'name date capacity availableSeats');
}

async function myBookings(userId) {
  return Booking.find({ user: userId })
    .populate('event', 'name date capacity availableSeats')
    .sort({ createdAt: -1 });
}

async function exportBookingsCsv() {
  const bookings = await Booking.find({})
    .populate('user', 'name email')
    .populate('event', 'name date capacity availableSeats')
    .sort({ createdAt: -1 })
    .lean();

  const rows = bookings.map((booking) => ({
    bookingId: booking._id.toString(),
    userName: booking.user?.name || '',
    userEmail: booking.user?.email || '',
    eventName: booking.event?.name || '',
    eventDate: booking.event?.date ? new Date(booking.event.date).toISOString() : '',
    seats: booking.seats,
    availableSeats: booking.event?.availableSeats ?? '',
    bookedAt: booking.createdAt ? new Date(booking.createdAt).toISOString() : ''
  }));

  return stringify(rows, {
    header: true,
    columns: [
      'bookingId',
      'userName',
      'userEmail',
      'eventName',
      'eventDate',
      'seats',
      'availableSeats',
      'bookedAt'
    ]
  });
}

module.exports = { bookEvent, myBookings, exportBookingsCsv };
