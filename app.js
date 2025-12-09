const express = require("express");
const notesRoutes = require("./routes/notesRoutes");

const app = express();

// middleware
app.use(express.json());

// routes
app.use("/api/notes", notesRoutes);

// home route
app.get("/api/notes", getAllNotes);

app.get("/api/notes/:id", getSingleNote);

app.post("/api/notes", createNote);

app.put("/api/notes/:id", updateNote);

app.delete("/api/notes/:id", deleteNote);

// server start
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
