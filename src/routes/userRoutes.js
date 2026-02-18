import express from "express";

import {
  createUser,
  deleteUser,
  getUser,
  getUsers,
  updateUser,
} from "../controllers/userController.js";
import { validate } from "../middleware/validate.middeware.js";
import { createUserSchema } from "../modules/user/user.validation.js";

const router = express.Router();

router.get("/", getUsers);
router.get("/:id", getUser);
router.post("/", validate(createUserSchema), createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;
