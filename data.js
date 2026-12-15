// Fixed app data: the default categories and the store list.
// Your own products and purchases are not in this file: they live in your private Google Sheet
// and in the phone's storage.

const CATEGORIES = [
  { id: 'fruit',    name: 'Fruit and vegetables',      icon: 'apple',  col: 's3' },
  { id: 'meat',     name: 'Meat and fish',             icon: 'fish',   col: 's2' },
  { id: 'dairy',    name: 'Dairy and eggs',            icon: 'egg',    col: 's1' },
  { id: 'bread',    name: 'Bread and breakfast',       icon: 'bread',  col: 's4' },
  { id: 'pantry',   name: 'Pantry',                    icon: 'box',    col: 's6' },
  { id: 'frozen',   name: 'Frozen',                    icon: 'snow',   col: 's0' },
  { id: 'drinks',   name: 'Drinks',                    icon: 'cup',    col: 's8' },
  { id: 'snacks',   name: 'Snacks',                    icon: 'cookie', col: 's0' },
  { id: 'cleaning', name: 'Cleaning and household',    icon: 'spray',  col: 's7' },
  { id: 'care',     name: 'Personal care and health',  icon: 'care',   col: 's5' },
  { id: 'persian',  name: 'Persian food',              icon: 'bowl',   col: 's0' },
  { id: 'other',    name: 'Other',                     icon: 'basket', col: 's0' },
];

const STORES = [
  // logo: file in icons/stores; flag: shown on the logo for stores in more than one country.
  { id: 'lidl-nl',  name: 'Lidl Netherlands', logo: 'lidl',     flag: 'nl' },
  { id: 'lidl-de',  name: 'Lidl Germany',     logo: 'lidl',     flag: 'de' },
  { id: 'ah',       name: 'Albert Heijn',     logo: 'ah' },
  { id: 'jumbo',    name: 'Jumbo',            logo: 'jumbo' },
  { id: 'aldi-nl',  name: 'Aldi Netherlands', logo: 'aldi',     flag: 'nl' },
  { id: 'aldi-de',  name: 'Aldi Germany',     logo: 'aldi',     flag: 'de' },
  { id: 'kruidvat', name: 'Kruidvat',         logo: 'kruidvat' },
  { id: 'etos',     name: 'Etos',             logo: 'etos' },
  { id: 'dm-de',    name: 'dm Germany',       logo: 'dm',       flag: 'de' },
  { id: 'amazon',   name: 'Amazon',           logo: 'amazon' },
  { id: 'other',    name: 'Other store' },
];
