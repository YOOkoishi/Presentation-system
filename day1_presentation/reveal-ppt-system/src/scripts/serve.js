const express = require('express');
const path = require('path');
const chokidar = require('chokidar');
const { exec } = require('child_process');

const app = express();
const port = 3000;

// 静态文件服务 - 修复路径
app.use('/presentations', express.static(path.join(__dirname, '../../output/presentations')));
app.use('/src', express.static(path.join(__dirname, '../')));
app.use('/themes', express.static(path.join(__dirname, '../themes')));

// 添加路由来查看文件内容（调试用）
app.get('/debug/:filename', (req, res) => {
    const fs = require('fs');
    const filename = req.params.filename;
    const filepath = path.join(__dirname, '../../output/presentations', filename);
    
    if (fs.existsSync(filepath)) {
        const content = fs.readFileSync(filepath, 'utf8');
        res.send(`<pre>${content.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>`);
    } else {
        res.send('File not found');
    }
});

// 主页路由
app.get('/', (req, res) => {
    const fs = require('fs');
    const outputDir = path.join(__dirname, '../../output/presentations');
    
    console.log('Checking output directory:', outputDir);
    
    if (!fs.existsSync(outputDir)) {
        console.log('Output directory does not exist');
        res.send(`
            <h1>No presentations found</h1>
            <p>Output directory does not exist: ${outputDir}</p>
            <p>Run <code>npm run build</code> first</p>
        `);
        return;
    }
    
    const files = fs.readdirSync(outputDir);
    console.log('Files in output directory:', files);
    
    const htmlFiles = files.filter(f => f.endsWith('.html'));
    console.log('HTML files found:', htmlFiles);
    
    if (htmlFiles.length === 0) {
        res.send(`
            <h1>No HTML presentations found</h1>
            <p>Files in directory: ${files.join(', ')}</p>
            <p>Run <code>npm run build</code> to generate presentations</p>
        `);
        return;
    }
    
    const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Presentations</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 40px; }
                ul { list-style-type: none; padding: 0; }
                li { margin: 10px 0; }
                a { text-decoration: none; color: #0066cc; padding: 10px; border: 1px solid #ddd; display: inline-block; border-radius: 4px; }
                a:hover { background-color: #f5f5f5; }
                .debug { font-size: 12px; color: #666; margin-left: 10px; }
            </style>
        </head>
        <body>
            <h1>Available Presentations</h1>
            <ul>
                ${htmlFiles.map(f => `
                    <li>
                        <a href="/presentations/${f}" target="_blank">${f}</a>
                        <a href="/debug/${f}" class="debug" target="_blank">View Source</a>
                    </li>
                `).join('')}
            </ul>
            <hr>
            <p><strong>Debug info:</strong></p>
            <p>All files in output directory: ${files.join(', ')}</p>
            <p>Server time: ${new Date().toISOString()}</p>
        </body>
        </html>
    `;
    res.send(html);
});

// 监听文件变化并自动重新构建
const presentationsDir = path.join(__dirname, '../presentations');
console.log('Watching directory:', presentationsDir);

const watcher = chokidar.watch(path.join(presentationsDir, '*.md'));
watcher.on('change', (filepath) => {
    console.log(`File changed: ${filepath}`);
    exec('node src/scripts/build.js', { cwd: path.join(__dirname, '../..') }, (error, stdout, stderr) => {
        if (error) {
            console.error('Build error:', error);
        } else {
            console.log('Build stdout:', stdout);
            console.log('✓ Auto-rebuild completed');
        }
        if (stderr) {
            console.log('Build stderr:', stderr);
        }
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log('Watching for file changes in:', presentationsDir);
});