/* MENRO Productions — every swappable value lives here.
   A value left as null shows a "Needs change" tag on the site until it is filled in. */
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

  /* Banner photo behind the title on these pages. To give a page its own photo, change its line.
     jpg is required; webp is optional (a smaller copy of the same photo; delete it from the line if there is none).
     Use a landscape photo about 2400px wide, under 400 KB. */
  banners: {
    services: { jpg: 'assets/img/cover-default.jpg', webp: 'assets/img/cover-default.webp' },
    blog:     { jpg: 'assets/img/cover-default.jpg', webp: 'assets/img/cover-default.webp' },
    about:    { jpg: 'assets/img/cover-default.jpg', webp: 'assets/img/cover-default.webp' },
    contact:  { jpg: 'assets/img/cover-default.jpg', webp: 'assets/img/cover-default.webp' }
  },

  /* Main menu. The logo links to Home, so there is no Home item. */
  nav: [
    { label: 'Work', href: 'work.html' },
    { label: 'Services', href: 'services.html' },
    { label: 'Blog', href: 'blog.html' },
    { label: 'About', href: 'about.html' },
    { label: 'Contact', href: 'contact.html' }
  ],

  /* Industry filter chips on Work. Every photo and video has one of these.
     A chip only appears when at least one item uses it.
     Text on these colours is always black (#000000): every one is 7:1 contrast or better. */
  industries: {
    Fashion: '#EE8FF5',
    Hospitality: '#B5DEDB',
    FMCG: '#8EC5FF',
    Corporate: '#00A97F',
    Events: '#FF6B35',
    Jewellery: '#E2B84A'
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
    { id: '1B5DBKRG_DU', client: 'Menro', tag: 'Promo', industry: 'Events', title: 'Make Your Festivities a Little More Memorable.' },

    /* Added 2026-11-26 from the YouTube channel (Shorts). Not featured. */
    // Needs change: confirm client and industry (Menro promo cut from Winsor watch footage; watches could be Fashion or Jewellery)
    { id: 'P8L1jx5Tlbc', client: 'Menro', tag: 'Promo', industry: null, title: 'Make your brand impossible to overlook.' },
    // Needs change: confirm client and industry (Menro promo, appears to be Winsor watch footage)
    { id: 'N982nhMSoCA', client: 'Menro', tag: 'Promo', industry: null, title: 'Make your brand impossible to overlook.' },
    // Needs change: confirm client and industry (Menro promo cut from Winsor watch footage)
    { id: '8krKuoo34wE', client: 'Menro', tag: 'Promo', industry: null, title: 'Make your brand impossible to overlook.' },
    // Needs change: confirm client and industry (street vendor selling beads and necklaces, no brand visible)
    { id: 'UxF-PsMzTGo', client: 'Menro', tag: 'Promo', industry: null, title: 'Make your brand impossible to overlook.' },
    // Needs change: confirm client and industry (Inex Construction, Wasana Cabana project; construction is not in the industry list)
    { id: 'kpinjRPxdIM', client: 'Inex', tag: 'Reel', industry: null },
    // Needs change: confirm client and industry (Inex; construction is not in the industry list)
    { id: '39hArpwjJRw', client: 'Inex', tag: 'Reel', industry: null },
    // Needs change: confirm client and industry (Inex; construction is not in the industry list)
    { id: 'UUHOipGOx_k', client: 'Inex', tag: 'Reel', industry: null },
    // Needs change: confirm client (Menro promo cut from MAM Fashion Mart footage)
    { id: 'xL0hM7gWsAg', client: 'Menro', tag: 'Promo', industry: 'Fashion', title: "Want your collection to look this good? Let's make it happen." },
    // Needs change: confirm client (Menro promo cut from MAM Fashion Mart footage)
    { id: 'nK8im1RkRTk', client: 'Menro', tag: 'Promo', industry: 'Fashion', title: "Got a product worth revealing? Let's make its entrance unforgettable." }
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

  /* Candidate stages from the brief. Not confirmed by the team yet. */
  process: ['Briefing', 'Concept development', 'Pre-production', 'Production', 'Post-production', 'Review', 'Final delivery'],

  /* ===== Services > Fashion photography pricing (from the Fashion Photography Rate Card) =====
     Shown on the Services page in this order: packages, hourly studio sessions, add-ons, monthly retainer.
     Every "Book now" button opens WhatsApp with its message pre-filled. */

  /* Photography packages: one card each.
     key     = the lines shown on the card
     details = the lines inside "See full details"
     A price ending in * points to packagesNote. popular: true adds the "Most popular" badge and red border. */
  packages: [
    {
      name: 'Bronze', price: 'LKR 30,000*',
      message: "Hi Menro, I'd like to book the Bronze package.",
      key: [
        ['Shoot time', 'Up to 2 hours'],
        ['Outfits / SKUs', 'Up to 10'],
        ['Edited photos', '30 (3 per outfit)'],
        ['Delivery', '7 working days']
      ],
      details: [
        ['Editing', 'Basic'],
        ['Lighting', '1-light setup'],
        ['Logo placement', 'Included'],
        ['Social media cropping', 'Included'],
        ['Live monitoring (iPad)', 'Not included'],
        ['Basic reel', 'Not included'],
        ['Extra outfit', 'LKR 1,500'],
        ['Extra hour', 'LKR 10,000']
      ]
    },
    {
      name: 'Silver', price: 'LKR 45,000*', popular: true,
      message: "Hi Menro, I'd like to book the Silver package.",
      key: [
        ['Shoot time', 'Up to 3 hours'],
        ['Outfits / SKUs', 'Up to 15'],
        ['Edited photos', '60 (4 per outfit)'],
        ['Delivery', '5 working days']
      ],
      details: [
        ['Editing', 'Basic'],
        ['Lighting', '1-light setup'],
        ['Logo placement', 'Included'],
        ['Social media cropping', 'Included'],
        ['Live monitoring (iPad)', 'Not included'],
        ['Basic reel', 'Not included'],
        ['Extra outfit', 'LKR 2,000'],
        ['Extra hour', 'LKR 12,000']
      ]
    },
    {
      name: 'Platinum', price: 'LKR 65,000*',
      message: "Hi Menro, I'd like to book the Platinum package.",
      key: [
        ['Shoot time', 'Up to 4 hours'],
        ['Outfits / SKUs', 'Up to 20'],
        ['Edited photos', '80 (4 per outfit)'],
        ['Delivery', '5 working days']
      ],
      details: [
        ['Editing', 'Basic + 10 retouched'],
        ['Lighting', '2-light setup'],
        ['Logo placement', 'Included'],
        ['Social media cropping', 'Included'],
        ['Live monitoring (iPad)', 'Included'],
        ['Basic reel', '3-4 outfits'],
        ['Extra outfit', 'LKR 2,000'],
        ['Extra hour', 'LKR 12,000']
      ]
    }
  ],
  packagesNote: '*Studio rental is charged separately. Packages include edited photos only; RAW files are available as an add-on. Outdoor shoots are quoted on request. T&C apply.',

  /* Hourly studio sessions: one card each */
  hourly: {
    intro: 'Full studio setup with crew. You get every RAW file; editing is optional.',
    sessions: [
      {
        name: 'Half day', hours: '4 hours', price: 'LKR 65,000',
        text: 'Camera, studio lights, photographer + assistant, live monitoring.',
        message: "Hi Menro, I'd like to book a half day studio session."
      },
      {
        name: 'Full day', hours: '8 hours', price: 'LKR 115,000',
        text: 'Same setup as half day.',
        message: "Hi Menro, I'd like to book a full day studio session."
      }
    ],
    extra: 'Additional hour: LKR 15,000 / hour. All RAW files included, sent to your drive link after final payment.',
    note: '*T&C apply.'
  },

  /* Add-ons: name, what it is, price */
  addOns: [
    { name: 'Basic video', text: 'Short basic video per outfit', price: 'LKR 2,000 / video' },
    { name: 'Basic editing', text: 'Colour correction, cropping + logo placement (hourly sessions)', price: 'LKR 150 / image' },
    { name: 'Retouching', text: 'Detailed retouching per photo', price: 'LKR 350 / image' },
    { name: 'RAW files', text: 'For packages (already included in hourly sessions)', price: 'On request' },
    { name: 'Transport', text: 'Shoots outside the studio', price: 'On request' },
    { name: 'Rush delivery', text: 'Faster than the standard delivery time', price: 'On request' }
  ],

  /* Monthly retainer: the last pricing section */
  retainer: {
    line: 'More shoots. Less spend. Our best-value fashion photography package.',
    figures: [
      ['2', 'Shoots per month'],
      ['20', 'Outfits (up to)'],
      ['60', 'Edited photos (up to)'],
      ['5', 'Basic reels']
    ],
    points: ['Post and story crops, with your logo on every photo', 'Delivered in 5 working days'],
    priceLabel: 'Starting from',
    price: 'LKR 69,000',
    saving: 'Save LKR 20,000 every month compared with booking shoot by shoot.',
    note: '*T&C apply.',
    message: "Hi Menro, I'd like to book the monthly fashion photography package."
  },

  /* About > The team, shown in this order. Write roles in full (no abbreviations).
     To add a portrait, set photo to a file path, e.g. 'assets/img/team/mazahir-mahboob.jpg' (portrait, 4:5).
     While photo is null the card shows a placeholder with a "Needs change" tag. */
  team: [
    { name: 'Mazahir Mahboob', role: 'Producer', photo: null },
    { name: 'Mazahim Mahboob', role: 'Production Manager', photo: null },
    { name: 'Akila Madawa', role: 'Director of Photography', photo: null },
    { name: 'Aashif Musheer', role: 'Creative Director', photo: null },
    { name: 'Mohammed Saabith', role: 'Assistant', photo: null }
  ]
};
