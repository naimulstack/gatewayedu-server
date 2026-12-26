import { Router } from "express";
import { NoticeControllers } from "./notice.controller";

const router = Router();
router.get("/", NoticeControllers.getAllNotices);
router.get("/:id", NoticeControllers.getSingleNotice);

export const NoticeRoutes = router;