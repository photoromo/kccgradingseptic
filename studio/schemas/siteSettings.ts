import { defineType, defineField } from 'sanity';
export default defineType({
  name: 'siteSettings', title: 'Site settings', type: 'document',
  fields: [
    defineField({ name: 'phone', type: 'string' }),
    defineField({ name: 'email', type: 'string' }),
    defineField({ name: 'hours', type: 'string' }),
    defineField({ name: 'heroImage', title: 'Hero photo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'heroHeading', title: 'Hero heading', type: 'string' }),
    defineField({ name: 'heroText', title: 'Hero text', type: 'text', rows: 3 }),
    defineField({ name: 'aboutImage', title: 'About photo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'aboutText', title: 'About text', type: 'text', rows: 5 }),
    defineField({ name: 'facebook', title: 'Facebook link', type: 'url' }),
    defineField({ name: 'googleProfile', title: 'Google Business Profile link', type: 'url' }),
    defineField({ name: 'googleReviewsUrl', title: 'Link to all reviews on Google', type: 'url' }),
    defineField({ name: 'googlePlaceId', title: 'Google place id', type: 'string' }),
    defineField({ name: 'googleRating', title: 'Google average rating (set by sync)', type: 'number' }),
    defineField({ name: 'googleReviewCount', title: 'Google review count (set by sync)', type: 'number' }),
  ],
});
