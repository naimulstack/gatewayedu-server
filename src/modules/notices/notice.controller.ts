import { Request, Response } from "express";
import { NoticeServices } from "./notice.service";

const getAllNotices = async (req: Request, res: Response) => {
  try {
    const result = await NoticeServices.getAllNotices();
    res.status(200).json({
      success: true,
      message: "Notices retrieved successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

const getSingleNotice = async (req: Request, res: Response) => {
  try {
    const id = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const result = await NoticeServices.getSingleNotice(id);

    if (!result) {
      res.status(404).json({
        success: false,
        message: "Notice not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Notice retrieved successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

export const NoticeControllers = {
  getAllNotices,
  getSingleNotice,
};
