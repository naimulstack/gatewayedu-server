import { Schema, model } from "mongoose";
import type { IModule } from "./courses.interface";

const moduleSchema = new Schema<IModule>(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

export const Module = model<IModule>("Module", moduleSchema, "courses");

