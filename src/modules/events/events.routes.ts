import { Router } from "express";
import { eventsController } from "./events.controller";

const router = Router();

router.post("/", eventsController.createEvents);
router.get("/", eventsController.getAllEvents);
router.get("/:id", eventsController.getSingleEvent);

export const EventsRoutes = router;
