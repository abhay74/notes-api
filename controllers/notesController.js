let notes = require("../data/notes");

// ✅ GET ALL NOTES
const getAllNotes = (req, res) => {
  res.status(200).json({ success: true, data: notes });
};

// ✅ GET SINGLE NOTE
const getSingleNote = (req, res) => {
  const id = Number(req.params.id);

  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({
      success: false,
      message: "Note not found",
    });
  }

  res.status(200).json({ success: true, data: note });
};

// ✅ CREATE NOTE
const createNote = (req, res) => {
  const { title, description } = req.body;

  if (!title || !description) {
    return res.status(400).json({
      success: false,
      message: "Title and description are required",
    });
  }

  const newNote = {
    id: notes.length + 1,
    title,
    description,
    createdAt: new Date(),
  };

  notes.push(newNote);

  res.status(201).json({
    success: true,
    data: newNote,
  });
};

// ✅ UPDATE NOTE
const updateNote = (req, res) => {
  const id = Number(req.params.id);
  const { title, description } = req.body;

  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({
      success: false,
      message: "Note not found",
    });
  }

  note.title = title || note.title;
  note.description = description || note.description;

  res.status(200).json({
    success: true,
    data: note,
  });
};

// ✅ DELETE NOTE
const deleteNote = (req, res) => {
  const id = Number(req.params.id);

  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({
      success: false,
      message: "Note not found",
    });
  }

  notes = notes.filter((n) => n.id !== id);

  res.status(200).json({
    success: true,
    message: "Note deleted successfully",
  });
};

module.exports = {
  getAllNotes,
  getSingleNote,
  createNote,
  updateNote,
  deleteNote,
};
