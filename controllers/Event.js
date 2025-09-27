const EventModel = require("../models/EventSchema");

module.exports = {
  // Create new Event
  createEvent: (req, res) => {
    EventModel.create(req.body)
      .then(() => {
        res.json({ status: "Event Added In MongoDB" });
      })
      .catch((err) => {
        res.json({ status: `Something went Wrong !!! ${err}` });
      });
  },

  // Get all Events
  getEvents: (req, res) => {
    EventModel.find()
      .then((results) => {
        res.json(results);
      })
      .catch((err) => {
        res.json({ status: `Something went Wrong !!! ${err}` });
      });
  },

  // Filter Events by Category
  getEventsByCategory: (req, res) => {
    const category = req.params.category; // category from URL params
    EventModel.find({ eventCategory: category })
      .then((results) => {
        if (results.length === 0) {
          res.json({ status: "No Events Found for this Category" });
        } else {
          res.json(results);
        }
      })
      .catch((err) => {
        res.json({ status: `Something went Wrong !!! ${err}` });
      });
  },

  // Filter Events by User ID
  getEventsByUserID: (req, res) => {
    const userID = req.params.user_id; // user id from URL params
    EventModel.find({ "user_info.user_id": userID })
      .then((results) => {
        if (results.length === 0) {
          res.json({ status: "No Events Found for this User" });
        } else {
          res.json(results);
        }
      })
      .catch((err) => {
        res.json({ status: `Something went Wrong !!! ${err}` });
      });
  },

  // Get Event by ID
  getEventByID: (req, res) => {
    EventModel.findById(req.params.id)
      .then((result) => {
        res.json(result);
      })
      .catch((err) => {
        res.json({ status: `Something went Wrong !!! ${err}` });
      });
  },

  // Update Event
  updateEvent: (req, res) => {
    EventModel.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .then((updatedEvent) => {
        res.json({ status: "Event Updated In MongoDB", updatedEvent });
      })
      .catch((err) => {
        res.json({ status: `Something went Wrong !!! ${err}` });
      });
  },

  // Delete Event
  deleteEvent: (req, res) => {
    EventModel.findByIdAndDelete(req.params.id)
      .then(() => {
        res.json({ status: "Event Deleted From MongoDB" });
      })
      .catch((err) => {
        res.json({ status: `Something went Wrong !!! ${err}` });
      });
  },
};
