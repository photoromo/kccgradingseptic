import { defineCliConfig } from 'sanity/cli';
export default defineCliConfig({
  deployment: { appId: process.env.SANITY_STUDIO_APP_ID || undefined },
  api: { projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'lwyp8m04', dataset: process.env.SANITY_STUDIO_DATASET || 'production' },
});
