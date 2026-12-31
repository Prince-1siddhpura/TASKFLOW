import { Router, type Request, type Response } from "express";

const healthRouter = Router();

healthRouter.get("/", (_req: Request, res: Response) => {
  res.json({
    status: "ok",
    service: "taskflow-backend",
    timestamp: new Date().toISOString(),
  });
});

export default healthRouter;
