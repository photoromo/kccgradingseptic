import { defineType, defineField } from 'sanity';
export default defineType({
  name: 'inboxPhoto', title: 'Inbox photo', type: 'document',
  fields: [
    defineField({ name: 'image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'googleId', type: 'string', readOnly: true }),
    defineField({ name: 'source', type: 'string', initialValue: 'Google Business Profile', readOnly: true }),
    defineField({ name: 'status', type: 'string', options: { list: ['New', 'Used', 'Dismissed'], layout: 'radio' }, initialValue: 'New' }),
  ],
  preview: { select: { title: 'status', media: 'image' } },
});
