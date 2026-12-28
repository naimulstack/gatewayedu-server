import { Router } from "express";
import { TeachersControllers } from "./teachers.controller";

const router = Router();

router.post("/", TeachersControllers.createData);
router.get("/", TeachersControllers.getAllData);
router.get("/:id", TeachersControllers.getSingleData);

export const TeachersRoutes = router;
