/* MENRO Productions — every swappable value lives here.
   Anything with `todo` set shows a "Needs change" tag on the site. */
window.MENRO = {
  descriptor: 'A creative studio by Prowess Technologies',

  whatsapp: {
    number: '94771611979',
    display: '+94 77 161 1979',
    message: 'Hi Menro, I would like to talk about a project.'
  },

  /* null shows a "Needs change" tag wherever it is used. */
  email: 'info@menroproductions.com',

  /* A null url shows the name with a "Needs change" tag. */
  socials: [
    { name: 'Instagram', url: 'https://www.instagram.com/menroproductions' },
    { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61595885525235' },
    { name: 'LinkedIn', url: null },
    { name: 'TikTok', url: 'https://www.tiktok.com/@menroproductions' },
    { name: 'YouTube', url: 'https://youtube.com/@menroproductions' }
  ],

  /* Main menu. The logo links to Home, so there is no Home item. */
  nav: [
    { label: 'Work', href: 'work.html' },
    { label: 'Services', href: 'services.html' },
    { label: 'Blog', href: 'blog.html' },
    { label: 'About', href: 'about.html' },
    { label: 'Contact', href: 'contact.html' }
  ],

  /* Industry filter chips on Work. Every photo and video has one of these.
     A chip only appears when at least one item uses it. Colours are muted, never red. */
  industries: {
    Fashion: '#c4a15e',
    Hospitality: '#5f9e98',
    FMCG: '#7a9e62',
    Corporate: '#6487b0',
    Events: '#8d7bb4',
    Jewellery: '#c99aac'
  },

  /* YouTube videos shown in Work > Videography. `featured` ones also show on Home. */
  videos: [
    { id: 'FVLcJKJLhh8', client: 'AK', tag: 'Reel', industry: 'Fashion', featured: true },
    { id: '2U2KdHQh3As', client: 'AK', tag: 'Reel', industry: 'Fashion', featured: true },
    { id: 'MezPOnwWX9M', client: 'AK', tag: 'Reel', industry: 'Fashion', featured: true },
    { id: 'q5nzHRot_G8', client: 'AK', tag: 'Reel', industry: 'Fashion', featured: true },
    { id: 'L8Bh94-YQF4', client: 'AK', tag: 'Reel', industry: 'Fashion' },
    { id: 'xNCm1uTBpFQ', client: 'AK', tag: 'Reel', industry: 'Fashion' },
    { id: 'esMc5B1K61s', client: 'AK', tag: 'Reel', industry: 'Fashion' },
    { id: '9oPafsuWh_c', client: 'AK', tag: 'Reel', industry: 'Fashion' },
    { id: 'o7b1dWpWbA4', client: 'Menro', tag: 'Promo', industry: 'Fashion', title: "Got a collection worth showcasing? Let's make it stand out." },
    { id: '1B5DBKRG_DU', client: 'Menro', tag: 'Promo', industry: 'Events', title: 'Make Your Festivities a Little More Memorable.' }
  ],

  /* Photos shown in Work > Photography and Work > All.
     Put the files in assets/img/work/ and add one entry per photo, for example:
     { src: 'assets/img/work/ak-origin-01.jpg', alt: 'Describe the photo', client: 'AK', industry: 'Fashion' }
     While this list is empty, the page shows placeholders with a "Needs change" tag. */
  photos: [
    { src: 'assets/img/work/fashion-ak-origin-01.jpg', alt: 'Rider in a full-face helmet and black AK print shirt on a white motorbike', client: 'AK', industry: 'Fashion' },
    { src: 'assets/img/work/fashion-ak-origin-02.jpg', alt: 'Rider in a helmet and black AK print shirt pulling on riding gloves', client: 'AK', industry: 'Fashion' },
    { src: 'assets/img/work/fashion-ak-origin-03.jpg', alt: 'Man in a black BTR shirt, seen from behind, seated on a white Yamaha motorbike', client: 'AK', industry: 'Fashion' },
    { src: 'assets/img/work/fashion-ak-origin-04.jpg', alt: 'Back of a white AK shirt with a BMW M4 Competition print', client: 'AK', industry: 'Fashion' },
    { src: 'assets/img/work/fashion-ak-origin-05.jpg', alt: 'White AK shirt with a BMW M4 print laid over a motorbike', client: 'AK', industry: 'Fashion' },
    { src: 'assets/img/work/fashion-ak-origin-06.jpg', alt: 'Close-up of the AK logo on a white shirt sleeve', client: 'AK', industry: 'Fashion' },
    { src: 'assets/img/work/fashion-ak-origin-07.jpg', alt: 'Man in a black AK shirt with script lettering down the back, beside a Mercedes G-Class', client: 'AK', industry: 'Fashion' },
    { src: 'assets/img/work/fashion-ak-origin-08.jpg', alt: 'Model in a black BTR shirt sitting on the front of a Mercedes G-Class', client: 'AK', industry: 'Fashion' },
    { src: 'assets/img/work/fashion-ak-origin-10.jpg', alt: 'Model in a black BTR shirt crouching in low light', client: 'AK', industry: 'Fashion' },
    { src: 'assets/img/work/fashion-ak-origin-11.jpg', alt: 'Rider in a helmet and red AK Ducati shirt beside a motorbike', client: 'AK', industry: 'Fashion' },
    { src: 'assets/img/work/fashion-ak-origin-12.jpg', alt: 'Close-up of a red AK Ducati shirt worn by a rider in a helmet', client: 'AK', industry: 'Fashion' },
    { src: 'assets/img/work/fashion-ak-origin-13.jpg', alt: 'Model in a red AK Ducati shirt leaning on a Mercedes G-Class', client: 'AK', industry: 'Fashion' },
    { src: 'assets/img/work/fashion-ak-origin-14.jpg', alt: 'Black AK No. 03 shirt with a gold print, worn with a chain in low light', client: 'AK', industry: 'Fashion' },
    { src: 'assets/img/work/fashion-ak-origin-15.jpg', alt: 'Rider in a navy AK shirt on a white motorbike', client: 'AK', industry: 'Fashion' },
    { src: 'assets/img/work/fashion-ak-origin-16.jpg', alt: 'Model in a beige AK No. 03 shirt on a white Yamaha motorbike', client: 'AK', industry: 'Fashion' }
  ],

  /* Home > Trusted by. Logos live in assets/img/brand-logos/ (white on transparent, PNG or SVG).
     To add a brand: drop the logo file in that folder and add one line here.
     logo: null, or a missing file, shows the brand name as text. url: null means no link. */
  brands: [
    { name: 'MAM', logo: 'assets/img/brand-logos/MAM Fashion Mart.png', url: null },
    { name: 'AK', logo: 'assets/img/brand-logos/AK.png', url: null },
    { name: 'Sirasa', logo: 'assets/img/brand-logos/Sirasa.png', url: null },
    { name: 'MyCargo', logo: 'assets/img/brand-logos/MyCargo.png', url: null },
    { name: 'Inex', logo: 'assets/img/brand-logos/Inex.png', url: null },
    { name: 'Food Mantra', logo: 'assets/img/brand-logos/Food Mantra.png', url: null },
    { name: 'Detail X', logo: 'assets/img/brand-logos/Detail X.png', url: null },
    { name: 'Winsor', logo: 'assets/img/brand-logos/Winsor.png', url: null }
  ],

  services: [
    { id: 'commercial-brand-films', name: 'Commercial & Brand Films', line: 'Concepts built to be seen, not skipped.',
      text: 'Brand films, commercials and campaign films, taken from concept to final cut by one team.' },
    { id: 'photography', name: 'Photography', line: 'Still frames with the same intent as motion.',
      text: 'Product, fashion and general photography for campaigns, catalogues and content.' },
    { id: 'fashion-lifestyle', name: 'Fashion & Lifestyle Production', line: "Campaigns that carry a brand's whole mood.",
      text: 'Photo and video production for clothing and lifestyle brands, from lookbooks to reels.' },
    { id: 'product-fmcg', name: 'Product & FMCG Production', line: 'The shelf, reimagined for the screen.',
      text: 'Product photography and film for packaged goods and product brands.' },
    { id: 'corporate-hospitality', name: 'Corporate & Hospitality Production', line: 'Spaces and brands, shown as they feel.',
      text: 'Photo and video for companies, restaurants and hospitality businesses, including event coverage.' },
    { id: 'social-content', name: 'Social Media Content Production', line: 'Built for the scroll, not against it.',
      text: 'Reels, short-form videos and social content, shot and edited for the feed.' }
  ],

  capabilities: [
    { group: 'Production and visual content', items: ['Brand films', 'Commercial video production and commercials', 'Product photography', 'Fashion photography', 'General photography', 'Videography', 'Event coverage', 'Social media content production', 'Reels and short-form videos', 'Drone cinematography'] },
    { group: 'Creative development', items: ['Creative direction', 'Concept development', 'Advertising campaigns'] },
    { group: 'Design and brand', items: ['Graphic design', 'Branding'] },
    { group: 'Post-production', items: ['Post-production', 'Video editing', 'Motion graphics'] }
  ],

  focusAreas: ['Fashion', 'Hospitality', 'FMCG', 'Corporate', 'Events', 'Jewellery', 'Campaigns'],

  /* Candidate stages from the brief. Not confirmed by the team yet. */
  process: ['Briefing', 'Concept development', 'Pre-production', 'Production', 'Post-production', 'Review', 'Final delivery'],

  /* Prices and inclusions not supplied yet: null shows a "Needs change" tag. */
  packages: [
    { name: 'Bronze', price: null, includes: null },
    { name: 'Silver', price: null, includes: null },
    { name: 'Platinum', price: null, includes: null },
    { name: 'Shoot by the hour', price: null, includes: 'Studio included. RAW files only.' }
  ],

  retainer: {
    price: 'LKR 50,000',
    saving: 'Saves LKR 20,000 every month compared with booking shoot by shoot.',
    includes: ['2 shoots per month', 'Up to 20 outfits', 'Up to 60 edited photos', '5 basic reels', 'Post and story crops, with your logo on every photo', 'Delivered in 5 working days']
  },

  /* Names, bios and portraits not supplied yet. */
  team: [
    { role: 'Director of Photography' },
    { role: 'Creative Director' },
    { role: 'Production Manager' },
    { role: 'Producer' },
    { role: 'Assistant' }
  ]
};
