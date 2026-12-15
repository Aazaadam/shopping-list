# Shopping list

A personal iPhone shopping list, built as a web app you add to the Home Screen.

- **To buy**: what you need, grouped by category. Tick an item at the store, check the amount, enter the price and the store.
- **All**: every product, most-added first. Swipe left to add to the list, swipe right to delete, double tap to rename. The bottom box searches and adds new products.
- **History**: spending per month, quarter, half year or year, by store and by category.
- **Receipt check**: in History, tap the receipt button on a trip and take a photo of the receipt. Claude reads it and suggests fixes to the quantities, weights and prices of that trip, keeping each product's own unit (kg, L or pieces). You confirm before anything changes. Needs a connected Google Sheet with your Anthropic API key in its script (see `google-sheet/Code.gs`).

Everything is saved on the phone (browser storage). No account or server.

Run locally: `python -m http.server 8123`, then open http://localhost:8123.
