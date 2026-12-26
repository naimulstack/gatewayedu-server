import { NoticeModel } from "./notice.model";
import type { INotice } from "./notice.interface";

const createNotice = async (payload: INotice) => {
  return await NoticeModel.create(payload);
};

const getAllNotices = async () => {
  return await NoticeModel.find().sort({ isPinned: -1, createdAt: -1 });
};

const getSingleNotice = async (id: string) => {
  return await NoticeModel.findById(id);
};

const updateNotice = async (id: string, payload: Partial<INotice>) => {
  return await NoticeModel.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
};

const deleteNotice = async (id: string) => {
  return await NoticeModel.findByIdAndDelete(id);
};

export const NoticeServices = {
  createNotice,
  getAllNotices,
  getSingleNotice,
  updateNotice,
  deleteNotice,
};
