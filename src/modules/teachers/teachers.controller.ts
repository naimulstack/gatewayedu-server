import type { Request, Response } from "express";
import { TeachersServices } from "./teachers.service";

// 1. Create teacher
const createData = async (req: Request, res: Response) => {
  const result = await TeachersServices.createData(req.body);

  res.status(201).json({
    success: true,
    message: "Teacher created successfully",
    data: result,
  });
};

// 2. Get all teachers
const getAllData = async (req: Request, res: Response) => {
  const result = await TeachersServices.getAllData();

  res.status(200).json({
    success: true,
    message: "Teachers retrieved successfully",
    data: result,
  });
};

// 3. Get single teacher
const getSingleData = async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await TeachersServices.getSingleData(id);

  res.status(200).json({
    success: true,
    message: "Teacher retrieved successfully",
    data: result,
  });
};

// 4. Update teacher
const updateData = async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await TeachersServices.updateData(id, req.body);

  res.status(200).json({
    success: true,
    message: "Teacher updated successfully",
    data: result,
  });
};

// 5. Delete teacher
const deleteData = async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await TeachersServices.deleteData(id);

  res.status(200).json({
    success: true,
    message: "Teacher deleted successfully",
    data: result,
  });
};

export const TeachersControllers = {
  createData,
  getAllData,
  getSingleData,
  updateData,
  deleteData,
};
