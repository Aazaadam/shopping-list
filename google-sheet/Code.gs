/**
 * Shopping list ↔ Google Sheet bridge.
 *
 * Paste this into the sheet's Extensions → Apps Script, then Deploy → New deployment →
 * Web app, "Execute as: Me", "Who has access: Anyone". Copy the web app link into the app
 * (History → Google Sheet → Connect). Keep that link private: anyone who has it can read and
 * change this sheet.
 *
 * The sheet has five tabs. You can read and analyse them freely; the app rewrites
 * Categories, Products, Purchases, My stores and Settings every time something changes.
 * My stores holds the stores you added yourself in the app (name, country, logo colour).
 */

const TABLES = {
  Categories: [['id', 'ID'], ['name', 'Name'], ['icon', 'Icon'], ['col', 'Colour']],
  Products: [['id', 'ID'], ['name', 'Name'], ['cat', 'Category ID'], ['k', 'Times added'], ['listed', 'On list'],
    ['c', 'Count'], ['s', 'Size'], ['u', 'Unit']],
  Purchases: [['id', 'ID'], ['date', 'Date'], ['store', 'Store'], ['itemId', 'Product ID'], ['name', 'Product'],
    ['cat', 'Category ID'], ['count', 'Count'], ['size', 'Size'], ['unit', 'Unit'], ['price', 'Price (€)'],
    ['unitPrice', 'Unit price (€)']],
  'My stores': [['id', 'ID'], ['name', 'Name'], ['country', 'Country'], ['color', 'Logo colour']],
};

function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) || 'load';
    if (action !== 'load') return json({ ok: false, error: 'unknown action' });
    return json({ ok: true, state: readState() });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const body = JSON.parse(e.postData.contents);
    if (body.action !== 'save' || !body.state) return json({ ok: false, error: 'unknown action' });
    writeState(body.state);
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function readState() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const state = { cats: readTable(ss, 'Categories'), items: readTable(ss, 'Products'), log: readTable(ss, 'Purchases'),
    stores: readTable(ss, 'My stores') };
  const settings = sheet(ss, 'Settings').getDataRange().getValues();
  settings.slice(1).forEach(row => {
    if (row[0] === 'store') state.store = String(row[1]);
    if (row[0] === 'nextId') state.nextId = Number(row[1]);
    if (row[0] === 'updatedAt') state.updatedAt = Number(row[1]);
  });
  return state;
}

function writeState(state) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  writeTable(ss, 'Categories', state.cats || []);
  writeTable(ss, 'Products', state.items || []);
  writeTable(ss, 'Purchases', state.log || []);
  writeTable(ss, 'My stores', state.stores || []);
  const s = sheet(ss, 'Settings');
  s.clearContents();
  s.getRange(1, 1, 4, 2).setValues([
    ['Key', 'Value'], ['store', state.store || ''], ['nextId', state.nextId || 1], ['updatedAt', state.updatedAt || 0],
  ]);
}

function readTable(ss, name) {
  const cols = TABLES[name];
  const values = sheet(ss, name).getDataRange().getValues();
  return values.slice(1).filter(r => r.some(v => v !== '')).map(r => {
    const o = {};
    cols.forEach(([key], i) => {
      let v = r[i];
      if (v instanceof Date) v = Utilities.formatDate(v, ss.getSpreadsheetTimeZone(), 'yyyy-MM-dd');
      o[key] = v;
    });
    return o;
  });
}

function writeTable(ss, name, rows) {
  const cols = TABLES[name];
  const s = sheet(ss, name);
  s.clearContents();
  const data = [cols.map(c => c[1])].concat(rows.map(r => cols.map(([key]) => (r[key] === null || r[key] === undefined) ? '' : r[key])));
  const range = s.getRange(1, 1, data.length, cols.length);
  if (name === 'Purchases') s.getRange(1, 2, Math.max(data.length, 2), 1).setNumberFormat('@'); // keep dates as plain text
  range.setValues(data);
  s.setFrozenRows(1);
}

function sheet(ss, name) {
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
