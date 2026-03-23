// src/utils/validateNote.js
export default function validateNote(title) {
  if (!title) return false;
  if (typeof title !== "string") return false;
  if (title.trim().length === 0) return false;
  return true;
}