import { defineType, defineField } from 'sanity';
export default defineType({
  name: 'lead', title: 'Lead', type: 'document',
  fields: [
    defineField({ name: 'status', type: 'string', options: { list: ['New', 'Contacted', 'Quoted', 'Won', 'Lost'], layout: 'radio' }, initialValue: 'New' }),
    defineField({ name: 'name', type: 'string' }),
    defineField({ name: 'phone', type: 'string' }),
    defineField({ name: 'email', type: 'string' }),
    defineField({ name: 'county', type: 'string' }),
    defineField({ name: 'address', type: 'string' }),
    defineField({ name: 'service', type: 'string' }),
    defineField({ name: 'notes', type: 'text' }),
    defineField({ name: 'photos', type: 'array', of: [{ type: 'image' }] }),
    defineField({ name: 'receivedAt', type: 'datetime', readOnly: true }),
  ],
  orderings: [{ title: 'Newest first', name: 'recv', by: [{ field: 'receivedAt', direction: 'desc' }] }],
  preview: { select: { title: 'name', subtitle: 'status' } },
});
