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
 *
 * Receipt check (optional): the app can send a photo of a receipt here, and this script asks
 * Claude to read it. It needs your own Anthropic API key, kept in this script only:
 * Project Settings (gear icon) → Script Properties → Add script property,
 * name ANTHROPIC_API_KEY, value your key. Then Deploy → Manage deployments → Edit → New version.
 * To pick the model that reads receipts, add a script property RECEIPT_MODEL with one of:
 * claude-opus-5-5 (best, the default), claude-sonnet-5-5 (about half the cost), claude-haiku-5-5 (cheapest).
 * Changing it takes effect right away, without a new deployment.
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
  // Reading a receipt can take a while, so it doesn't hold the lock that saving uses.
  let body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json({ ok: false, error: 'bad request' }); }
  if (body.action === 'receipt') {
    try { return json(readReceipt(body)); } catch (err) { return json({ ok: false, error: String(err) }); }
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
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

/* ---------- Receipt check ---------- */

// Run this once by hand in the Apps Script editor (pick testReceiptSetup at the top, then Run).
// Google then asks you to allow the script to reach other websites, which reading receipts needs,
// and it checks that your API key works. The result shows in the Execution log.
function testReceiptSetup() {
  const key = PropertiesService.getScriptProperties().getProperty('ANTHROPIC_API_KEY');
  if (!key) { Logger.log('No key yet: add ANTHROPIC_API_KEY under Project Settings → Script Properties.'); return; }
  const res = UrlFetchApp.fetch('https://api.anthropic.com/v1/models?limit=1', {
    headers: { 'x-api-key': key, 'anthropic-version': '2026-10-21' },
    muteHttpExceptions: true,
  });
  const code = res.getResponseCode();
  const model = String(PropertiesService.getScriptProperties().getProperty('RECEIPT_MODEL') || '').trim();
  if (code === 200) Logger.log('All good: the script can reach Claude and your key works. Receipts are read by ' +
    (RECEIPT_MODELS.indexOf(model) >= 0 ? model : 'claude-opus-5-5 (the default)') + '.');
  else if (code === 401 || code === 403) Logger.log('The key was not accepted. Check ANTHROPIC_API_KEY in Script Properties.');
  else Logger.log('Claude answered with HTTP ' + code + ': ' + res.getContentText().slice(0, 300));
}
// Claude reads the receipt photo and matches its lines to the purchases the app sent.
// The app then works out the new quantities and prices itself and shows them before changing anything.

const RECEIPT_SCHEMA = {
  type: 'object',
  properties: {
    matches: {
      type: 'array',
      description: 'One entry per app purchase found on the receipt.',
      items: {
        type: 'object',
        properties: {
          purchase_id: { type: 'integer' },
          receipt_line: { type: 'string', description: 'The product text as printed, with any weight or "x N" detail.' },
          quantity: { anyOf: [{ type: 'integer' }, { type: 'null' }], description: 'N from a "price x N" line, else null.' },
          weight_kg: { anyOf: [{ type: 'number' }, { type: 'null' }], description: 'Weight in kg if the item was weighed at the till, else null.' },
          discount: { type: 'number', description: 'Total discount taken off this product, as a positive number, 0 if none.' },
          paid: { type: 'number', description: 'Final amount paid for this line after its discounts.' },
        },
        required: ['purchase_id', 'receipt_line', 'quantity', 'weight_kg', 'discount', 'paid'],
        additionalProperties: false,
      },
    },
    not_in_app: {
      type: 'array',
      description: 'Receipt lines that match no app purchase (bags, deposits, forgotten items).',
      items: {
        type: 'object',
        properties: { receipt_line: { type: 'string' }, paid: { type: 'number' } },
        required: ['receipt_line', 'paid'],
        additionalProperties: false,
      },
    },
    receipt_total: { anyOf: [{ type: 'number' }, { type: 'null' }], description: 'The total to pay printed on the receipt.' },
  },
  required: ['matches', 'not_in_app', 'receipt_total'],
  additionalProperties: false,
};

const RECEIPT_PROMPT = [
  'This is a photo of a supermarket receipt (often German or Dutch). Below it is the list of purchases I entered',
  'in my shopping app for this trip, with my own product names (often English). Read every product line on the receipt',
  'and match each one to at most one of my purchases by what the product is, not by exact wording',
  '(for example "Banane lose" = Banana, "Möhren" = Carrot, "Hähn.br.filet" = Chicken breast).',
  '',
  'Rules for each product line:',
  '- A line such as "0,876 kg x 1,89 EUR/kg" under a product means it was weighed: weight_kg = 0.876.',
  '- A line such as "7,99 x 2" means 2 of the same item: quantity = 2. Otherwise quantity is null.',
  '- Discount lines (Preisvorteil, Rabatt, Korting, Aktie, negative amounts) belong to the product just before them,',
  '  unless their text names another product. Put the discount in "discount" and the amount after it in "paid".',
  '- Prices on narrow receipt photos can look shifted by a line. Use the printed total to check your reading:',
  '  all paid amounts plus not_in_app lines should add up to it.',
  '- Bags, deposits (Pfand) and products I did not enter go in not_in_app.',
  '- Leave out my purchases that are not on the receipt. Never invent lines you cannot read.',
  '',
  'My purchases (id, name, count, size of each, price paid in €):',
].join('\n');

const RECEIPT_MODELS = ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5'];

function readReceipt(body) {
  const props = PropertiesService.getScriptProperties();
  const key = props.getProperty('ANTHROPIC_API_KEY');
  const wanted = String(props.getProperty('RECEIPT_MODEL') || '').trim();
  const model = RECEIPT_MODELS.indexOf(wanted) >= 0 ? wanted : 'claude-opus-5-5';
  if (!key) return { ok: false, error: 'no_key' };
  if (!body.image || !Array.isArray(body.purchases)) return { ok: false, error: 'bad request' };
  const list = body.purchases.map(p => p.id + ' | ' + p.name + ' | ' + p.count + ' | ' +
    (p.size ? p.size + ' ' + p.unit : '-') + ' | ' + (p.price == null ? 'no price yet' : Number(p.price).toFixed(2))).join('\n');
  const request = {
    model: model,
    max_tokens: 16000,
    output_config: { effort: 'medium', format: { type: 'json_schema', schema: RECEIPT_SCHEMA } },
    messages: [{
      role: 'user',
      content: [
        { type: 'image', source: { type: 'base64', media_type: body.mediaType || 'image/jpeg', data: body.image } },
        { type: 'text', text: RECEIPT_PROMPT + '\n' + list },
      ],
    }],
  };
  const res = UrlFetchApp.fetch('https://api.anthropic.com/v1/messages', {
    method: 'post',
    contentType: 'application/json',
    headers: model === 'claude-haiku-5-5'
      ? { 'x-api-key': key, 'anthropic-version': '2026-10-21' }
      : { 'x-api-key': key, 'anthropic-version': '2026-10-21', 'anthropic-beta': 'server-side-fallback-2026-07-01' },
    payload: JSON.stringify(fallbackFor(model, request)),
    muteHttpExceptions: true,
  });
  const code = res.getResponseCode();
  let data;
  try { data = JSON.parse(res.getContentText()); } catch (err) { data = null; }
  if (code === 401 || code === 403) return { ok: false, error: 'bad_key' };
  if (code === 429 || code === 529 || code >= 500) return { ok: false, error: 'busy' };
  if (code !== 200 || !data) return { ok: false, error: (data && data.error && data.error.message) || ('HTTP ' + code) };
  if (data.stop_reason === 'refusal') return { ok: false, error: 'refused' };
  console.log('Receipt read by ' + data.model + ': ' + JSON.stringify(data.usage || {})); // console.log shows under Executions
  if (data.stop_reason === 'max_tokens') return { ok: false, error: 'too_long' };
  const text = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
  try {
    return { ok: true, result: JSON.parse(text) };
  } catch (err) {
    return { ok: false, error: 'unreadable' };
  }
}

// Opus and Sonnet can hand a refused photo to another Claude model automatically; Haiku has no such option.
function fallbackFor(model, request) {
  if (model !== 'claude-haiku-5-5') request.fallbacks = 'default';
  return request;
}
