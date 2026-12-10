import { defineType, defineField } from 'sanity';
export default defineType({
  name: 'siteSettings', title: 'Site settings', type: 'document',
  fields: [
    defineField({ name: 'phone', type: 'string' }),
    defineField({ name: 'email', type: 'string' }),
    defineField({ name: 'hours', title: 'Business hours', type: 'string', description: 'Shown in the footer and on the Contact page. Example: Mon to Sat, 7am to 6pm.' }),
    defineField({ name: 'heroImage', title: 'Hero photo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'heroHeading', title: 'Hero heading', type: 'string' }),
    defineField({ name: 'heroText', title: 'Hero text', type: 'text', rows: 3 }),
    defineField({ name: 'aboutImage', title: 'About photo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'aboutText', title: 'About text', type: 'text', rows: 5 }),
    defineField({ name: 'facebook', title: 'Facebook link', type: 'url' }),
    defineField({ name: 'googleProfile', title: 'Google Business Profile link', type: 'url', description: 'Paste the link to your Google profile. A Google link then shows in the footer and on the Contact page.' }),
    defineField({ name: 'googleReviewsUrl', title: 'Link to all reviews on Google', type: 'url', description: 'Shows a "Read all reviews on Google" link next to the reviews on the homepage.' }),
    defineField({ name: 'googlePlaceId', title: 'Google place id', type: 'string' }),
    defineField({ name: 'googleRating', title: 'Google average rating', type: 'number', description: 'Optional. Type the star average from your Google profile, for example 4.9.' }),
    defineField({ name: 'googleReviewCount', title: 'Google review count', type: 'number', description: 'Optional. Type how many Google reviews you have.' }),
  ],
});
