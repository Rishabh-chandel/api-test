// Helper function to validate and sanitize input
function validateNoteInput(title, content) {
  const errors = [];
  
  // Check if title exists and is not just whitespace
  if (!title || typeof title !== 'string' || title.trim() === '') {
    errors.push('Title is required and cannot be empty');
  }
  
  // Check if content exists and is not just whitespace
  if (!content || typeof content !== 'string' || content.trim() === '') {
    errors.push('Content is required and cannot be empty');
  }
  
  return errors;
}

module.exports = {
  validateNoteInput
};
