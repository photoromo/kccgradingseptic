import { defineType, defineField } from 'sanity';
export default defineType({
  name: 'serviceGroup', title: 'Service group', type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'name' }, validation: (r) => r.required() }),
    defineField({ name: 'order', type: 'number', initialValue: 10 }),
    defineField({ name: 'icon', type: 'string', options: { list: ['tank', 'excavator', 'field'] } }),
    defineField({ name: 'shortLine', type: 'string' }),
    defineField({ name: 'longDescription', type: 'text', rows: 5 }),
    defineField({ name: 'services', title: 'List of services (old)', type: 'array', of: [{ type: 'string' }], hidden: true }),
    defineField({
      name: 'tiles', title: 'Services with photos', type: 'array',
      description: 'Each one shows as a photo tile on the Services page. Change the photo, name or description, then Publish.',
      of: [{
        type: 'object', name: 'tile',
        fields: [
          defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
          defineField({ name: 'blurb', title: 'Short description', type: 'text', rows: 2 }),
          defineField({ name: 'photo', type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Photo description (for accessibility)' }] }),
        ],
        preview: { select: { title: 'name', subtitle: 'blurb', media: 'photo' } },
      }],
    }),
    defineField({ name: 'photos', type: 'array', of: [{ type: 'image', options: { hotspot: true } }] }),
    defineField({ name: 'faqs', title: 'FAQs', type: 'array', of: [{ type: 'object', fields: [{ name: 'q', title: 'Question', type: 'string' }, { name: 'a', title: 'Answer', type: 'text' }], preview: { select: { title: 'q' } } }] }),
  ],
});
