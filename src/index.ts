import express from 'express';
import dotenv from 'dotenv';
import { verifyGitHubSignature } from './middleware/verifyWebhook.js';
import { generateUpdatedDocs } from './services/ai.js';
import { createDocPullRequest } from './services/github.js';

dotenv.config();

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'Docu-Flow Engine' });
});

app.post('/webhook', verifyGitHubSignature, async (req, res) => {
  const event = req.headers['x-github-event'];

  if (event === 'pull_request' && req.body.action === 'closed' && req.body.pull_request?.merged) {
    const pr = req.body.pull_request;
    const repo = req.body.repository;

    console.log(`[Docu-Flow] Processing merged PR #${pr.number} for ${repo.full_name}...`);

    // In a full implementation, fetch code diff & current README, pass to generateUpdatedDocs, and post PR
    // await createDocPullRequest(repo.owner.login, repo.name, updatedMarkdown, pr.number);

    return res.status(200).json({ message: 'Docu-Flow trigger processed successfully' });
  }

  res.status(200).json({ message: 'Event ignored' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Docu-Flow engine running on http://localhost:${PORT}`);
});