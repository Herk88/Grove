
import React from 'react';
import { PricingItem, FAQ, LocationInfo } from './types';

export const PHONE_NUMBER = "305-567-9007";

// Service Areas per real data
export const SERVICE_ZIPS = [
  '33133', // Coconut Grove
  '33134', // Coral Gables
  '33146', // Coral Gables / University
  '33129', // Brickell
  '33130', // Brickell / Downtown
  '33131', // Brickell
  '33143', // South Miami
  '33156', // Pinecrest
  '33139', // Miami Beach
  '33126', // Airport Area
  '33156'  // Dadeland area
];

export const SERVICE_AREA_NAMES = [
  "Coral Gables",
  "Coconut Grove",
  "Downtown Miami",
  "Brickell",
  "Miami Beach",
  "Dadeland"
];

// High Resolution Image Assets
// Updated with verified working URLs
export const SITE_IMAGES = {
  // B&W Sketch Aesthetic: High contrast architectural drawing style
  sketch_storefront: "https://images.unsplash.com/photo-1541363111435-5c1b7d867904?q=80&w=2000&auto=format&fit=crop&saturation=-100", 
  
  // Wedding/Interior: Detail of white lace/fabric (Reliable URL)
  wedding_box: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1000&auto=format&fit=crop", 
  
  // Exterior: Real Storefront Facade (User Provided)
  storefront_real: "https://irp-cdn.multiscreensite.com/a5514d1c/dms3rep/multi/old.jpg",
  
  // Brickell Area: Skyline/Modern Miami Vibes for Hero Background
  brickell_skyline: "https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?q=80&w=2000&auto=format&fit=crop",

  // Real Finished Product (Clean Shirt) - Replaces generic racks
  real_shirt_detail: "https://s3-media0.fl.yelpcdn.com/bphoto/VAew1h-kjWDbi5BeieA57Q/o.jpg",

  // Real Shop Interior (Counter/Machinery) - For Parallax
  real_shop_interior: "https://s3-media0.fl.yelpcdn.com/bphoto/9_jWngEBQebZZV-3o1hn4w/o.jpg"
};

// Matched exactly to the Blue Sign image provided
export const PRICING_DATA: PricingItem[] = [
  { name: 'Drycleaning Deluxe', price: 'Premium', category: 'Dry Clean' },
  { name: 'Complete Laundry Service', price: 'Full Care', category: 'Laundry' },
  { name: 'Wedding Gowns', price: 'Heirloomed', category: 'Dry Clean' },
  { name: 'Suede & Leather', price: 'Cleaning', category: 'Dry Clean' },
  { name: 'Pick-up & Delivery', price: 'Available', category: 'Laundry' },
  { name: 'Alterations', price: 'Expert', category: 'Dry Clean' },
];

export const FAQS: FAQ[] = [
  { question: "Is Same Day Service available?", answer: "Yes, exactly as stated on our signage: Same Day Service is available for most garments dropped off in the morning." },
  { question: "What does 'Wedding Gowns Heirloomed' mean?", answer: "It refers to our museum-quality preservation process where gowns are cleaned, treated, and sealed in an archival box to prevent yellowing." },
  { question: "Where was the sketch from?", answer: "The sketch depicts our original art deco storefront. We have been established since 1948 and maintain that heritage of quality today." },
];

export const LOCATIONS: LocationInfo[] = [
  {
    name: "Main Plant",
    address: "Heart of Coral Gables, Miami, FL",
    phone: "305-567-9007",
    hours: "Mon-Fri: 7:30AM - 6:30PM, Sat: 8:00AM - 5:00PM"
  }
];

export const ICONS = {
  Truck: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
    </svg>
  ),
  Check: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
    </svg>
  ),
  Phone: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  ),
  Calendar: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  Clock: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
};
