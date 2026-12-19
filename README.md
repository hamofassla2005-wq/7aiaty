# Aya Birthday Website ✦

A romantic birthday microsite for Aya, with a subtle radiology-inspired visual style, animated ECG heart, interactive love notes, photo previews, and a final surprise modal.

## Files

- `index.html` — page content and sections
- `style.css` — responsive layout, colors, effects, animations
- `script.js` — starfield, scroll reveals, interactive notes, photo preview, and surprise modal

Use the `EN | عربي` control in the header to switch the page language. The selected language is saved in the browser for the next visit.

## Preview locally

1. Extract the project ZIP.
2. Open `index.html` in a browser.
3. For the best development experience, open the folder in VS Code and use the Live Server extension.

Google Fonts are loaded from the internet. The site still has fallback fonts if you are offline.

## Add Aya's photos

The photo upload controls currently preview selected images only in your own browser. They do **not** upload images to GitHub or make them visible to Aya.

To publish photos:
1. Create an `images` folder beside `index.html`.
2. Add image files, for example `aya-1.jpg`, `aya-2.jpg`, and `aya-3.jpg`.
3. In each photo slot in `index.html`, replace the placeholder with an image such as:

   ```html
   <img src="images/aya-1.jpg" alt="Aya smiling">
   ```

4. Keep the image inside its `.photo-slot` label and remove or hide the placeholder span for that slot.
5. Commit and push the updated files.

Only publish photos you have permission to share. Avoid using patient images or any private medical information.

The opening splash screen uses `imegs/c5a86fa2-48ff-4774-a3c1-26721b696df6.png`. To use another opening image, replace the file path on the `.splash-image` element in `index.html`. The intro closes automatically after about six seconds; the button, or the Escape key, closes it sooner.

## Publish with GitHub Pages

1. Create a new **public** repository on GitHub, for example `aya-birthday`.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root (not inside an extra nested folder).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then click **Save**.
6. Wait for the deployment to finish. The website address will appear in **Settings → Pages**. It usually follows this format:
   `https://YOUR-USERNAME.github.io/aya-birthday/`

If you use Git from your computer:

```bash
git init
git add .
git commit -m "Create Aya birthday website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/aya-birthday.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username and use the exact repository URL GitHub gives you.

## Personalize before sending

- Check every romantic message and adjust it so it sounds like you.
- Add Aya's photos.
- If you know the birthday date, you can add it to the page or personalize the intro.
- Test the website on a phone as well as a computer.
