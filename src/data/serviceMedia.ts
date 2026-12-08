// Photo and short description for each individual service. Keyed by the service name used in seed.ts / Sanity.
const J = '/images/jobs/';
export const serviceMedia: Record<string, { photo: string; blurb: string; alt: string }> = {
  'New septic system installation': { photo: J + 'septic-trench-crew.jpg', alt: 'Crew installing a new septic system', blurb: 'Site evaluation, tank, lines and final grading by a state certified installer.' },
  'Septic replacements': { photo: J + 'septic-tank-pipes.jpg', alt: 'Septic tank and pipes ready for a replacement system', blurb: 'Out with the failed system, in with a new one built to current code.' },
  'Septic repairs': { photo: J + 'septic-pvc-hookup.jpg', alt: 'Septic line connection repair', blurb: 'Broken lines, bad connections and saturated fields fixed when the system can be saved.' },
  'Drain field installation': { photo: J + 'septic-drain-field-1.jpg', alt: 'Drain field being installed', blurb: 'Properly sized and leveled drain fields that move water away safely.' },
  'Land and site clearing': { photo: J + 'aerial-cleared-pad.jpg', alt: 'Aerial view of a cleared building pad', blurb: 'Trees, brush and debris cleared and hauled so the lot is ready to build.' },
  'Grading and leveling': { photo: J + 'new-home-site-work.jpg', alt: 'Excavator and skid steer grading a new home site', blurb: 'Pads, yards and slopes shaped so water drains away from the house.' },
  'Driveway construction': { photo: J + 'hero.jpg', alt: 'Equipment trailer on a gravel driveway', blurb: 'New driveways and repairs, shaped and ditched to shed water.' },
  'Water line installation': { photo: J + 'well-line-trench.jpg', alt: 'Trench for a well water line', blurb: 'Trenching and pipe for well and water lines, run long distances in one pass.' },
  'Tree and stump removal': { photo: J + 'debris-hauling.jpg', alt: 'Debris being loaded into a dump trailer', blurb: 'Trees, stumps and the debris they leave, removed and hauled off.' },
  'Underbrushing': { photo: J + 'skid-steer-night.jpg', alt: 'Skid steer with brush cutter on a trailer', blurb: 'Thick undergrowth cut back with a skid steer brush cutter.' },
  'Bush hogging and brush cutting': { photo: J + 'pasture-bush-hog.jpg', alt: 'Freshly bush hogged pasture', blurb: 'Overgrown pastures and fields cut back and usable again.' },
  'Pond and retention pond cleanup': { photo: J + 'excavator.jpg', alt: 'Excavator ready for pond work', blurb: 'Silt, brush and overgrowth cleared to bring ponds back to size.' },
  'Fencing': { photo: J + 'fence-build-1.jpg', alt: 'Four rail wood fence', blurb: 'Four rail wood and wire mesh fence built straight and tight.' },
  'Storm cleanup': { photo: J + 'debris-hauling.jpg', alt: 'Hauling storm debris', blurb: 'Downed trees and storm debris cleared fast. Call to get on the schedule.' },
  'Dead pits and animal burial': { photo: J + 'trash-pit-excavation.jpg', alt: 'Deep pit excavation', blurb: 'Old pits excavated and cleaned out, and dead pits handled properly.' },
};
export const serviceId = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
