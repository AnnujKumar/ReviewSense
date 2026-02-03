
require('dotenv').config(); 
const express = require("express");
const {postPRComment,getPullRequestDiff} = require("./services/gitHubServices.js")
const { App } = require('@octokit/app');

const app = express();
const PORT = 3000;


const githubApp = new App({
  appId: process.env.APP_ID,
  privateKey: require('fs').readFileSync(process.env.PRIVATE_KEY_PATH, 'utf8'),
  webhooks: {
    secret: process.env.WEBHOOK_SECRET,
  },
});

app.use(express.json());

app.post('/api/webhook', async (req, res) => {
    const event = req.headers['x-github-event'];
    const payload = req.body;

    console.log(`🔔 Event Received: ${event}`);

    if (event === 'pull_request' && payload.action === 'opened') {
        const installationId = payload.installation.id;
       const octokit = await githubApp.getInstallationOctokit(installationId);
       await getPullRequestDiff(octokit,payload);
        await postPRComment(octokit,payload,"MSG IS BEST");
    }

    res.status(200).send('Webhook received');
});

app.listen(PORT, () => {
    console.log("MSG is the best ");
});