import express from "express";
import {
  getUser,
  saveUser,
  getUserById,
  updateUser,
  deleteUser
} from "../controllers/userController.js";

const router = express.Router();

// GET semua user
router.get("/", getUser);

// GET user by ID
router.get("/:id", getUserById);

// CREATE user
router.post("/", saveUser);

// UPDATE user
router.put("/:id", updateUser);

// DELETE user
router.delete("/:id", deleteUser);

export default router;
