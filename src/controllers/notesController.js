const { validateNoteInput } = require('../utils/validation');

// In-memory storage for notes
let notes = [];
let nextId = 1;

// Create a new note
const createNote = (req, res) => {
  const { title, content } = req.body;
  
  // Validate input
  const errors = validateNoteInput(title, content);
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join(', ') });
  }
  
  // Create new note with trimmed values
  const newNote = {
    id: nextId++,
    title: title.trim(),
    content: content.trim(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  
  notes.push(newNote);
  
  res.status(201).json(newNote);
};

// Get all notes sorted by most recently updated
const getAllNotes = (req, res) => {
  // Sort by updated_at in descending order (most recent first)
  const sortedNotes = [...notes].sort((a, b) => {
    return new Date(b.updated_at) - new Date(a.updated_at);
  });
  
  res.json(sortedNotes);
};

// Update a note
const updateNote = (req, res) => {
  const noteId = parseInt(req.params.id);
  const { title, content } = req.body;
  
  // Find the note
  const noteIndex = notes.findIndex(note => note.id === noteId);
  
  if (noteIndex === -1) {
    return res.status(404).json({ error: 'Note not found' });
  }
  
  const existingNote = notes[noteIndex];
  let hasChanges = false;
  
  // Prepare updated note object
  const updatedNote = { ...existingNote };
  
  // Check and update title if provided
  if (title !== undefined) {
    // Validate title if it's being updated
    if (typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: 'Title cannot be empty' });
    }
    
    const trimmedTitle = title.trim();
    if (trimmedTitle !== existingNote.title) {
      updatedNote.title = trimmedTitle;
      hasChanges = true;
    }
  }
  
  // Check and update content if provided
  if (content !== undefined) {
    // Validate content if it's being updated
    if (typeof content !== 'string' || content.trim() === '') {
      return res.status(400).json({ error: 'Content cannot be empty' });
    }
    
    const trimmedContent = content.trim();
    if (trimmedContent !== existingNote.content) {
      updatedNote.content = trimmedContent;
      hasChanges = true;
    }
  }
  
  // If nothing changed, return appropriate response
  if (!hasChanges) {
    return res.json({ 
      message: 'No changes detected',
      note: existingNote 
    });
  }
  
  // Update the updated_at timestamp
  updatedNote.updated_at = new Date().toISOString();
  
  // Save the updated note
  notes[noteIndex] = updatedNote;
  
  res.json(updatedNote);
};

// Search notes
const searchNotes = (req, res) => {
  const query = req.query.q;
  
  // Check if query is provided and not empty
  if (!query || query.trim() === '') {
    return res.status(400).json({ error: 'Search query cannot be empty' });
  }
  
  // Normalize search query - trim and convert to lowercase
  const searchTerm = query.trim().toLowerCase();
  
  // Search in both title and content (case-insensitive)
  const results = notes.filter(note => {
    const titleMatch = note.title.toLowerCase().includes(searchTerm);
    const contentMatch = note.content.toLowerCase().includes(searchTerm);
    return titleMatch || contentMatch;
  });
  
  res.json(results);
};

module.exports = {
  createNote,
  getAllNotes,
  updateNote,
  searchNotes
};
