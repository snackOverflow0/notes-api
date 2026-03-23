// src/routes/notes.routes.js
import { Router } from "express";
import {
  getNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote
} from "../controllers/notes.controller.js";

const router = Router();

// GET all notes
router.get("/", getNotes);

// GET single note by ID
router.get("/:id", getNoteById);

// CREATE note
router.post("/", createNote);

// UPDATE note
router.put("/:id", updateNote);

// DELETE note
router.delete("/:id", deleteNote);

export default router;