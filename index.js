const fs = require('fs');
const { SummarizerManager } = require('node-summarizer');

// Read input note from file
const noteText = fs.readFileSync('./notes/sample_note.txt', 'utf-8');

// Initialize summarizer with note text and desired summary length (e.g. 3 sentences)
const summarizer = new SummarizerManager(noteText, 3);

// Get summary by TextRank (async method)
summarizer.getSummaryByRank().then(summaryObject => {
  console.log('Original Note:\n', noteText);
  console.log('\nSummary:\n', summaryObject.summary);
}).catch(err => {
  console.error('Error generating summary:', err);
});
