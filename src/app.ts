import express from "express";
import cors from "cors";

import router from "./routes/index";
import globalErrorHandler from "./middlewares/globalErrorHandler";
import { NoticeRoutes } from "./modules/notices/notice.routes";
import { CoursesRoutes } from "./modules/courses/courses.route";
import { TeachersRoutes } from "./modules/teachers/teachers.route";
import { EventsRoutes } from "./modules/events/events.routes";

const app = express();

// CORS middleware
app.use(cors());

// JSON body parser
app.use(express.json());

// URL encoded body parser
app.use(express.urlencoded({ extended: true }));

// Root API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is running",
  });
});

// Central API routes
app.use("/api/v1", router);
app.use("/api/v1/notices", NoticeRoutes);
app.use("/api/v1/courses", CoursesRoutes);
app.use("/api/v1/teachers", TeachersRoutes);
app.use("/api/v1/events", EventsRoutes);

// Global error handler
app.use(globalErrorHandler);

export default app;
