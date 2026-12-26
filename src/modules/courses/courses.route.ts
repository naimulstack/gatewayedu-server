import { Router } from "express";
import { CoursesControllers } from "./courses.controller";

const router = Router();

router.post("/", CoursesControllers.createData);
router.get("/", CoursesControllers.getAllData);
router.get("/:id", CoursesControllers.getSingleData);

export const CoursesRoutes = router;
