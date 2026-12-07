// Public Maps listing matched to clinic phone and locality on 2 Dec 2026.
// This is a snapshot, not a live feed. Update after checking the listing.
export const google = {
  placeId: 'ChIJHS3ySF-j1jsRnkbLZUU2nXM',
  rating: 5.0,
  count: 1,
  checked: '2 December 2026',
};
export const mapQuery = 'Shree Homeo Clinic, Kathora Rd, near Shree Gajannan Temple, Siddhivinayak Nagar, Amravati, Maharashtra 444604, India';
export const googleProfile = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}&query_place_id=${google.placeId}`;
export const googleDirections = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}&destination_place_id=${google.placeId}`;
export const googleReviewLink = `https://search.google.com/local/writereview?placeid=${google.placeId}`;
export const googleEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=16&output=embed`;
// Add only genuine, consented videos from THIS clinic. No sample testimonials.
// Example shape: {id:'visit-1', title:'Patient experience', src:'/reviews/visit-1.mp4', poster:'/reviews/visit-1.webp'}
export const reviewClips = [];

