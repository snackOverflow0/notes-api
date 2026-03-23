// src/controllers/notes.controller.js
import {
  findAll,
  findById,
  create,
  update,
  remove
} from "../services/notes.service.js";

import validateNote from "../utils/validateNote.js";

// GET /notes
export function getNotes(req, res) {
  const { search, sort } = req.query;

  const notes = findAll({ search, sort });
  res.json(notes);
}

// GET /notes/:id
export function getNoteById(req, res) {
  const { id } = req.params;
  const note = findById(Number(id));

  if (!note) return res.status(404).json({ error: "Note not found" });

  res.json(note);
}

// POST /notes
export function createNote(req, res) {
  const { title, content } = req.body;

  if (!validateNote(title)) {
    return res.status(400).json({ error: "Title is required" });
  }

  const newNote = create(title, content);
  res.status(201).json(newNote);
}

// PUT /notes/:id
export function updateNote(req, res) {
  const { id } = req.params;
  const { title, content } = req.body;

  const updated = update(Number(id), { title, content });

  if (!updated) return res.status(404).json({ error: "Note not found" });

  res.json(updated);
}

// DELETE /notes/:id
export function deleteNote(req, res) {
  const { id } = req.params;

  const deleted = remove(Number(id));
  if (!deleted) return res.status(404).json({ error: "Note not found" });

  res.json({ message: "Note deleted" });
}