import { defineType, defineField } from 'sanity';
export default defineType({
  name: 'review', title: 'Review', type: 'document',
  fields: [
    defineField({ name: 'status', type: 'string', options: { list: ['New', 'Showing', 'Hidden'], layout: 'radio' }, initialValue: 'Showing', validation: (r) => r.required() }),
    defineField({ name: 'pinned', type: 'boolean', initialValue: false, description: 'Pinned reviews show first.' }),
    defineField({ name: 'googleId', title: 'Google review id', type: 'string', readOnly: true, description: 'Filled by the sync. Leave blank for reviews you paste by hand.' }),
    defineField({ name: 'authorName', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'authorPhotoUrl', type: 'url' }),
    defineField({ name: 'stars', type: 'number', validation: (r) => r.required().integer().min(1).max(5) }),
    defineField({ name: 'text', type: 'text', rows: 5, description: 'Never edit review text. Paste it exactly as written.' }),
    defineField({ name: 'date', type: 'datetime', validation: (r) => r.required() }),
    defineField({ name: 'reviewUrl', title: 'Link to the review', type: 'url' }),
  ],
  orderings: [{ title: 'Newest first', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] }],
  preview: { select: { title: 'authorName', subtitle: 'status', stars: 'stars' }, prepare: ({ title, subtitle, stars }) => ({ title: `${'★'.repeat(stars || 0)} ${title}`, subtitle }) },
});
