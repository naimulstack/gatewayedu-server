import { Schema, model, models, Types } from "mongoose";
import { INotice, NoticeRole } from "./notice.interface";

const noticeRoles: NoticeRole[] = ["admin", "instructor", "student", "parent"];

const noticeSchema = new Schema<INotice>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    body: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000,
    },
    targetRoles: {
      type: [String],
      enum: noticeRoles,
      required: true,
      validate: {
        validator: (v: string[]) => Array.isArray(v) && v.length > 0,
        message: "At least one target role is required.",
      },
    },
    cohortId: {
      type: Types.ObjectId,
      ref: "Cohort",
      default: null,
      index: true,
    },
    authorId: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    isPinned: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
      index: true,
    },
    expiresAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

noticeSchema.index({ status: 1, isPinned: -1, createdAt: -1 });
noticeSchema.index({ cohortId: 1, targetRoles: 1, status: 1 });

export const NoticeModel =
  models.Notice || model<INotice>("Notice", noticeSchema);
