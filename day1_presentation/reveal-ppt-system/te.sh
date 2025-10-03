#!/bin/bash

echo "Testing pandoc installation..."
pandoc --version

echo "Testing pandoc with reveal.js..."
cd /home/yoo/Documents/ppt/day1_presentation/reveal-ppt-system

# 清理并重新创建输出目录
rm -rf output/
mkdir -p output/presentations

echo "Directory structure:"
ls -la output/
ls -la output/presentations/

echo "Testing pandoc command..."
pandoc src/presentations/sample.md -t revealjs -s --slide-level=2 -V revealjs-url="https://unpkg.com/reveal.js@4.6.0" -V theme=white -o output/presentations/sample.html

echo "Checking output..."
if [ -f "output/presentations/sample.html" ]; then
    echo "✓ HTML file created successfully"
    ls -la output/presentations/sample.html
    echo "First few lines:"
    head -10 output/presentations/sample.html
else
    echo "✗ HTML file was not created"
fi