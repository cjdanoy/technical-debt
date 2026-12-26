# Editing Technical Debt

You can edit this site with any text editor, including Notepad or Visual Studio Code.

## Main files

- `index.html` contains all visible text, links, product descriptions, and page sections.
- `style.css` controls colors, spacing, fonts, and layout.
- `app.js` controls the signup popups and confirmation messages.
- `assets/wasdaug.webp` and `assets/hh-44.webp` are the product pictures used by the page. The original full-size PNG files are kept alongside them.

## The bones skin (black and bone, 1-bit)

Everything for the 1-bit look is in the `bones` folder. `bones.css` loads last and sits on top of `style.css`; `bones.js` prints the big headlines and dithers the screenshots by itself, so you still just edit the normal text in the HTML.

- Red (`--red`) is only for the play button and the step that's playing.
- The full site from before this look is on the branch `backup-2026-12-25-teal`. To go back, restore `main` from that branch.

## Common changes

### Add your name

In `index.html`, find `Your Name` and replace it with your name.

### Add your email

Find `hello@example.com` and replace it with your email address.

### Replace a product picture

Export your real photo as PNG or JPG, put it in the `assets` folder, then either:

1. Name it `wasdaug.webp` or `hh-44.webp` to replace the current image without changing code.
2. Use a new filename and update the matching `src="assets/..."` line in `index.html`.

### Change product text

Search `index.html` for `WASDaug` or `HH-44`. The heading, description, features, and status are all grouped together in each product's `<article>` block.

### Add another product

Copy an entire `<article class="product ..."> ... </article>` block in `index.html`, paste it after HH-44, and change its picture and text.

## Run locally

```powershell
cd C:\Users\cjdan\Documents\Codex\2026-06-12\hiu\outputs\technical-debt
python -m http.server 4174
```

Then open `http://localhost:4174`.

The email forms are demos. They save addresses only in the visitor's browser. A real mailing list will need a service such as Buttondown, Mailchimp, or ConvertKit.
