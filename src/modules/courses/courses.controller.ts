import type { Request, Response } from "express";
import { CoursesServices } from "./courses.service";

const createData = async (req: Request, res: Response) => {
  const result = await CoursesServices.createData(req.body);

  res.status(201).json({
    success: true,
    message: "Created successfully",
    data: result,
  });
};

const getAllData = async (_req: Request, res: Response) => {
  const result = await CoursesServices.getAllData();

  res.status(200).json({
    success: true,
    message: "Fetched successfully",
    data: result,
  });
};

const getSingleData = async (req: Request, res: Response) => {
  const result = await CoursesServices.getSingleData(req.params.id);

  res.status(200).json({
    success: true,
    message: "Fetched successfully",
    data: result,
  });
};

export const CoursesControllers = {
  createData,
  getAllData,
  getSingleData,
};
