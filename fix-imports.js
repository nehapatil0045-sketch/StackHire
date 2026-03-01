const fs = require('fs');
const path = require('path');

const filePath = path.resolve('c:/Users/anujm/OneDrive/Desktop/resume builder/src/components/preview/ResumePreview.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// Replace all imports of templates with React.lazy
const importRegex = /import\s+\{\s*([A-Za-z0-9_]+)\s*\}\s+from\s+'\.\/templates\/([A-Za-z0-9_]+)';/g;

content = content.replace(importRegex, "const $1 = React.lazy(() => import('./templates/$2').then(m => ({ default: m.$1 })));");

// Add Suspense to React import
if (content.includes("import React from 'react';")) {
    content = content.replace("import React from 'react';", "import React, { Suspense } from 'react';");
}

// Update renderTemplate invocation to be inside Suspense
const oldRender = "{renderTemplate()}";
const newRender = `<Suspense fallback={
          <div className="w-full h-full min-h-[800px] flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
          </div>
        }>
          {renderTemplate()}
        </Suspense>`;

if (content.includes(oldRender)) {
    content = content.replace(oldRender, newRender);
}

fs.writeFileSync(filePath, content);
console.log('Done mapping imports to React.lazy in ResumePreview.tsx');
