# My Dance Record Pages Site

This is a small, no-build static landing page for **My Dance Record** that is ready to publish on GitHub Pages.

## Purpose of the page

The page gives mobile visitors a fast redirect to the correct app store while keeping a polished fallback landing page for desktop and unknown devices.

It also includes a static privacy policy at [`privacy/index.html`](./privacy/index.html), covering local app data, purchases, backups, exports and the optional Teacher Review backend.

## How the redirect works

- On page load, `script.js` checks the visitor device type from the browser user agent.
- iPhone and iPad visitors see `Redirecting to the App Store...` and are sent to the App Store after about 1 second.
- Android visitors see `Redirecting to Google Play...` and are sent to Google Play after about 1 second.
- Desktop and unknown devices are **not** redirected. They stay on the landing page and can choose from the available links.

## Where to update URLs

The app and link URLs are kept in one easy-to-edit place at the top of [`script.js`](./script.js):

```js
const URLS = {
  appStore: "...",
  googlePlay: "...",
  allLinks: "..."
};
```

You should also update the matching anchor links in [`index.html`](./index.html) if you want the HTML fallback links to stay in sync without JavaScript.

## How to deploy on GitHub Pages

1. Create a GitHub repository for the site, or use an existing repository.
2. Upload the contents of this folder:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `privacy/index.html`
   - `README.md`
3. In GitHub, open the repository settings.
4. Go to **Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the branch you want to publish, usually `main`.
7. Select the folder to publish:
   - `/ (root)` if these files sit at the repository root
   - `/docs` if you place them inside a `docs` folder
8. Save the settings and wait for GitHub Pages to publish the site.

## How to add an app icon later

When you have an icon ready, add image files such as:

- `favicon.ico`
- `favicon-32x32.png`
- `apple-touch-icon.png`
- `social-preview.png`

Then add matching tags in the `<head>` of [`index.html`](./index.html), for example:

```html
<link rel="icon" href="favicon.ico" sizes="any" />
<link rel="apple-touch-icon" href="apple-touch-icon.png" />
<meta property="og:image" content="https://your-site-url/social-preview.png" />
<meta name="twitter:image" content="https://your-site-url/social-preview.png" />
```

If you later add a custom domain, it is also worth adding a canonical URL and full Open Graph image URLs.
