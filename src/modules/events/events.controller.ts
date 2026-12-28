import { Request, Response } from "express";
import { eventServices } from "./events.service";

const createEvents = async (req: Request, res: Response) => {
  const result = await eventServices.createEvents(req.body);
  res.status(200).json({
    success: true,
    message: "Events created successfully",
    data: result,
  });
};

const getAllEvents = async (req: Request, res: Response) => {
  const result = await eventServices.getAllEvents();

  res.status(200).json({
    success: true,
    message: "Events retrieved successfully",
    data: result,
  });
};

const getSingleEvent = async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await eventServices.getSingleEvent(id);

  res.status(200).json({
    success: true,
    message: "Events retrieved successfully",
    data: result,
  });
};

export const eventsController = {
  createEvents,
  getAllEvents,
  getSingleEvent,
};
