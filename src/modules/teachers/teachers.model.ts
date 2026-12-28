import { Schema, model, models } from "mongoose";
import type {
  ITeacher,
  ITeacherAddress,
  ITeacherEducation,
  ITeacherSocialLinks,
} from "./teachers.interface";

const addressSchema = new Schema<ITeacherAddress>(
  {
    city: { type: String, required: true, trim: true },
    country: { type: String, required: true, trim: true },
  },
  { _id: false },
);

const educationSchema = new Schema<ITeacherEducation>(
  {
    degree: { type: String, required: true, trim: true },
    institution: { type: String, required: true, trim: true },
    year: { type: Number, required: true },
  },
  { _id: false },
);

const socialLinksSchema = new Schema<ITeacherSocialLinks>(
  {
    linkedin: { type: String, trim: true },
    facebook: { type: String, trim: true },
    github: { type: String, trim: true },
    instagram: { type: String, trim: true },
  },
  { _id: false },
);

const teacherSchema = new Schema<ITeacher>(
  {
    employeeId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    name: {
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
      index: true,
    },
    image: {
      type: String,
      required: true,
      trim: true,
    },
    designation: {
      type: String,
      required: true,
      trim: true,
    },
    department: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    qualification: {
      type: String,
      required: true,
      trim: true,
    },
    expertise: {
      type: [String],
      default: [],
    },
    subjects: {
      type: [String],
      default: [],
    },
    experience: {
      type: Number,
      required: true,
      min: 0,
    },
    joiningDate: {
      type: Date,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    gender: {
      type: String,
      enum: ["MALE", "FEMALE", "OTHER"],
      required: true,
    },
    dateOfBirth: {
      type: Date,
      required: true,
    },
    address: {
      type: addressSchema,
      required: true,
    },
    bio: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },
    education: {
      type: [educationSchema],
      default: [],
    },
    teachingPhilosophy: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },
    socialLinks: {
      type: socialLinksSchema,
      default: {},
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalStudents: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalCourses: {
      type: Number,
      default: 0,
      min: 0,
    },
    availability: {
      type: String,
      enum: ["AVAILABLE", "ON_LEAVE", "UNAVAILABLE"],
      default: "AVAILABLE",
      index: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

teacherSchema.index({ department: 1, isActive: 1, isFeatured: -1 });

export const TeacherModel =
  models.Teacher || model<ITeacher>("Teacher", teacherSchema);
