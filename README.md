# Zentro Retail — Customer Survey

> A refined, luxury-grade customer feedback interface built with vanilla HTML/CSS and Express.js.

---

## Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JS |
| Backend | Node.js, Express.js |
| Storage | In-memory (runtime) |
| Fonts | Cormorant Garamond, Jost |

---

## Getting Started

```bash
# Clone the repository
git clone https://github.com/your-username/your-repository-name.git

# Navigate to the project directory
cd your-repository-name

# Install dependencies
npm install

# Start the server
node retail.js
```

Open `http://localhost:3000` in your browser.

---

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Serves the survey page |
| `POST` | `/submit` | Submits a survey entry |
| `GET` | `/responses` | Returns all collected responses |

**POST `/submit` — Request Body**

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "rating": "5",
  "category": "Product Quality",
  "feedback": "Exceptional experience."
}
```

---

## Possible Enhancements

- **Persistent Storage** — Integrate MongoDB or PostgreSQL to retain responses across restarts
- **Authentication** — Protect the `/responses` endpoint with JWT or session-based auth
- **Email Notifications** — Trigger automated emails on submission via Nodemailer or SendGrid
- **Analytics Dashboard** — Visualise ratings and categories with Chart.js or Recharts
- **Export to CSV** — Allow admins to download all responses as a spreadsheet

---

## Notes

- Responses are stored **in-memory** and reset on server restart. Swap with a database (MongoDB, PostgreSQL) for persistence.
- No authentication on `/responses` — secure it before any production deployment.

---

## License

MIT
