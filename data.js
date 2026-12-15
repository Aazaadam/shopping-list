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
  { id: 'lidl-nl',  name: 'Lidl Netherlands' },
  { id: 'lidl-de',  name: 'Lidl Germany' },
  { id: 'ah',       name: 'Albert Heijn' },
  { id: 'jumbo',    name: 'Jumbo' },
  { id: 'aldi-nl',  name: 'Aldi Netherlands' },
  { id: 'aldi-de',  name: 'Aldi Germany' },
  { id: 'kruidvat', name: 'Kruidvat' },
  { id: 'etos',     name: 'Etos' },
  { id: 'dm-de',    name: 'dm Germany' },
  { id: 'amazon',   name: 'Amazon' },
  { id: 'other',    name: 'Other store' },
];
