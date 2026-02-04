const rateLimit = require('express-rate-limit');

// Rate limiter for note creation - max 5 requests per minute
const createNoteLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5, // limit each IP to 5 requests per windowMs
  message: {
    error: 'Too many notes created from this IP, please try again after a minute'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = {
  createNoteLimiter
};
