import { defineType, defineField } from 'sanity';
export default defineType({
  name: 'project', title: 'Project', type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', description: 'Keep it short, about 5 words, for example "Septic system for a new home". The county is added for you.', validation: (r) => [r.required(), r.max(40).warning('Shorter titles show in full on Google. Aim for 40 letters or less.')] }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title', maxLength: 80 }, validation: (r) => r.required() }),
    defineField({ name: 'date', type: 'date', initialValue: () => new Date().toISOString().slice(0, 10), validation: (r) => r.required() }),
    defineField({ name: 'county', type: 'reference', to: [{ type: 'county' }], description: 'Pick from the dropdown. Used for the county pages.', validation: (r) => r.required() }),
    defineField({ name: 'customLocation', title: 'Custom location (optional)', type: 'string', description: 'Type any town or place, for example "Toccoa" or "Lake Hartwell". Shown on the site instead of the county name.' }),
    defineField({ name: 'services', type: 'array', of: [{ type: 'reference', to: [{ type: 'serviceGroup' }] }] }),
    defineField({ name: 'cover', title: 'Cover photo', type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Alt text' }], validation: (r) => r.required() }),
    defineField({ name: 'gallery', type: 'array', of: [{ type: 'image', options: { hotspot: true }, fields: [
      { name: 'caption', type: 'string' },
      { name: 'tag', title: 'Before or After', type: 'string', options: { list: ['Before', 'After'], layout: 'radio' } },
    ] }] }),
    defineField({ name: 'story', title: 'Short story', type: 'text', rows: 4, description: 'One or two sentences on what you did and how. The first sentence or two also show under the title on Google.', validation: (r) => r.min(60).warning('Add a sentence or two so the page shows well on Google.') }),
    defineField({ name: 'featured', title: 'Featured on homepage', type: 'boolean', initialValue: false }),
  ],
  orderings: [{ title: 'Newest first', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] }],
  preview: { select: { title: 'title', subtitle: 'county.name', media: 'cover' } },
});
