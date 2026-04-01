const Event = require('../models/Event');

async function createEvent(payload, userId) {
  const event = await Event.create({
    name: payload.name,
    date: payload.date,
    capacity: payload.capacity,
    availableSeats: payload.capacity,
    createdBy: userId
  });

  return event;
}

async function getEvents(query) {
  const { start, end, page = 1, limit = 10 } = query;
  const filter = {};

  if (start || end) {
    filter.date = {};
    if (start) filter.date.$gte = new Date(start);
    if (end) filter.date.$lte = new Date(end);
  }

  const pageNum = Math.max(Number(page) || 1, 1);
  const limitNum = Math.max(Number(limit) || 10, 1);
  const skip = (pageNum - 1) * limitNum;

  const [events, total] = await Promise.all([
    Event.find(filter)
      .populate('createdBy', 'name email role')
      .sort({ date: 1, createdAt: -1 })
      .skip(skip)
      .limit(limitNum),
    Event.countDocuments(filter)
  ]);

  return {
    events,
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum)
    }
  };
}

async function updateEvent(eventId, payload) {
  const event = await Event.findById(eventId);
  if (!event) {
    const error = new Error('Event not found');
    error.statusCode = 404;
    throw error;
  }

  const bookedSeats = event.capacity - event.availableSeats;

  if (payload.name !== undefined) event.name = payload.name;
  if (payload.date !== undefined) event.date = payload.date;
  if (payload.capacity !== undefined) {
    if (payload.capacity < bookedSeats) {
      const error = new Error(`Capacity cannot be less than already booked seats (${bookedSeats})`);
      error.statusCode = 400;
      throw error;
    }
    event.capacity = payload.capacity;
    event.availableSeats = payload.capacity - bookedSeats;
  }

  await event.save();
  return event;
}

async function deleteEvent(eventId) {
  const event = await Event.findById(eventId);
  if (!event) {
    const error = new Error('Event not found');
    error.statusCode = 404;
    throw error;
  }

  await event.deleteOne();
}

module.exports = { createEvent, getEvents, updateEvent, deleteEvent };
