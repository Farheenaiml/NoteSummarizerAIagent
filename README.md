# AI Note Summarizer

A simple Node.js web app that summarizes input notes using the `node-summarizer` package. It provides a user-friendly UI where users enter text and get a concise summary.

---

## Features

- Clean web UI with brown and beige theme
- Text summarization based on extractive methods
- Fast local processing using `node-summarizer`
- Responsive design and smooth animations

---

## Prerequisites

- Node.js 16 or above installed on your system
- npm (Node Package Manager, comes with Node.js)

---

## Setup Instructions

### 1. Clone or Create Project Folder

If cloning from a repository:

git clone <repo-url>
cd notesummarizer

text

Or create a new folder and navigate into it.

### 2. Initialize Node.js Project

Open a terminal in your project folder and run:

npm init -y

text

This creates a default `package.json`.

### 3. Install Dependencies

Install the required packages:

npm install express node-summarizer

text

### 4. Project Structure

Your folder should look like this:

notesummarizer/
├── public/
│ └── styles.css # CSS file with styling and animations
├── server.js # Express server and app logic
├── package.json

text

### 5. Add CSS Styling

Create `public/styles.css` with the UI styles including colors, fonts, and animations.

### 6. Create Express Server

Create `server.js`:

- Serves the HTML form and summary results
- Uses `node-summarizer` to process texts
- Serves static CSS files

Refer to the full code provided in the project.

### 7. Run the Application

Start the server:

node server.js

text

### 8. Open in Browser

Go to [http://localhost:3000](http://localhost:3000) to use the note summarizer.

---

## Usage

- Enter or paste your note text in the textarea.
- Click "**Summarize**".
- See the summary displayed on screen.
- Use the back link to summarize a new note.

---

## Troubleshooting

- Make sure Node.js version is compatible.
- Check terminal for errors.
- Verify the folder structure is correct.
- Ensure CSS files are served from `public` folder and referenced properly.

---

## Future Improvements

- Add API support for advanced AI models.
- Store past summaries in a database.
- User authentication and session management.
- Responsive mobile-friendly optimizations.

---

## License

MIT License

---

## Acknowledgments

- [node-summarizer npm package](https://www.npmjs.com/package/node-summarizer)
- Express.js framework
- Google Fonts (Roboto)