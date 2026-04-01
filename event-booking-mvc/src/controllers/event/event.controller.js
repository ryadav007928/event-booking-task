const eventService = require('../../services/eventService');

async function createEvent(req, res, next) {
  try {
    const event = await eventService.createEvent(req.body, req.user._id);
    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      event
    });
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
}

async function getEvents(req, res, next) {
  try {
    const result = await eventService.getEvents(req.query);
    res.json({
      success: true,
      message: 'Events fetched successfully',
      ...result
    });
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
}

async function updateEvent(req, res, next) {
  try {
    const event = await eventService.updateEvent(req.params.id, req.body);
    res.json({
      success: true,
      message: 'Event updated successfully',
      event
    });
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
}

async function deleteEvent(req, res, next) {
  try {
    await eventService.deleteEvent(req.params.id);
    res.json({
      success: true,
      message: 'Event deleted successfully'
    });
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
}

module.exports = { createEvent, getEvents, updateEvent, deleteEvent };
