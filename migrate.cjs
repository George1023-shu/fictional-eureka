// Migration script: replace @lark-apaas imports with local alternatives
const fs = require('fs');
const path = require('path');

const REPLACEMENTS = [
  // Logger
  [/"@lark-apaas\/client-toolkit\/logger"/g, '"@/lib/api-client"'],
  // Axios
  [/"@lark-apaas\/client-toolkit\/utils\/getAxiosForBackend"/g, '"@/lib/api-client"'],
  // AppContainer / ErrorRender
  [/"@lark-apaas\/client-toolkit\/components\/AppContainer"/g, '"@/lib/api-client"'],
  [/"@lark-apaas\/client-toolkit\/components\/ErrorRender"/g, '"@/lib/api-client"'],
  [/"@lark-apaas\/client-toolkit\/components\/NotFoundRender"/g, '"@/lib/api-client"'],
  // Antd Table
  [/"@lark-apaas\/client-toolkit\/antd-table"/g, '"@/components/ui/table"'],
  // Hooks
  [/"@lark-apaas\/client-toolkit\/hooks\/useCurrentUserProfile"/g, '"@/lib/api-client"'],
  // DataLoom
  [/"@lark-apaas\/client-toolkit\/dataloom"/g, '"@/lib/api-client"'],
  // Other services
  [/"@lark-apaas\/client-toolkit\/tools\/services"/g, '"@/lib/api-client"'],
  [/"@lark-apaas\/client-toolkit\/tools\/storage"/g, '"@/lib/api-client"'],
];

const SPECIFIC_FIXES = {
  'index.tsx': `
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';
import RoutesComponent from './app.tsx';
import './index.css';
import { Toaster } from 'sonner';

const FallbackError = ({ error, resetErrorBoundary }) => (
  React.createElement('div', { style: { padding: 40, textAlign: 'center' } },
    React.createElement('h2', null, 'Page Error'),
    React.createElement('p', null, error.message),
    React.createElement('button', { onClick: resetErrorBoundary }, 'Retry')
  )
);

const MainApp = () => React.createElement(BrowserRouter, null,
  React.createElement(ErrorBoundary, {
    fallbackRender: ({ error, resetErrorBoundary }) =>
      React.createElement(FallbackError, { error, resetErrorBoundary })
  },
    React.createElement(RoutesComponent, null),
    React.createElement(Toaster, null)
  )
);

createRoot(document.getElementById('root')).render(React.createElement(MainApp));
`,
};

// Process all files in src-fresh
function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(p));
    else if (/\.(ts|tsx|js|jsx)$/.test(entry.name)) files.push(p);
  }
  return files;
}

const srcDir = path.join(__dirname, 'client', 'src-fresh');
const destDir = path.join(__dirname, 'client', 'src');
const files = walk(srcDir);
let count = 0;

// Ensure dest dirs exist
fs.mkdirSync(destDir, { recursive: true });

for (const file of files) {
  const relPath = path.relative(srcDir, file);
  const destPath = path.join(destDir, relPath);
  const destDirPath = path.dirname(destPath);

  fs.mkdirSync(destDirPath, { recursive: true });

  const basename = path.basename(file);
  let content = fs.readFileSync(file, 'utf-8');

  // Apply replacements
  let changed = false;
  for (const [pattern, replacement] of REPLACEMENTS) {
    if (pattern.test(content)) {
      content = content.replace(pattern, replacement);
      changed = true;
    }
  }

  if (changed) count++;
  fs.writeFileSync(destPath, content, 'utf-8');
}

console.log(`Processed ${files.length} files, modified ${count}`);
console.log('Done');
