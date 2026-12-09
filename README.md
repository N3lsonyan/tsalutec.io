# Chriswave Media — Storefront Catalog & Inquiry Guide

This is a fast, mobile-first product catalog and direct inquiry website built with static HTML, CSS, JavaScript, and a single JSON catalog (`data/products.json`). No database or backend server maintenance is required.

## 1. Running Locally (XAMPP or Live Server)
Because browsers block `fetch()` requests to `.json` files when double-clicked directly (`file://`), open the site through a local web server:
- **XAMPP:** Place this folder inside `C:\xampp\htdocs\chriswave-starter\` and visit `http://localhost/chriswave-starter/`
- **VS Code:** Right-click `index.html` and select **Open with Live Server**.

---

## 2. How to Add Local Product Pictures
1. Save your product photo inside `assets/img/products/` (e.g. `assets/img/products/sony-a7iv.jpg`).
2. **Naming rule:** Use lowercase letters, numbers, and hyphens only — no spaces or special symbols (`canon-250d.jpg`, not `Canon 250D (1).jpg`).
3. **Recommended size:** `800 x 1000 px` (4:5 portrait) or `900 x 900 px` (square), compressed under `300 KB` (`.jpg` or `.webp`) for fast mobile loading.
4. Set `"image"` in `data/products.json` to the relative path:
   ```json
   "image": "assets/img/products/sony-a7iv.jpg"
   ```
   *(Never paste a Windows `C:\Users\...` path — it will not work once uploaded online.)*

---

## 3. How to Add, Edit, or Remove Products (`data/products.json`)
1. Always make a quick backup copy of `data/products.json` before editing.
2. Open `data/products.json` in Notepad, VS Code, or your hosting File Manager.
3. To **add a new product**, copy an existing `{ ... }` block inside `"products": [ ... ]`, paste it after a comma `,`, and update the fields:

```json
{
  "id": 8,
  "sku": "CW-CAM-108",
  "name": "Canon EOS 250D (Ex-UK)",
  "category": "Cameras",
  "price_kes": 63000,
  "badge": "Ex-UK Deal",
  "featured": true,
  "short_desc": "Lightweight DSLR with 4K movie capture and reliable battery life.",
  "specs": [
    "24.1MP APS-C CMOS Sensor",
    "4K Video Recording",
    "Vari-Angle Touch LCD",
    "Compact Travel Body"
  ],
  "image": "assets/img/products/canon-250d.jpg"
}
```

### Field Reference
- **`id`**: Unique number for each product (never repeat an `id`).
- **`sku`**: Internal stock code shown on the product page.
- **`category`**: Creates filter buttons automatically (e.g., `"Cameras"`, `"Lenses"`, `"Accessories"`, `"Drones"`, `"Lighting"`).
- **`price_kes`**: Whole number in Kenyan Shillings without commas (e.g., `63000`, not `"63,000"`).
- **`featured`**: `true` displays the product on the Home page; `false` shows it only on the Shop page.
- **`specs`**: List of bullet points shown on the product detail page.

### Common JSON Mistakes to Avoid
- Every item inside `"products": [ ... ]` must have a comma `,` after its closing `}` **except the very last item**.
- Always use standard double quotes `"` around keys and text values.
- If the catalog ever shows an error message after an edit, paste the contents of `data/products.json` into [jsonlint.com](https://jsonlint.com) to pinpoint the missing comma or quote.