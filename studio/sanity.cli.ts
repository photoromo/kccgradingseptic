import { defineCliConfig } from 'sanity/cli';
export default defineCliConfig({
  api: { projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'lwyp8m04', dataset: process.env.SANITY_STUDIO_DATASET || 'production' },
  studioHost: 'kccgradingseptic',
});
