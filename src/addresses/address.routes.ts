import { Router } from "express";
import { create, list, getByCode } from "./address.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

router.post("/", authMiddleware, create);
router.get("/", authMiddleware, list);
router.get("/:code", getByCode);

export default router;
