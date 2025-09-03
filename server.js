const express = require('express');
const path = require('path');
const { SummarizerManager } = require('node-summarizer');

// Initialize Express app
const app = express();
const PORT = 3000;

// Middleware to parse URL encoded form data
app.use(express.urlencoded({ extended: true }));

// Serve static files like CSS from 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// HTML template function for consistent styling
const htmlTemplate = (content) => `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>AI Note Summarizer</title>
    <link rel="stylesheet" href="/styles.css" />
  </head>
  <body>
  <div class="container">
    ${content}
  </div>
</body>

  </html>
`;

// Route for homepage with form
app.get('/', (req, res) => {
  res.send(htmlTemplate(`
    <h1>AI Note Summarizer</h1>
    <form action="/summarize" method="post">
      <textarea name="note" placeholder="Enter your note here" rows="10" cols="50"></textarea><br/>
      <button type="submit">Summarize</button>
    </form>
  `));
});

// Form submission route to generate summary
app.post('/summarize', (req, res) => {
  const noteText = req.body.note;

  if (!noteText) {
    return res.send(htmlTemplate('<p>Please enter text to summarize.</p><a href="/">Back</a>'));
  }

  const summarizer = new SummarizerManager(noteText, 3);
  const summary = summarizer.getSummaryByFrequency().summary;

  res.send(htmlTemplate(`
    <h1>Summary Result</h1>
    <h3>Original Note</h3>
    <p>${noteText}</p>
    <h3>Summary</h3>
    <p>${summary}</p>
    <a href="/">Back</a>
  `));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
