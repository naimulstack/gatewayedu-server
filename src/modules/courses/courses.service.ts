import { Module } from "./courses.model";
import type { IModule } from "./courses.interface";

const createData = async (payload: IModule) => {
  return await Module.create(payload);
};

const getAllData = async () => {
  return await Module.find();
};

const getSingleData = async (id: string) => {
  return await Module.findById(id);
};

const updateData = async (id: string, payload: Partial<IModule>) => {
  return await Module.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
};

const deleteData = async (id: string) => {
  return await Module.findByIdAndDelete(id);
};

export const CoursesServices = {
  createData,
  getAllData,
  getSingleData,
  updateData,
  deleteData,
};
