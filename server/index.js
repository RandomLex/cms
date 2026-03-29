import express from 'express';
import { marked } from 'marked';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const CONTENT_DIR = path.join(__dirname, 'content');

function extractTitle(markdown) {
  const match = markdown.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : 'Untitled';
}

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function extractHeadings(markdown) {
  const headings = [];
  const regex = /^(#{2,3})\s+(.+)$/gm;
  let match;
  while ((match = regex.exec(markdown)) !== null) {
    headings.push({ level: match[1].length, text: match[2].trim(), id: slugify(match[2].trim()) });
  }
  return headings;
}

// Custom renderer adds IDs to h2/h3
const renderer = new marked.Renderer();
renderer.heading = function ({ text, depth }) {
  const id = slugify(text);
  return `<h${depth} id="${id}">${text}</h${depth}>\n`;
};
marked.use({ renderer });

app.get('/api/pages', (req, res) => {
  const files = fs.readdirSync(CONTENT_DIR).filter(f => f.endsWith('.md'));
  const pages = files.map(file => {
    const slug = file.replace('.md', '');
    const content = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8');
    return { slug, title: extractTitle(content) };
  });
  res.json(pages);
});

app.get('/api/pages/:slug', (req, res) => {
  const filePath = path.join(CONTENT_DIR, `${req.params.slug}.md`);
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'Page not found' });
  }
  const markdown = fs.readFileSync(filePath, 'utf8');
  const html = marked(markdown);
  const plainText = markdown.replace(/[#*`\[\]()>-]/g, ' ');
  const wordCount = plainText.trim().split(/\s+/).filter(Boolean).length;
  const stat = fs.statSync(filePath);
  const createdAt = stat.birthtime > stat.mtime ? stat.mtime : stat.birthtime;
  res.json({
    slug: req.params.slug,
    title: extractTitle(markdown),
    html,
    plainText,
    wordCount,
    createdAt,
    headings: extractHeadings(markdown),
  });
});

app.listen(3001, () => console.log('Server running at http://localhost:3001'));
