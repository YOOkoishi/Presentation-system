const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const srcDir = path.join(__dirname, '../presentations');
const outputDir = path.join(__dirname, '../../output/presentations');
const templateFile = path.join(__dirname, '../../templates/reveal-template.html');

console.log('Source directory:', srcDir);
console.log('Output directory:', outputDir);
console.log('Template file:', templateFile);

// 确保输出目录存在 - 递归创建
function ensureDirectoryExists(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
        console.log('Created directory:', dirPath);
    } else {
        // 检查是否真的是目录
        const stats = fs.statSync(dirPath);
        if (!stats.isDirectory()) {
            console.error('Path exists but is not a directory:', dirPath);
            fs.unlinkSync(dirPath); // 删除文件
            fs.mkdirSync(dirPath, { recursive: true });
            console.log('Replaced file with directory:', dirPath);
        }
    }
}

// 创建所需目录
ensureDirectoryExists(path.dirname(outputDir)); // output/
ensureDirectoryExists(outputDir); // output/presentations/

// 检查源目录是否存在
if (!fs.existsSync(srcDir)) {
    console.error('Source directory does not exist:', srcDir);
    process.exit(1);
}

// 构建所有markdown文件
function buildPresentations() {
    console.log('Looking for markdown files in:', srcDir);
    
    fs.readdir(srcDir, (err, files) => {
        if (err) {
            console.error('Error reading src directory:', err);
            return;
        }

        console.log('Found files:', files);
        const markdownFiles = files.filter(file => file.endsWith('.md'));
        console.log('Markdown files:', markdownFiles);
        
        if (markdownFiles.length === 0) {
            console.log('No markdown files found to build');
            return;
        }

        markdownFiles.forEach(file => {
            const inputPath = path.join(srcDir, file);
            const outputPath = path.join(outputDir, file.replace('.md', '.html'));
            
            console.log('Input path:', inputPath);
            console.log('Output path:', outputPath);
            
            // 确保输入文件存在
            if (!fs.existsSync(inputPath)) {
                console.error('Input file does not exist:', inputPath);
                return;
            }
            
            // 构建 pandoc 命令
            let command;
            if (fs.existsSync(templateFile)) {
                // 使用自定义模板
                command = [
                    'pandoc',
                    `"${inputPath}"`,
                    '-t revealjs',
                    '-s',
                    '--slide-level=2',
                    `--template="${templateFile}"`,
                    '-V revealjs-url="https://unpkg.com/reveal.js@4.6.0"',
                    `--highlight-style=pygments`,
                    `-o "${outputPath}"`
                ].join(' ');
            } else {
                // 使用默认设置
                command = [
                    'pandoc',
                    `"${inputPath}"`,
                    '-t revealjs',
                    '-s',
                    '--slide-level=2',
                    '-V revealjs-url="https://unpkg.com/reveal.js@4.6.0"',
                    '-V theme=white',
                    `--highlight-style=pygments`,
                    `-o "${outputPath}"`
                ].join(' ');
            }
            
            console.log('Command:', command);
            
            exec(command, (error, stdout, stderr) => {
                if (error) {
                    console.error(`Error building ${file}:`, error.message);
                    if (stderr) console.error('stderr:', stderr);
                    return;
                }
                
                // 检查输出文件是否创建成功
                if (fs.existsSync(outputPath)) {
                    const stats = fs.statSync(outputPath);
                    console.log(`✓ Built ${file} -> ${path.basename(outputPath)} (${stats.size} bytes)`);
                } else {
                    console.error(`✗ Output file was not created: ${outputPath}`);
                }
                
                if (stderr) {
                    console.log('stderr:', stderr);
                }
                if (stdout) {
                    console.log('stdout:', stdout);
                }
            });
        });
    });
}

console.log('Starting build process...');
buildPresentations();