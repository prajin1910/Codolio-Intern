import cors from 'cors';
import express from 'express';
import { initialData } from './src/data/initialData.js';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage (replace with database in production)
let sheetData = { ...initialData };

// API Routes

// Root route - API info
app.get('/', (req, res) => {
  res.json({
    message: '✅ Question Management API Server is running!',
    frontend: 'Open http://localhost:5173 to view the React app',
    documentation: 'API endpoints available at /api/*',
    endpoints: {
      sheet: {
        'GET /api/sheet': 'Get all sheet data',
        'GET /api/sheet/:slug': 'Get sheet by slug',
        'PUT /api/sheet': 'Update entire sheet'
      },
      topics: {
        'POST /api/topics': 'Create new topic',
        'PUT /api/topics/:topicId': 'Update topic',
        'DELETE /api/topics/:topicId': 'Delete topic'
      },
      subtopics: {
        'POST /api/topics/:topicId/subtopics': 'Create subtopic',
        'PUT /api/topics/:topicId/subtopics/:subtopicId': 'Update subtopic',
        'DELETE /api/topics/:topicId/subtopics/:subtopicId': 'Delete subtopic'
      },
      questions: {
        'POST /api/topics/:topicId/subtopics/:subtopicId/questions': 'Create question',
        'PUT /api/topics/:topicId/subtopics/:subtopicId/questions/:questionId': 'Update question',
        'DELETE /api/topics/:topicId/subtopics/:subtopicId/questions/:questionId': 'Delete question'
      }
    }
  });
});

// GET - Fetch sheet data
app.get('/api/sheet', (req, res) => {
  res.json(sheetData);
});

// GET - Fetch sheet by slug (mirroring Codolio's API structure)
app.get('/api/sheet/:slug', (req, res) => {
  res.json(sheetData);
});

// POST - Create new topic
app.post('/api/topics', (req, res) => {
  const { name } = req.body;
  const newTopic = {
    id: `topic-${Date.now()}`,
    name,
    order: sheetData.topics.length,
    subtopics: []
  };
  sheetData.topics.push(newTopic);
  res.status(201).json(newTopic);
});

// PUT - Update topic
app.put('/api/topics/:topicId', (req, res) => {
  const { topicId } = req.params;
  const { name } = req.body;
  
  const topicIndex = sheetData.topics.findIndex(t => t.id === topicId);
  if (topicIndex === -1) {
    return res.status(404).json({ error: 'Topic not found' });
  }
  
  sheetData.topics[topicIndex].name = name;
  res.json(sheetData.topics[topicIndex]);
});

// DELETE - Delete topic
app.delete('/api/topics/:topicId', (req, res) => {
  const { topicId } = req.params;
  sheetData.topics = sheetData.topics.filter(t => t.id !== topicId);
  res.status(204).send();
});

// POST - Create new subtopic
app.post('/api/topics/:topicId/subtopics', (req, res) => {
  const { topicId } = req.params;
  const { name } = req.body;
  
  const topic = sheetData.topics.find(t => t.id === topicId);
  if (!topic) {
    return res.status(404).json({ error: 'Topic not found' });
  }
  
  const newSubtopic = {
    id: `subtopic-${Date.now()}`,
    name,
    order: topic.subtopics.length,
    topicId,
    questions: []
  };
  
  topic.subtopics.push(newSubtopic);
  res.status(201).json(newSubtopic);
});

// PUT - Update subtopic
app.put('/api/topics/:topicId/subtopics/:subtopicId', (req, res) => {
  const { topicId, subtopicId } = req.params;
  const { name } = req.body;
  
  const topic = sheetData.topics.find(t => t.id === topicId);
  if (!topic) {
    return res.status(404).json({ error: 'Topic not found' });
  }
  
  const subtopicIndex = topic.subtopics.findIndex(st => st.id === subtopicId);
  if (subtopicIndex === -1) {
    return res.status(404).json({ error: 'Subtopic not found' });
  }
  
  topic.subtopics[subtopicIndex].name = name;
  res.json(topic.subtopics[subtopicIndex]);
});

// DELETE - Delete subtopic
app.delete('/api/topics/:topicId/subtopics/:subtopicId', (req, res) => {
  const { topicId, subtopicId } = req.params;
  
  const topic = sheetData.topics.find(t => t.id === topicId);
  if (!topic) {
    return res.status(404).json({ error: 'Topic not found' });
  }
  
  topic.subtopics = topic.subtopics.filter(st => st.id !== subtopicId);
  res.status(204).send();
});

// POST - Create new question
app.post('/api/topics/:topicId/subtopics/:subtopicId/questions', (req, res) => {
  const { topicId, subtopicId } = req.params;
  const questionData = req.body;
  
  const topic = sheetData.topics.find(t => t.id === topicId);
  if (!topic) {
    return res.status(404).json({ error: 'Topic not found' });
  }
  
  const subtopic = topic.subtopics.find(st => st.id === subtopicId);
  if (!subtopic) {
    return res.status(404).json({ error: 'Subtopic not found' });
  }
  
  const newQuestion = {
    id: `q-${Date.now()}`,
    ...questionData,
    order: subtopic.questions.length,
    subtopicId,
    completed: false
  };
  
  subtopic.questions.push(newQuestion);
  res.status(201).json(newQuestion);
});

// PUT - Update question
app.put('/api/topics/:topicId/subtopics/:subtopicId/questions/:questionId', (req, res) => {
  const { topicId, subtopicId, questionId } = req.params;
  const questionData = req.body;
  
  const topic = sheetData.topics.find(t => t.id === topicId);
  if (!topic) {
    return res.status(404).json({ error: 'Topic not found' });
  }
  
  const subtopic = topic.subtopics.find(st => st.id === subtopicId);
  if (!subtopic) {
    return res.status(404).json({ error: 'Subtopic not found' });
  }
  
  const questionIndex = subtopic.questions.findIndex(q => q.id === questionId);
  if (questionIndex === -1) {
    return res.status(404).json({ error: 'Question not found' });
  }
  
  subtopic.questions[questionIndex] = {
    ...subtopic.questions[questionIndex],
    ...questionData
  };
  
  res.json(subtopic.questions[questionIndex]);
});

// DELETE - Delete question
app.delete('/api/topics/:topicId/subtopics/:subtopicId/questions/:questionId', (req, res) => {
  const { topicId, subtopicId, questionId } = req.params;
  
  const topic = sheetData.topics.find(t => t.id === topicId);
  if (!topic) {
    return res.status(404).json({ error: 'Topic not found' });
  }
  
  const subtopic = topic.subtopics.find(st => st.id === subtopicId);
  if (!subtopic) {
    return res.status(404).json({ error: 'Subtopic not found' });
  }
  
  subtopic.questions = subtopic.questions.filter(q => q.id !== questionId);
  res.status(204).send();
});

// PUT - Update entire sheet (for reordering)
app.put('/api/sheet', (req, res) => {
  sheetData = req.body;
  res.json(sheetData);
});

// Start server
app.listen(PORT, () => {
  console.log(`API Server running on http://localhost:${PORT}`);
  console.log(`Available endpoints:`);
  console.log(`  GET    /api/sheet`);
  console.log(`  GET    /api/sheet/:slug`);
  console.log(`  POST   /api/topics`);
  console.log(`  PUT    /api/topics/:topicId`);
  console.log(`  DELETE /api/topics/:topicId`);
  console.log(`  POST   /api/topics/:topicId/subtopics`);
  console.log(`  PUT    /api/topics/:topicId/subtopics/:subtopicId`);
  console.log(`  DELETE /api/topics/:topicId/subtopics/:subtopicId`);
  console.log(`  POST   /api/topics/:topicId/subtopics/:subtopicId/questions`);
  console.log(`  PUT    /api/topics/:topicId/subtopics/:subtopicId/questions/:questionId`);
  console.log(`  DELETE /api/topics/:topicId/subtopics/:subtopicId/questions/:questionId`);
  console.log(`  PUT    /api/sheet`);
});
