import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemas';
import { structure, defaultDocumentNode } from './structure';
import { HelpTool } from './help';

const SINGLETONS = ['siteSettings'];

export default defineConfig({
  name: 'kcc',
  title: 'KCC Grading and Septic',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'REPLACE_ME',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [structureTool({ structure, defaultDocumentNode }), visionTool()],
  tools: [{ name: 'help', title: 'How do I', component: HelpTool }],
  schema: {
    types: schemaTypes,
    templates: (t) => t.filter((x) => !SINGLETONS.includes(x.schemaType)),
  },
  document: {
    actions: (prev, ctx) => (SINGLETONS.includes(ctx.schemaType) ? prev.filter((a) => !['unpublish', 'delete', 'duplicate'].includes(a.action ?? '')) : prev),
  },
});
