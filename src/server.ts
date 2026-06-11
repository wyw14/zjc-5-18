import express from 'express';
import path from 'path';
import { generateQuestions, generateOneQuestion } from './questions';

const app = express();
const PORT = 5504;

app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/api/questions', (req, res) => {
  const level = parseInt(req.query.level as string) || 3;
  const questions = generateQuestions(50, level);
  res.json({ questions });
});

app.get('/api/question', (req, res) => {
  const id = parseInt(req.query.id as string) || 1;
  const level = parseInt(req.query.level as string) || 3;
  const question = generateOneQuestion(id, level);
  res.json({ question });
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Game server running at http://localhost:${PORT}`);
});
