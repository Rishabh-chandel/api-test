const express = require('express');
const router = express.Router();
const { createNoteLimiter } = require('../middleware/rateLimiter');
const {
  createNote,
  getAllNotes,
  updateNote,
  searchNotes
} = require('../controllers/notesController');

// POST /notes - Create a new note
router.post('/', createNoteLimiter, createNote);

// GET /notes - Get all notes sorted by most recently updated
router.get('/', getAllNotes);

// GET /notes/search - Search notes (must be before /:id route)
router.get('/search', searchNotes);

// PUT /notes/:id - Update a note
router.put('/:id', updateNote);

module.exports = router;
