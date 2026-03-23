// src/services/notes.service.js

let notes = [];
let currentId = 1;

// GET all notes (with optional search & sort)
export function findAll({ search, sort } = {}) {
  let result = [...notes];

  // Filtering
  if (search) {
    const term = search.toLowerCase();
    result = result.filter(
      note =>
        note.title.toLowerCase().includes(term) ||
        (note.content && note.content.toLowerCase().includes(term))
    );
  }

  // Sorting by title
  if (sort === "asc") {
    result.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sort === "desc") {
    result.sort((a, b) => b.title.localeCompare(a.title));
  }

  return result;
}

// GET note by ID
export function findById(id) {
  return notes.find(note => note.id === id);
}

// CREATE note
export function create(title, content) {
  const newNote = {
    id: currentId++,
    title,
    content: content || "",
    createdAt: new Date()
  };

  notes.push(newNote);
  return newNote;
}

// UPDATE note
export function update(id, data) {
  const note = findById(id);
  if (!note) return null;

  note.title = data.title ?? note.title;
  note.content = data.content ?? note.content;

  return note;
}

// DELETE note
export function remove(id) {
  const index = notes.findIndex(n => n.id === id);
  if (index === -1) return false;

  notes.splice(index, 1);
  return true;
}