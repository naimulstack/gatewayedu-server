import { EventModel } from "./events.model";
import { IEvent } from "./events.interface";

const createEvents = async (payload: IEvent) => {
  return await EventModel.create(payload);
};

const getAllEvents = async () => {
  return await EventModel.find().sort({ isPinned: -1, createdAt: -1 });
};

const getSingleEvent = async (id: string) => {
  const result = await EventModel.findById(id);
  return result;
};

export const eventServices = {
  createEvents,
  getAllEvents,
  getSingleEvent,
};
