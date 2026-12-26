# Distributors list

The list is in `distributors.json`. To add, remove or rename a distributor, edit that file.

Each distributor is one line:

    { "name": "Company Name", "logo": "" },

- Keep a comma after every line except the last.
- `products` is optional: a list of `{ "name": "...", "text": "..." }` shown under the company. `text` and `subtitle` are optional (a name alone is fine).
- `logo` is optional. To show a logo, put the image file in `public/logos/` and write `"logo": "/logos/filename.png"`. You can also use a full image link (https://...). Leave it empty to show the building icon.
- PNG or SVG on a transparent or white background looks best.

After editing, the website must be updated online (published again) for the change to appear.
