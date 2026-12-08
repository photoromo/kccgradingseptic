// Seed content used (a) to populate Sanity via `studio/seed.mjs` and (b) as a build-time fallback
// when SANITY_PROJECT_ID is not set, so the site always builds. DRAFT copy marked needs Adam's sign off.

export const PHONE_DISPLAY = '706-391-5814';
export const PHONE_TEL = '+17063915814';
export const EMAIL = 'KCCgradingseptic@gmail.com';

export const siteSettings = {
  phone: PHONE_DISPLAY,
  email: EMAIL,
  hours: '',
  heroHeading: 'Grading, clearing and septic done right.',
  heroText:
    'State certified septic installation and site work across North Georgia. Owner operated by Adam Patterson with 20+ years running equipment.',
  heroImage: '/images/jobs/hero.jpg' as string | null,
  aboutText:
    'Adam Patterson has spent more than 20 years running heavy equipment and 15 of them installing septic systems. KCC Grading and Septic is owner operated, so the person who walks your site is the person who runs the machine. Every job gets done right and the site gets cleaned up when we leave.',
  aboutImage: '/images/jobs/excavator.jpg' as string | null,
  facebook: 'https://www.facebook.com/profile.php?id=61581132283015',
  googleProfile: '',
  googleRating: null as number | null,
  googleReviewCount: null as number | null,
  googleReviewsUrl: '',
};

export const countyNames = ['Stephens','Franklin','Hart','Elbert','Habersham','Rabun','Hall','Banks','Jackson','White','Lumpkin'];

export interface County { name: string; slug: string; towns: string[]; intro: string; }
const c = (name: string, towns: string[], intro: string): County => ({ name, slug: `${name.toLowerCase()}-county`, towns, intro });

export const counties: County[] = [
  c('Stephens', ['Toccoa', 'Martin', 'Avalon', 'Eastanollee'],
    'Stephens County sits at the foot of the Blue Ridge, and Toccoa anchors a lot of the building we see here. Lots around Toccoa and Lake Yonah run from gentle Piedmont clay to steep wooded slopes, so grading plans start with where the water wants to go. KCC Grading and Septic clears lots, cuts driveways and installs septic systems for homeowners and builders in Toccoa, Martin, Avalon and Eastanollee. On sloped ground we pay close attention to drain field placement, erosion control and keeping the run off away from your new system. Adam walks every site himself, talks through what the land will allow, and gives you a free estimate before anything gets moved. If you are building near Toccoa Falls or putting in a homesite out toward the Chattahoochee National Forest, call or send the form and we will get a date on the calendar. Homeowners here often ask about building near the lake or on a ridge with a view, and the answer always starts with a site visit. Adam checks drainage, access for the equipment and the best spot for the drain field before he gives you a number. Properties that sat empty for years can be overgrown with privet and young hardwoods, and we clear that out and leave a clean, graded lot ready for your builder.'),
  c('Franklin', ['Carnesville', 'Royston', 'Lavonia', 'Canon', 'Franklin Springs'],
    'Franklin County is rolling Piedmont farmland and timber, with Lake Hartwell on its eastern edge. Out of Carnesville, Lavonia and Royston we handle land clearing for new homesites, pasture reclamation, pond cleanup and complete septic installs. The red clay here holds water, so percolation results and drain field layout drive the plan, and Adam has installed enough systems on this kind of soil to know what to expect before the first trench is cut. Many Franklin County jobs are rural lots with long driveways and a need for water line trenching, and we do all of it with our own equipment. We also clear storm damage and overgrown fence lines around Canon and Franklin Springs. Call for a free estimate and we will come walk the property. Along the lake side of the county we see older cabins and mobile home lots with septic systems that have reached the end of their life, and we replace those with systems sized for today\'s use. Farm owners call us for pond dams that need cleaning out and for storm damage after summer thunderstorms. Whatever the job, you get a plain explanation of the work and the price before we start.'),
  c('Hart', ['Hartwell', 'Bowersville', 'Reed Creek'],
    'Hart County runs along the Savannah River and Lake Hartwell, and a good share of our work here is lakeside and lake view property. Shoreline lots call for careful grading, proper setbacks for septic and a plan that keeps soil on your lot instead of in the water. From Hartwell to Bowersville and Reed Creek we install and replace septic systems, clear brush and trees, cut driveways and set up building pads. Older homes near the lake often need a failing system replaced, and we handle that from the first inspection through final grading. If you have a wooded acre you want turned into a homesite, Adam will walk it with you, explain what the soil and slope allow, and give you a straight estimate at no cost. Seasonal lake homes often sit unused for months, which can hide a septic problem until the first busy weekend. If your system backs up or smells, call early, because a small repair costs far less than a full replacement. We also grade around lake lots so rain moves away from the house and foundation, and we can set up gravel parking and turnarounds for boats and trailers.'),
  c('Elbert', ['Elberton', 'Bowman', 'Dewy Rose', 'Middleton'],
    'Elbert County is granite country. Elberton is known worldwide for its stone, and the same rock sits not far below the surface across much of the county, which affects trenching, drain field depth and driveway work. Adam has run equipment on this ground for years and plans around ledge and shallow soil instead of being surprised by it. We serve Elberton, Bowman, Dewy Rose and Middleton with septic installs and repairs, land clearing, grading, pond and retention pond cleanup, and fencing. Rural property here often means long gravel drives and open pasture that needs bush hogging and brush cutting to stay usable. Call for a free estimate and we will look at your site, test what we can, and tell you plainly what the job will take. Because rock shows up quickly, we bring the right equipment for the ground and plan the trench depth before the first pass. That saves time and keeps your costs predictable. We also cut and shape access roads to hay fields, set fence lines for cattle and clear storm debris after a hard blow, and every estimate is free with no pressure to book.'),
  c('Habersham', ['Clarkesville', 'Cornelia', 'Demorest', 'Baldwin', 'Mount Airy'],
    'Habersham County stretches from the Piedmont near Baldwin up into the Blue Ridge foothills around Clarkesville and Mount Airy. That change in terrain means the work changes too: gentle clay lots down south, steep wooded hillsides and mountain views up north. KCC Grading and Septic clears lots, grades building pads, builds driveways that drain properly and installs septic systems throughout Cornelia, Demorest, Clarkesville and the surrounding area. Mountain driveways need good base and ditching to survive the rain, and we build them that way. We also take care of tree and stump removal, underbrushing and storm cleanup. Adam gives free estimates and walks each property before quoting, so you know what you are getting. Many Habersham customers are building a first home on family land, and we help with the steps in the right order: clear, rough grade, set the driveway, then trench for water and septic. We stay in touch with your builder so each stage is ready when they are. Winter work is common here, and we plan around wet ground so your project keeps moving.'),
  c('Rabun', ['Clayton', 'Tiger', 'Dillard', 'Mountain City', 'Sky Valley'],
    'Rabun County is true mountain terrain, with steep slopes, rock, creek crossings and homes tucked into the trees above Lake Burton and Lake Rabun. Site work here takes experience and the right machines. We clear and grade mountain lots, cut and stabilize steep driveways, install water lines and put in septic systems designed for limited soil and tight setbacks. Around Clayton, Dillard, Tiger and Sky Valley we also handle tree removal, stump grinding and underbrushing for fire safe clearance. Erosion control matters a great deal on slopes, and we plan for it from day one so heavy rain does not undo your work. Adam gives free estimates and will tell you honestly what your mountain lot can support before you spend a dollar. Short building seasons and heavy mountain rain make timing important, so we schedule clearing and grading when the ground can take it and stabilize bare soil quickly. Second home owners often live far away, so we send photos of progress and keep the property secure. If a creek, rock outcrop or old logging road complicates your lot, Adam will explain the options.'),
  c('Hall', ['Gainesville', 'Flowery Branch', 'Oakwood', 'Clermont', 'Murrayville'],
    'Hall County is the busiest part of our service area, with growth spreading out from Gainesville and Lake Lanier into Flowery Branch, Oakwood, Clermont and Murrayville. Many of our Hall County jobs are homesites and small developments that need clearing, grading, utilities and a septic system sized for the lot. Lanier area properties come with their own rules on setbacks and runoff, and we build to them. We install new septic systems, replace failing ones, cut driveways, run water lines and clean up retention ponds. Because Hall County lots range from level subdivision ground to rocky wooded hillsides, Adam looks at every site in person before he quotes it. Call or send the form for a free estimate on your property. Whether you are a homeowner with an acre off a county road or a builder with several lots, we show up when we say we will and leave the site clean. Septic systems near Lake Lanier get extra attention because the county and the state both care about water quality, and we handle the details so your system passes inspection the first time.'),
  c('Banks', ['Homer', 'Baldwin', 'Maysville', 'Commerce area'],
    'Banks County is a quiet corner of the Piedmont with plenty of open acreage, timber and small farms. Homer is the county seat, and most of our work here is on rural lots that need to become homesites. That means clearing, stump removal, grading a pad, building a driveway, setting a water line and installing a septic system that fits the soil. Around Baldwin and Maysville we also bush hog overgrown fields, clean out ponds and put in fencing. Older properties in Banks County sometimes have failing septic systems or forgotten dead pits that need proper attention, and we handle both. Adam gives free estimates and explains each step so you know the cost before work begins. Property here is often larger than a standard lot, and clearing a few acres takes planning around the trees you want to keep. Adam marks them with you before the machines start. We also build farm roads, set culverts so washouts stop happening and clean up fields where fescue and brush have taken over, all with straightforward pricing.'),
  c('Jackson', ['Jefferson', 'Commerce', 'Braselton', 'Hoschton', 'Talmo'],
    'Jackson County lies along the I-85 corridor, where development pressure is high and open land is disappearing fast. We work for homeowners and builders in Jefferson, Commerce, Braselton, Hoschton and Talmo, clearing lots, grading pads and installing septic systems. Soils here are heavy red clay in many places, so drain field design and good compaction matter. Beyond new construction we remove trees and stumps, cut brush, clean up retention ponds that have silted in and repair eroded drives. Adam walks every site himself and gives you a free estimate with no pressure. If you are developing a few acres off the main roads in Jackson County, give us a call. With so much building happening along the corridor, schedules fill quickly, so call early if your project has a closing or permit date. We coordinate with surveyors, builders and the health department so work moves in order. Retention ponds and detention areas in newer developments also need regular cleanup, and we handle those for property owners and associations.'),
  c('White', ['Cleveland', 'Helen', 'Sautee Nacoochee', 'Nacoochee', 'Robertstown'],
    'White County sits right in the Blue Ridge, with Cleveland and Helen drawing people who want a home or cabin in the mountains. Lots here are often steep and wooded, which means careful clearing, serious erosion control and driveways built to carry water off the slope. KCC Grading and Septic clears and grades mountain homesites, builds and repairs driveways, installs water lines and designs septic systems that work with the shallow soils common above the valley floor. In the Nacoochee Valley the ground is flatter and we handle pasture work, fencing and pond cleanup. We also take on storm cleanup, tree removal and underbrushing. Call Adam for a free estimate and a straight answer about your property. Cabins here are often built on lots that were never touched, so the first step is deciding where the driveway and pad should go to avoid the steepest ground. We place stone and ditching to control water and keep roads passable in winter. Short term rental owners also call us for parking areas, turnarounds and tree work before the busy fall season.'),
  c('Lumpkin', ['Dahlonega', 'Auraria', 'Cleveland area', 'Yahoola'],
    'Lumpkin County is Dahlonega and the hills around it, gold country with rolling mountain ground, rocky soil and creeks that move a lot of water in a storm. Building here takes grading that respects the slope and driveways that will hold up through the rain. We clear homesites, shape pads, build and repair mountain driveways, run water lines and install septic systems around Dahlonega, Auraria and Yahoola. Rocky soil can limit where a drain field fits, so Adam evaluates the site carefully before quoting. We also clean up ponds, remove trees and stumps, cut brush and clear storm damage. Call or send the form for a free estimate anywhere in Lumpkin County. Many properties around Dahlonega have old mining cuts, stone walls and mature hardwoods, and we work around them with care. Adam will walk the land with you, show what can stay, what should go and how the water will move after we grade. Because new septic placement can be tight on rocky slopes, we plan it early so your build is not delayed.'),
];

export interface ServiceGroup { name: string; slug: string; icon: string; shortLine: string; longDescription: string; services: string[]; faqs: { q: string; a: string }[]; }
export const serviceGroups: ServiceGroup[] = [
  {
    name: 'Septic systems', slug: 'septic', icon: 'tank',
    shortLine: 'New system installation, replacements and repairs. 15 years of septic experience.',
    longDescription: 'Adam is a state certified septic installer with 15 years of experience. We install new septic systems, replace failed ones and repair what can be saved, from the first site evaluation through final grading.',
    services: ['New septic system installation', 'Septic replacements', 'Septic repairs', 'Drain field installation'],
    faqs: [
      { q: 'How long does a septic installation take?', a: 'Most residential systems are in the ground in one to three days once permits and soil approval are done. Adam will give you a schedule at the estimate.' },
      { q: 'Are you licensed?', a: 'Yes. KCC Grading and Septic is licensed and insured, and Adam is a state certified septic installer.' },
      { q: 'Do you give free estimates?', a: 'Yes. Adam walks the site and gives you a free estimate.' },
    ],
  },
  {
    name: 'Site work', slug: 'site-work', icon: 'excavator',
    shortLine: 'Clearing, grading, driveways, water lines, tree and stump removal.',
    longDescription: 'Everything it takes to turn raw land into a ready building site, done with our own equipment by an operator with more than 20 years on the machines.',
    services: ['Land and site clearing', 'Grading and leveling', 'Driveway construction', 'Water line installation', 'Tree and stump removal', 'Underbrushing'],
    faqs: [
      { q: 'Can you clear and grade a lot in one visit?', a: 'Most lots take a few days depending on size and tree cover. Adam walks the property first and gives a schedule with the estimate.' },
      { q: 'Do you haul away the debris?', a: 'We can burn, pile or haul depending on what the site allows. We will talk it through at the estimate.' },
    ],
  },
  {
    name: 'Land care', slug: 'land-care', icon: 'field',
    shortLine: 'Bush hogging, pond cleanup, fencing, storm cleanup, dead pits.',
    longDescription: 'Ongoing and one time work that keeps property usable: overgrown fields, silted ponds, downed trees after a storm and old dead pits that need to be handled properly.',
    services: ['Bush hogging and brush cutting', 'Pond and retention pond cleanup', 'Fencing', 'Storm cleanup', 'Dead pits and animal burial'],
    faqs: [
      { q: 'Do you do storm cleanup?', a: 'Yes. Call 706-391-5814 and we will get you on the schedule as quickly as we can.' },
      { q: 'Can you clean out my pond?', a: 'Yes, pond and retention pond cleanup is part of our land care work. Adam will look at it and quote the job.' },
    ],
  },
];

// Sample projects built from the owner photos; counties and stories are placeholders to confirm.
export interface Project { title: string; slug: string; date: string; county: string; customLocation?: string; services: string[]; story: string; featured: boolean; cover: string | null; gallery: { url: string; caption: string; tag?: string }[]; }
const J = '/images/jobs/';
const stories: Record<number, string> = {1: "New drain field in red clay: chamber lines set level in the trenches, tied into the tank with PVC and ready for inspection before backfill.", 2: "The old 600 ft chicken house was torn down, the site cleared and the ground graded into a clean, usable pad, with the debris hauled out and the pasture edges left tidy.", 3: "A septic system for a new home. The crew set the chamber lines by hand in the trench, checked grade and connected the distribution lines before the trenches were covered.", 4: "Site cleanup with the excavator loading a roll-off container, so brush, lumber and old material leave the property in one trip.", 5: "Overgrown pasture cut down and cleaned up so the field is usable again.", 6: "Equipment mobilized to the job site, ready to start clearing and grading.", 7: "A four-rail fence with welded wire mesh along the side of the house. Pressure treated posts and rails, set straight and tight.", 8: "Grading and site work around a new home build with the mini excavator and the track skid steer.", 10: "A long, straight trench for a well line, about 300 feet, cut to depth with the PVC risers staged at the well end.", 11: "An old trash pit opened up and dug out to 10 feet deep with the mini excavator so the ground can be cleaned and filled properly."};
const p = (n: number, title: string, county: string, services: string[], cover: string, gallery: [string, string, string?][] = []): Project => ({
  title, slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), date: `2026-${String(n).padStart(2, '0')}-15`, county, services, featured: true, cover: J + cover + '.jpg', story: stories[n] ?? '',
  gallery: gallery.map(([f, caption, tag]) => ({ url: J + f + '.jpg', caption, tag })),
});
export const projects: Project[] = [
  p(1, 'Septic drain field installation', 'Hall', ['septic'], 'septic-drain-field-1', [['septic-drain-field-1', 'Drain field lines set in red clay'], ['septic-tank-pipes', 'Tank and PVC lines ready for hookup'], ['septic-diagonal-run', 'Long chamber run with distribution line']]),
  p(2, 'Tear down, clearing and grading of 600ft chicken house', 'Franklin', ['site-work'], 'aerial-cleared-pad', [['aerial-cleared-pad', 'Cleared and graded pad, aerial view']]),
  p(3, 'Septic system for a new home', 'Stephens', ['septic'], 'septic-drain-field-2', [['septic-trench-crew', 'Crew setting chamber lines in the trench'], ['septic-drain-field-2', 'Finished lines before backfill'], ['septic-lines-field', 'Center line with riser pipe'], ['septic-pvc-hookup', 'Chamber lines tied into the PVC header']]),
  p(4, 'Site cleanup and debris hauling', 'Elbert', ['site-work'], 'debris-hauling', [['debris-hauling', 'Loading a roll-off with the excavator']]),
  p(5, 'Pasture brush cutting', 'Franklin', ['land-care'], 'pasture-bush-hog', [['pasture-bush-hog', 'Mowed and cleaned pasture']]),
  p(6, 'Equipment on site, Rabun County', 'Rabun', ['site-work'], 'hero', [['excavator', 'Mini excavator ready to work'], ['hero', 'Truck and trailer on the job']]),
  p(7, 'Four-rail fence with wire mesh', 'Banks', ['land-care'], 'fence-build-1', [['fence-build-1', 'New fence line beside the house'], ['fence-build-2', 'Pressure-treated posts and rails with welded wire']]),
  p(8, 'Site work for a new home', 'Jackson', ['site-work'], 'new-home-site-work', [['new-home-site-work', 'Excavator and skid steer grading around the new build'], ['skid-steer-night', 'Skid steer with brush cutter, loaded for the next job']]),
  p(10, '300 ft well line trench and pipe installation', 'Franklin', ['site-work'], 'well-line-trench', [['well-line-trench', 'Straight, clean trench with PVC risers staged at the well end']]),
  p(11, 'Old trash pit excavation and cleanout, 10 ft deep', 'Banks', ['land-care'], 'trash-pit-excavation', [['trash-pit-excavation', 'Pit opened to a 10 ft depth with the mini excavator']]),
];
projects.forEach((x, k) => { x.featured = [1, 2, 3, 7, 8, 10, 11].includes(k + 1); });
projects.sort((a, b) => b.date.localeCompare(a.date));

export interface Review { id: string; author: string; photo?: any; avatar?: string; source?: 'Google' | 'Direct'; stars?: number; text: string; date?: string; projectSlug?: string; projectTitle?: string; url?: string; status: 'New' | 'Showing' | 'Hidden'; pinned?: boolean; }
// Real customer testimonials only. Never fabricate. Google reviews will join these when a Business Profile exists.
export const reviews: Review[] = [
  {
    id: 'testimonial-chicken-house', source: 'Direct', author: 'D.J., Franklin County', status: 'Showing', pinned: true,
    text: 'Adam was a lifesaver. After initially hiring someone who then realized the job was way more than they could do, KCC was able to come in and get the job done right. He ended up taking out over 110 tons of debris from this chicken house and now the land is like there was never anything there! Very professional and amazing results!',
    photo: '/images/jobs/aerial-cleared-pad.jpg', projectSlug: 'tear-down-clearing-and-grading-of-600ft-chicken-house', projectTitle: 'Tear down, clearing and grading of 600ft chicken house',
  },
];
