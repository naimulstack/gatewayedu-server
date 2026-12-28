import { ITeacher } from "./teachers.interface";
import { TeacherModel } from "./teachers.model";

// 1. Create a new teacher
const createData = async (payload: ITeacher) => {
  const result = await TeacherModel.create(payload);
  return result;
};

// 2. Get all teachers
const getAllData = async () => {
  const result = await TeacherModel.find();
  return result;
};

// 3. Get a single teacher by ID
const getSingleData = async (id: string) => {
  const result = await TeacherModel.findById(id);

  if (!result) {
    throw new Error("Teacher not found");
  }

  return result;
};

// 4. Update teacher
const updateData = async (id: string, payload: Partial<ITeacher>) => {
  const result = await TeacherModel.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });

  if (!result) {
    throw new Error("Teacher not found");
  }

  return result;
};

// 5. Delete teacher
const deleteData = async (id: string) => {
  const result = await TeacherModel.findByIdAndDelete(id);

  if (!result) {
    throw new Error("Teacher not found");
  }

  return result;
};

export const TeachersServices = {
  createData,
  getAllData,
  getSingleData,
  updateData,
  deleteData,
};
