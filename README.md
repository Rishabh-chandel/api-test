## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The server will run on `http://localhost:3000` by default.

## API Endpoints

### 1. Create a Note

**POST** `/notes`

Creates a new note with title and content.

**Request Body:**
```json
{
  "title": "Meeting Notes",
  "content": "Discussed hiring plan and deadlines"
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "title": "Meeting Notes",
  "content": "Discussed hiring plan and deadlines",
  "created_at": "2026-02-04T10:30:00.000Z",
  "updated_at": "2026-02-04T10:30:00.000Z"
}
```

**Validation Rules:**
- Both `title` and `content` are required
- Empty strings or whitespace-only strings are rejected
- Extra spaces are automatically trimmed

**Rate Limit:** Maximum 5 note creations per minute per IP address.

### 2. Get All Notes

**GET** `/notes`

Returns all notes sorted by most recently updated first.

**Response (200 OK):**
```json
[
  {
    "id": 2,
    "title": "Updated Note",
    "content": "This was updated recently",
    "created_at": "2026-02-04T10:00:00.000Z",
    "updated_at": "2026-02-04T10:35:00.000Z"
  },
  {
    "id": 1,
    "title": "Meeting Notes",
    "content": "Discussed hiring plan and deadlines",
    "created_at": "2026-02-04T10:30:00.000Z",
    "updated_at": "2026-02-04T10:30:00.000Z"
  }
]
```

### 3. Update a Note

**PUT** `/notes/:id`

Updates an existing note. Supports partial updates.

**Request Body (partial updates allowed):**
```json
{
  "title": "Updated Meeting Notes"
}
```

**Response (200 OK) - If changes were made:**
```json
{
  "id": 1,
  "title": "Updated Meeting Notes",
  "content": "Discussed hiring plan and deadlines",
  "created_at": "2026-02-04T10:30:00.000Z",
  "updated_at": "2026-02-04T10:40:00.000Z"
}
```

**Response (200 OK) - If no changes detected:**
```json
{
  "message": "No changes detected",
  "note": {
    "id": 1,
    "title": "Meeting Notes",
    "content": "Discussed hiring plan and deadlines",
    "created_at": "2026-02-04T10:30:00.000Z",
    "updated_at": "2026-02-04T10:30:00.000Z"
  }
}
```

**Features:**
- Partial updates supported (can update just title, just content, or both)
- Detects if update doesn't change anything
- Only updates `updated_at` if actual changes are made
- Empty strings or whitespace-only strings are rejected

### 4. Search Notes

**GET** `/notes/search?q=meeting`

Searches for notes containing the query string in either title or content.

**Query Parameters:**
- `q` (required): Search query string

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "title": "Meeting Notes",
    "content": "Discussed hiring plan and deadlines",
    "created_at": "2026-02-04T10:30:00.000Z",
    "updated_at": "2026-02-04T10:30:00.000Z"
  }
]
```

**Features:**
- Case-insensitive search
- Searches in both title and content
- Ignores extra spaces in query
- Partial matching (e.g., "meet" matches "meeting")
- Returns error if query is empty

## Testing Examples

### Using cURL

Create a note:
```bash
curl -X POST http://localhost:3000/notes \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Meeting Notes\",\"content\":\"Discussed hiring plan\"}"
```

Get all notes:
```bash
curl http://localhost:3000/notes
```

Update a note:
```bash
curl -X PUT http://localhost:3000/notes/1 \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Updated Meeting Notes\"}"
```

Search notes:
```bash
curl "http://localhost:3000/notes/search?q=meeting"
```

## Error Handling

The API returns appropriate HTTP status codes and error messages:

- `400 Bad Request` - Invalid input or validation errors
- `404 Not Found` - Note doesn't exist
- `429 Too Many Requests` - Rate limit exceeded
- `201 Created` - Note successfully created
- `200 OK` - Successful GET or PUT request

## Technologies Used

- Node.js
- Express.js
- express-rate-limit for rate limiting

## Notes

- Data is stored in-memory (resets on server restart)
- For production use, consider adding a database
- Rate limiting is per IP address
