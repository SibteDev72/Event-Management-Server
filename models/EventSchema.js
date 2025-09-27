const mongoose = require("mongoose");
const { Schema } = mongoose;

const EventSchema = new Schema(
  {
    user_info: {
      user_id: {
        type: String,
        required: true,
        trim: true,
      },
      user_name: {
        type: String,
        required: true,
        trim: true,
      },
      user_email: {
        type: String,
        required: true,
        trim: true,
      },
    },
    eventTitle: {
      type: String,
      required: true,
      trim: true,
    },
    eventCategory: {
      type: String,
      required: true,
      trim: true,
    },
    eventImageUrl: {
      type: String,
      default: "",
    },
    eventType: {
      type: String,
      required: true,
      trim: true,
    },
    startDate: {
      type: String,
      required: true,
    },
    startTime: {
      type: String,
      required: true,
    },
    endTime: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: "",
    },
    ticketType: {
      type: String,
      required: true,
      trim: true,
    },
    ticketName: {
      type: String,
      default: "",
    },
    ticketPrice: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const EventModel = mongoose.model("Event", EventSchema);

module.exports = EventModel;
