import { defineType, defineField } from 'sanity';
export default defineType({
  name: 'county', title: 'County', type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: (d: any) => `${d.name}-county` }, validation: (r) => r.required() }),
    defineField({ name: 'intro', title: 'Intro paragraph', type: 'text', rows: 8, description: 'Unique 150 to 250 words for this county. Do not copy another county and swap the name.', validation: (r) => r.required() }),
    defineField({ name: 'towns', title: 'Towns served', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } }),
    defineField({ name: 'featuredProjects', type: 'array', of: [{ type: 'reference', to: [{ type: 'project' }] }] }),
  ],
});
