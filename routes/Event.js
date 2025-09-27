const express = require("express");
const EventRouter = express.Router();
const EventController = require("../controllers/Event");

EventRouter.post("/create", EventController.createEvent);
EventRouter.get("/category/all", EventController.getEvents);
EventRouter.get("/category/:category", EventController.getEventsByCategory);
EventRouter.get("/userID/:user_id", EventController.getEventsByUserID);
EventRouter.get("/:id", EventController.getEventByID);
EventRouter.put("/:id", EventController.updateEvent);
EventRouter.delete("/:id", EventController.deleteEvent);

module.exports = EventRouter;
