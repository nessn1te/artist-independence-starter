# Artist Sovereignty Starter Template
### by Ness Nite — [nessnite.art/independence-kit](https://nessnite.art/independence-kit)

> Own your platform or rent your career.

This is a landing page template for independent artists. It's built with Next.js and deploys for free on Vercel. One purchase. No monthly subscription. You own it.

---

## What's included

- Hero section — your name, photo, tagline, and CTA buttons
- Music section — embed Spotify, Bandcamp, SoundCloud, or YouTube
- Bio section — your story in your words
- Press / sync credits — your placements and recognition
- Merch — a link to your store (Bandcamp, Shopify, Gumroad, anything)
- Contact — booking and general inquiries
- Footer — social links and copyright
- All content lives in one file: `config.js`
- Every section can be turned on or off without touching real code

---

## Before you start

You'll need two free accounts:

1. **GitHub** — where your site's code lives
2. **Vercel** — where your site gets published to the internet

Both are free. This guide walks you through creating them.

---

## Step 1 — Create a GitHub account

GitHub is where developers store and share code. Think of it like Google Drive but for code files.

1. Go to [github.com](https://github.com)
2. Click **Sign up**
3. Enter your email, create a password, and choose a username
   - Your username will appear in your site's URL until you connect a custom domain
   - Example: `github.com/yourname`
4. Verify your email address when GitHub sends you a confirmation

---

## Step 2 — Fork this template

"Forking" means making your own personal copy of this template in your GitHub account. You only do this once.

1. Make sure you're logged into GitHub
2. Go to the template repository page (the link is in your purchase confirmation email)
3. Click the **Fork** button in the top right corner
4. On the next screen, click **Create fork**

You now have your own copy of the template at `github.com/your-username/artist-sovereignty-starter`.

---

## Step 3 — Edit config.js in your browser

You don't need to install anything yet. You can edit your site's content directly in GitHub's browser interface.

1. In your forked repository, click on the file called `config.js`
2. Click the **pencil icon** (Edit this file) in the top right of the file view
3. You'll see the config file open in an editor

Now replace the placeholder values with your own information:

```js
// Change this:
name: "Your Name",
tagline: "Your tagline — genre, vibe, or one sentence about your work.",

// To this (your actual info):
name: "Sable Cruz",
tagline: "R&B producer and vocalist from Atlanta.",
```

Work through each section — `hero`, `bio`, `music`, `press`, `merch`, `contact`, `social`. Every field has a comment explaining what it does.

4. When you're done, scroll to the bottom and click **Commit changes**
5. Add a short note like "Updated my info" and click **Commit changes** again

---

## Step 4 — Turn off sections you don't need

Don't have merch yet? No press placements? That's fine — you can hide any section.

Find the section in `config.js` and change `enabled: true` to `enabled: false`:

```js
// This section will be hidden:
press: {
  enabled: false,
  ...
}
```

Commit the change and it disappears from your site automatically.

---

## Step 5 — Create a Vercel account

Vercel is where your site gets published. It watches your GitHub repository and every time you make a change, it automatically updates your live site.

1. Go to [vercel.com](https://vercel.com)
2. Click **Sign Up**
3. Choose **Continue with GitHub** — this connects your accounts so Vercel can see your repositories
4. Authorize Vercel when GitHub asks for permission

---

## Step 6 — Deploy your site

1. Once you're in Vercel, click **Add New Project**
2. Find your `artist-sovereignty-starter` repository in the list and click **Import**
3. Vercel will detect that it's a Next.js project automatically — you don't need to change any settings
4. Click **Deploy**

Vercel will build your site. This takes about 60 seconds.

5. When it's done, click **Visit** to see your live site

Your site is now live at a URL like `https://artist-sovereignty-starter-abc123.vercel.app`. It's not pretty yet — we'll connect your own domain in the next step.

---

## Step 7 — Connect a custom domain

A custom domain makes your site look professional and is yours to keep forever, even if you switch hosting providers later.

**Buy a domain first** — if you don't have one yet:
- [Namecheap](https://namecheap.com) — affordable, good interface
- [Porkbun](https://porkbun.com) — often the cheapest option
- [Squarespace Domains](https://domains.squarespace.com) — easy but slightly more expensive
- Avoid GoDaddy — their upsell practices are aggressive

A `.com` domain costs roughly $10–15/year. A `.art` domain is similar.

**Connect it to Vercel:**

1. In your Vercel project dashboard, go to **Settings → Domains**
2. Type your domain name and click **Add**
3. Vercel will show you two DNS records to add — copy them
4. Log into your domain registrar (Namecheap, Porkbun, etc.)
5. Find the DNS settings for your domain
6. Add the two records Vercel gave you
7. Wait 5–30 minutes for the changes to propagate

Your site will then be live at `yourname.com`.

---

## Making updates

Every time you want to update your site:

1. Go to your repository on GitHub
2. Click on `config.js`
3. Click the pencil icon to edit
4. Make your changes
5. Click **Commit changes**

Vercel will automatically detect the change and redeploy your site in about 60 seconds. No extra steps needed.

---

## Hosting options

This template is set up for Vercel, but you can host it anywhere. Here are your main options:

### Vercel (recommended)
Free tier is generous — more than enough for an artist site. Automatic deploys on every commit. The easiest option if you're new to this. Free tier limits: 100GB bandwidth/month, which you're extremely unlikely to hit.

### Netlify
Very similar to Vercel. Slightly friendlier interface for beginners. Also has a free tier. The main difference is that some Next.js features work slightly better on Vercel since Vercel built Next.js. Either works fine for this template.

### GitHub Pages
Completely free, no vendor. More manual setup — you'd need to export the site as static files and push them to a special branch. Good option if you want zero dependency on any hosting company, but adds steps to every update. Best suited if you have some comfort with the terminal.

**Bottom line:** Start with Vercel. You can always move later.

---

## Swapping fonts

1. Go to [fonts.google.com](https://fonts.google.com)
2. Find the fonts you want
3. Click **Get embed code** → **@import**
4. Open `pages/_document.js`
5. Replace the `<link>` tag with your new Google Fonts link
6. Update the font names in `config.js` under `theme.fontHeading`, `theme.fontBody`, and `theme.fontMono`

---

## Adding your photo

1. Rename your photo file to `hero-photo.jpg` (or any name you prefer)
2. In your GitHub repository, navigate to the `public` folder
3. Click **Add file → Upload files**
4. Upload your photo
5. In `config.js`, make sure `hero.image` matches the filename:
   ```js
   image: "/hero-photo.jpg",
   ```

The `/` at the start is important — it tells the site to look in the `public` folder.

---

## Adding a music embed

### Spotify
1. Open the album or track in Spotify (desktop or web)
2. Click the three dots `...` → **Share** → **Embed**
3. In the embed popup, copy the URL inside `src="..."`
4. Paste it into `config.js` under `music.embeds`:
   ```js
   src: "https://open.spotify.com/embed/album/your-album-id",
   ```

### Bandcamp
1. Go to your release page on Bandcamp
2. Click **Share / Embed** below the player
3. Click the **Embed** tab
4. Copy the URL inside `src="..."`
5. Paste it into config the same way

---

## Want more? Upgrade to Builder tier

The Builder tier includes everything here plus:
- Fan authentication (Supabase)
- Subscription gating (Stripe)
- Music player component
- Store integration (Shopify, Stripe, or Gumroad — your choice)
- Extended video walkthrough
- Optional 1:1 debugging session

Starter buyers get $25 off Builder. Check your purchase confirmation email for the upgrade link.

---

## Having trouble?

Office hours are the first Sunday of every month. The link is in your purchase confirmation email.

For questions between sessions: [your@email.com](mailto:your@email.com)

---

*Built with the Ness Nite Independence Kit — nessnite.art/independence-kit*
