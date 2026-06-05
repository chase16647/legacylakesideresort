// Central site data — edit contact info, nav, and accommodations here.

export const site = {
  name: 'Legacy Lakeside Resort',
  tagline: 'Where family traditions and memories are made.',
  motto: 'Come in as guests. Leave as family.',
  phone: '218-321-3150',
  phoneHref: 'tel:+12183213150',
  email: 'info@legacylakesideresort.com',
  address: {
    street: '13297 Inspiration Trail',
    city: 'Clitherall',
    state: 'MN',
    zip: '56524',
  },
  // Third-party booking platform (HolidayFuture)
  bookingUrl: 'https://58177_1.holidayfuture.com/search?numberOfGuests=1',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Accommodations', href: '/accommodations' },
  { label: 'Resort Rules', href: '/resort-rules' },
  { label: 'Resort Map', href: '/resort-map' },
  { label: 'Contact', href: '/contact' },
];

export const accommodations = [
  {
    slug: 'northern-loon-hideaway',
    name: 'Northern Loon Hideaway',
    image: '/images/northern-loon-hideaway.jpg',
    sleeps: 5,
    short: 'Comfortable studio-style rooms surrounded by nature and lake views.',
    description:
      'Escape to the Northern Loon Hideaway where you will find comfortable studio-style rooms surrounded by nature and lake views. Each room conveniently sleeps 5 with a queen-size bed and a twin/full bunk bed. There is also a dinette table with seating for 4, as well as a sofa, plus access to a community bathroom.',
    beds: ['1 queen bed', '1 bunk bed (twin/full)'],
    amenities:
      'bed linens, coffee maker + filters, mini-fridge, toaster, toilet paper, outdoor charcoal grills, picnic tables. *firewood available for purchase',
    bring:
      'bath towels, beach towels, charcoal & lighter for the grills, paper products (plates, cups, utensils, etc.), toiletries, trash bags, flashlights, camping chairs, cooler, ice, etc.',
  },
  {
    slug: 'the-cottages',
    name: 'The Cottages',
    image: '/images/cottages.jpg',
    sleeps: 4,
    short: "Cozy studio cottages in the heart of the resort — ideal for a couple's getaway.",
    description:
      "The Cottages are located in the middle of the resort with easy access to all on-site activities — perfect for a couple's getaway or family adventure. Each studio-style cottage sleeps 4 with a queen-size bed and a pull-out sofa bed. Included is a dinette table for 2 and a private bathroom with shower.",
    beds: ['1 queen bed', '1 pull-out sofa bed'],
    amenities:
      'bed linens, coffee maker + filters, refrigerator, toaster, toilet paper, outdoor charcoal grills, picnic tables. *firewood available for purchase',
    bring:
      'bath towels, beach towels, charcoal & lighter for the grills, paper products, toiletries, trash bags, flashlights, camping chairs, cooler, ice, etc.',
  },
  {
    slug: 'sunfish-cabin',
    name: 'The Sunfish Cabin',
    image: '/images/sunfish-cabin.jpg',
    sleeps: 5,
    short: 'A charming one-bedroom cabin with a full kitchen and private bath.',
    description:
      "The Sunfish Cabin offers 1 bedroom and a private bathroom with shower. The living area has a sofa bed and a dinette table for 4. You'll enjoy a full-size kitchen stocked with basic kitchen supplies.",
    beds: ['Bedroom: 1 queen bed', 'Living area: pull-out sofa'],
    amenities:
      'bed linens, bath towels, coffee maker + filters, refrigerator, toaster, toilet paper, outdoor charcoal grills, picnic tables. *firewood available for purchase',
    bring:
      'beach towels, charcoal & lighter for the grills, paper products, toiletries, trash bags, flashlights, camping chairs, cooler, ice, etc.',
  },
  {
    slug: 'walleye-cabin',
    name: 'The Walleye Cabin',
    image: '/images/walleye-cabin.jpg',
    sleeps: 4,
    short: 'A comfortable two-bedroom cabin with full kitchen, perfect for small families.',
    description:
      'The Walleye Cabin offers 2 bedrooms and a private bathroom with shower that is accessible through the 2nd bedroom. The cabin comfortably sleeps 4. The open living area has a sofa, a dinette table for 4, and a full-size kitchen stocked with basic kitchen supplies.',
    beds: ['Bedroom 1: queen bed', 'Bedroom 2: twin/twin bunk bed'],
    amenities:
      'bed linens, bath towels, coffee maker + filters, refrigerator, toaster, toilet paper, outdoor charcoal grills, picnic tables. *firewood available for purchase',
    bring:
      'beach towels, charcoal & lighter for the grills, paper products, toiletries, trash bags, flashlights, camping chairs, cooler, ice, etc.',
  },
  {
    slug: 'bass-cabin',
    name: 'The Bass Cabin',
    image: '/images/bass-cabin.jpg',
    sleeps: 7,
    short: 'A spacious three-bedroom cabin that comfortably sleeps seven.',
    description:
      'The Bass Cabin offers 3 bedrooms and a private bathroom with shower that is accessible through the 3rd bedroom. The cabin sleeps 7 people comfortably. The living area has a sofa, a dinette table for 6, and a full-size kitchen stocked with basic kitchen supplies.',
    beds: ['Bedroom 1: queen bed', 'Bedroom 2: twin/full bunk bed', 'Bedroom 3: twin/twin bunk bed'],
    amenities:
      'bed linens, bath towels, coffee maker + filters, refrigerator, toaster, toilet paper, outdoor charcoal grills, picnic tables. *firewood available for purchase',
    bring:
      'beach towels, charcoal & lighter for the grills, paper products, toiletries, trash bags, flashlights, camping chairs, cooler, ice, etc.',
  },
  {
    slug: 'north-star-cabin',
    name: 'The North Star Cabin',
    image: '/images/outside-view.jpg',
    sleeps: 12,
    short: 'Tucked away among mature trees — your own private slice of paradise.',
    description:
      "The North Star Cabin is tucked away from the main part of the resort and surrounded by mature trees for privacy — perfect for a family or group getaway in your own slice of paradise. Inside you'll find a large open bunk room that comfortably sleeps 12, along with a full-size kitchen stocked with basic kitchen supplies.",
    beds: ['5 bunk beds total', '3 twin/full bunk beds', '2 twin/twin bunk beds'],
    amenities:
      'bed linens, coffee maker + filters, refrigerator, toaster, toilet paper, outdoor charcoal grills, picnic tables. *firewood available for purchase',
    bring:
      'bath towels, beach towels, charcoal & lighter for the grills, paper products, toiletries, trash bags, flashlights, camping chairs, cooler, ice, etc.',
  },
];
