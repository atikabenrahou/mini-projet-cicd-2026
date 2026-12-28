const express = require('express');

const app = express();

const version = 'V2';
const commit = process.env.APP_VERSION || 'local';

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="fr">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>CI/CD Demo - Atika</title>
            <style>
                * { box-sizing: border-box; }
                body {
                    font-family: Arial, sans-serif;
                    background: #0f172a;
                    color: white;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 100vh;
                    margin: 0;
                }
                .card {
                    background: #1e293b;
                    padding: 40px;
                    border-radius: 16px;
                    text-align: center;
                    width: 90%;
                    max-width: 650px;
                    box-shadow: 0 10px 40px #0005;
                }
                h1 { color: #38bdf8; }
                .status {
                    color: #4ade80;
                    font-weight: bold;
                }
                .version {
                    background: #2563eb;
                    padding: 10px 25px;
                    border-radius: 8px;
                    display: inline-block;
                }
                .commit {
                    overflow-wrap: anywhere;
                    color: #94a3b8;
                }
                a { color: #38bdf8; }
                footer { color: #94a3b8; margin-top: 30px; }
            </style>
        </head>
        <body>
            <div class="card">
                <h1>Mini-Projet CI/CD</h1>
                <p>GitHub Actions | Docker | GHCR | AWS EC2</p>
                <h2 class="version">Version ${version}</h2>
                <p class="status">Service operationnel</p>
                <p class="commit">Commit : ${commit}</p>
                <hr>
                <p>
                    <a href="/api/health">Health Check</a>
                    |
                    <a href="/api/version">Version API</a>
                </p>
                <footer>Realise par Atika Ben Rhou</footer>
            </div>
        </body>
        </html>
    `);
});

app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'ok'
    });
});

app.get('/api/version', (req, res) => {
    res.status(200).json({
        version: version,
        commit: commit
    });
});

module.exports = app;

