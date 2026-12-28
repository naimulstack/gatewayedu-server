import { Schema, model } from "mongoose";
import { IEvent } from "./events.interface";

const eventSchema = new Schema<IEvent>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    shortDescription: {
      type: String,
    },

    category: {
      type: String,
      enum: [
        "ACADEMIC",
        "CULTURAL",
        "SPORTS",
        "WORKSHOP",
        "SEMINAR",
        "COMPETITION",
        "OTHER",
      ],
      required: true,
    },

    status: {
      type: String,
      enum: ["UPCOMING", "ONGOING", "COMPLETED", "CANCELLED"],
      default: "UPCOMING",
    },

    thumbnail: {
      type: String,
      required: true,
    },

    gallery: {
      type: [String],
      default: [],
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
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
      venue: {
        type: String,
        required: true,
      },
      address: {
        type: String,
        required: true,
      },
      city: {
        type: String,
        required: true,
      },
    },

    organizer: {
      type: String,
      required: true,
    },

    organizerEmail: {
      type: String,
    },

    organizerPhone: {
      type: String,
    },

    isRegistrationRequired: {
      type: Boolean,
      default: false,
    },

    registrationDeadline: {
      type: Date,
    },

    registrationLink: {
      type: String,
    },

    maxParticipants: {
      type: Number,
      min: 1,
    },

    registeredParticipants: {
      type: Number,
      default: 0,
      min: 0,
    },

    requirements: {
      type: [String],
      default: [],
    },

    highlights: {
      type: [String],
      default: [],
    },

    guestSpeakers: [
      {
        name: {
          type: String,
          required: true,
        },
        designation: {
          type: String,
          required: true,
        },
        image: {
          type: String,
        },
      },
    ],

    isFeatured: {
      type: Boolean,
      default: false,
    },

    isPublished: {
      type: Boolean,
      default: false,
    },

    createdBy: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

eventSchema.index({ title: "text", description: "text" });
eventSchema.index({ category: 1, status: 1 });
eventSchema.index({ startDate: 1 });
eventSchema.index({ isPublished: 1, isFeatured: 1 });

export const EventModel = model<IEvent>("Event", eventSchema, "events");
