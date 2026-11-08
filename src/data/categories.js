import { Building2, Home, Hotel, Store, Map, Laptop, Sofa, Car, Plug, Package } from 'lucide-react';

const text = (key, label, extra = {}) => ({ key, label, type: 'text', ...extra });
const num = (key, label, extra = {}) => ({ key, label, type: 'number', ...extra });
const select = (key, label, options, extra = {}) => ({ key, label, type: 'select', options, ...extra });

const furnishing = select('furnishing', 'Furnishing', ['Unfurnished', 'Semi-furnished', 'Fully furnished']);
const condition = select('condition', 'Condition', ['Like new', 'Good', 'Fair'], { required: true });

export const CATEGORIES = [
  {
    id: 'apartments', label: 'Apartments', group: 'property', icon: Building2,
    specFields: [num('bedrooms', 'Bedrooms (BHK)', { required: true }), num('bathrooms', 'Bathrooms'), num('area', 'Built-up area (sq ft)', { required: true }), furnishing, text('floor', 'Floor', { placeholder: 'e.g. 7 of 14' })],
  },
  {
    id: 'houses', label: 'Houses', group: 'property', icon: Home,
    specFields: [num('bedrooms', 'Bedrooms (BHK)', { required: true }), num('bathrooms', 'Bathrooms'), num('area', 'Built-up area (sq ft)', { required: true }), furnishing, text('plotSize', 'Plot size', { placeholder: 'e.g. 30x40 ft' })],
  },
  {
    id: 'villas', label: 'Villas', group: 'property', icon: Hotel,
    specFields: [num('bedrooms', 'Bedrooms (BHK)', { required: true }), num('bathrooms', 'Bathrooms'), num('area', 'Built-up area (sq ft)', { required: true }), furnishing, select('amenities', 'Community', ['Gated community', 'Standalone', 'Farm villa'])],
  },
  {
    id: 'commercial', label: 'Commercial spaces', group: 'property', icon: Store,
    specFields: [select('spaceType', 'Space type', ['Office', 'Shop', 'Showroom', 'Warehouse', 'Co-working'], { required: true }), num('area', 'Area (sq ft)', { required: true }), num('parking', 'Parking slots'), furnishing],
  },
  {
    id: 'plots', label: 'Plots', group: 'property', icon: Map,
    specFields: [num('area', 'Plot area (sq ft)', { required: true }), text('dimensions', 'Dimensions', { placeholder: 'e.g. 40x60 ft' }), text('facing', 'Facing', { placeholder: 'e.g. East' }), select('approval', 'Approval', ['BDA', 'BMRDA', 'DTCP', 'RERA', 'Panchayat'])],
  },
  {
    id: 'electronics', label: 'Electronics', group: 'item', icon: Laptop,
    specFields: [text('brand', 'Brand', { required: true }), text('model', 'Model'), text('age', 'Age / purchase year', { placeholder: 'e.g. 2024' }), condition],
  },
  {
    id: 'furniture', label: 'Furniture', group: 'item', icon: Sofa,
    specFields: [text('material', 'Material', { required: true }), text('dimensions', 'Dimensions', { placeholder: 'e.g. 220 x 160 cm' }), text('age', 'Age', { placeholder: 'e.g. 1 year' }), condition],
  },
  {
    id: 'vehicles', label: 'Vehicles', group: 'item', icon: Car,
    specFields: [text('brand', 'Make & model', { required: true }), num('year', 'Year', { required: true }), num('kmDriven', 'Kilometres driven'), select('fuel', 'Fuel', ['Petrol', 'Diesel', 'Electric', 'CNG']), select('transmission', 'Transmission', ['Manual', 'Automatic'])],
  },
  {
    id: 'appliances', label: 'Appliances', group: 'item', icon: Plug,
    specFields: [text('brand', 'Brand', { required: true }), text('capacity', 'Capacity / size', { placeholder: 'e.g. 7 kg, 1.5 ton' }), text('warranty', 'Warranty left', { placeholder: 'e.g. 8 months' }), condition],
  },
  {
    id: 'other', label: 'Other products', group: 'item', icon: Package,
    specFields: [text('brand', 'Brand'), text('age', 'Age', { placeholder: 'e.g. 6 months' }), condition],
  },
];

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
export const PROPERTY_CATEGORIES = CATEGORIES.filter((c) => c.group === 'property');
export const ITEM_CATEGORIES = CATEGORIES.filter((c) => c.group === 'item');

export const CITIES = ['Bengaluru', 'Mumbai', 'Delhi NCR', 'Hyderabad', 'Pune', 'Chennai', 'Mysuru'];
export const RENT_PERIODS = [
  { value: 'day', label: 'Per day' },
  { value: 'week', label: 'Per week' },
  { value: 'month', label: 'Per month' },
];

/** Human labels for spec keys that are not covered by a form field label. */
export const SPEC_LABELS = {
  bedrooms: 'Bedrooms', bathrooms: 'Bathrooms', area: 'Area', furnishing: 'Furnishing', floor: 'Floor', plotSize: 'Plot size',
  amenities: 'Community', spaceType: 'Space type', parking: 'Parking', dimensions: 'Dimensions', facing: 'Facing', approval: 'Approval',
  brand: 'Brand', model: 'Model', age: 'Age', condition: 'Condition', material: 'Material', year: 'Year', kmDriven: 'Driven',
  fuel: 'Fuel', transmission: 'Transmission', capacity: 'Capacity', warranty: 'Warranty',
};

const SPEC_UNITS = { area: ' sq ft', kmDriven: ' km', parking: ' slots' };
export const formatSpec = (key, value) => {
  const v = String(value);
  return /sq ?ft|km|slot/i.test(v) ? v : `${v}${SPEC_UNITS[key] || ''}`;
};
