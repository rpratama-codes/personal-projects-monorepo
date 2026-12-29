# Follow.it Email Newsletter Setup Guide (Blogger)

This guide walks you through connecting **Follow.it** (a free RSS-to-email service) to the **Email Newsletter Popup** built into the theme.

Once configured, anyone who clicks **Subscribe** (in the header, article byline, or author bio) can enter their email and automatically receive new blog posts in their inbox.

---

## Prerequisites: Enable Blogger Site Feed

Follow.it reads your Blogger RSS/Atom feed to send new posts to subscribers.

1. Open your **Blogger Dashboard** → **Settings**.
2. Scroll to **Site feed** → **Allow blog feed**.
3. Select **Full** (recommended) or **Until Jump Break** (do not choose *None*).
4. Click **Save**.

---

## Step 1: Create Your Feed on Follow.it

1. Go to [follow.it](https://follow.it) and sign in (or create a free account).
2. Click **Add new website / feed** (or **Get started**).
3. Enter your blog URL (e.g., `https://yourblog.blogspot.com` or your custom domain) and click **Next**.
4. Follow.it will automatically detect your Blogger feed (`.../feeds/posts/default`). Confirm and continue to the **Subscription form** step.

---

## Step 2: Claim & Verify Ownership (Meta Tag)

Verifying your blog lets you access subscriber emails, analytics, and delivery settings in Follow.it.

1. In your Follow.it dashboard, click **Claim feed** / **Verify ownership** and choose the **Meta tag** method.
2. Copy the meta tag Follow.it gives you. It will look like:
   ```html
   <meta name="follow.it-verification-code" content="YOUR_VERIFICATION_CODE">
   ```
3. **Convert it to XML self-closing syntax** (required by Blogger XML) by adding `/` before `>`:
   ```xml
   <meta name='follow.it-verification-code' content='YOUR_VERIFICATION_CODE'/>
   ```
4. Add the tag in **both** places so you never lose it on future builds/restores:
   - **Theme source (`src/partials/head.xml`)**: Paste the self-closed `<meta .../>` line right below the `theme-color` meta tags, then rebuild with `moon run blogger_theme:build`.
   - **Live Blogger site**: Upload the newly built `dist/medium-theme.xml` (or paste the tag via **Theme → Edit HTML** inside `<head>` and click **Save**).
5. Return to Follow.it and click **Verify**.

> **Important:** Do **not** delete the verification meta tag after verification succeeds. Follow.it periodically re-checks ownership; removing the tag can unverify your feed later.

---

## Step 3: Get Your Follow.it Form Action URL

To keep this theme's clean Medium-style popup design, you only need the `action="..."` URL from Follow.it's form code:

1. In your Follow.it dashboard, open your feed → **Subscription form** (or **Widgets**).
2. Locate the generated **HTML form code** snippet.
3. Find the `<form ...>` tag inside that snippet and copy only the `action` URL. It typically looks like one of these:
   ```text
   https://api.follow.it/subscription-form/xxxxxxxxxxxxxxxxxxxx/8
   ```
   *(or `https://follow.it/subscribe/...` depending on your Follow.it setup).*

---

## Step 4: Connect It to Blogger Layout (`Newsletter Popup`)

You do not need to edit XML to update the newsletter form endpoint:

1. Go to **Blogger Dashboard → Layout**.
2. Scroll to the **Newsletter Popup** section and click **Edit** on the **`Get stories in your inbox` (`HTML2`)** widget.
3. Find the `<form>` line in the **Content** box:
   ```html
   <form class="newsletter-form" action="#YOUR_NEWSLETTER_ENDPOINT" method="post" target="_blank">
     <label class="sr-only" for="newsletterEmail">Email address</label>
     <input class="newsletter-input" id="newsletterEmail" name="email" placeholder="you@example.com" required="required" type="email"/>
     <button class="btn-pill btn-pill-accent newsletter-submit" type="submit">Subscribe</button>
   </form>
   ```
4. Replace `#YOUR_NEWSLETTER_ENDPOINT` with the Follow.it `action` URL you copied in Step 3:
   ```html
   <form class="newsletter-form" action="https://api.follow.it/subscription-form/YOUR_ACTUAL_ID/8" method="post" target="_blank">
   ```
   *(Keep `name="email"` on the `<input>` tag — Follow.it expects the email field to be named `email`.)*
5. *(Optional)* To bake the endpoint into your source template too, update `src/partials/newsletter-modal.xml` and run `moon run blogger_theme:build`.
6. Click **Save** on the widget, then click the **Save** icon at the bottom-right of the Layout page.

---

## Step 5: Test Your Newsletter Popup

1. Open your live blog in a browser.
2. Click **Subscribe** in the top navigation bar (or inside any post's byline / author bio).
3. Enter a test email address and click **Subscribe**.
4. A new tab should open to Follow.it's confirmation screen, and your blog should close the modal and show **"Thanks for subscribing! Check your inbox."**
5. Confirm the subscription email in your inbox, then check your **Follow.it Dashboard → Followers** to confirm the subscriber appears.

---

## Troubleshooting

- **Blogger refuses to save after pasting the meta tag (`Error parsing XML`)**
  - Make sure the tag ends with `/>` instead of `>`:
    `<meta name='follow.it-verification-code' content='YOUR_CODE'/>`.
- **Popup shows "Demo mode: connect your Follow.it..." when submitting**
  - The form `action` still starts with `#` or contains `YOUR_NEWSLETTER_ENDPOINT`. Open **Layout → Newsletter Popup (`HTML2`)** and double-check that you saved your real Follow.it URL.
- **Follow.it cannot find posts or shows an empty feed**
  - Make sure **Settings → Site feed → Allow blog feed** is set to **Full** or **Until Jump Break**, and that your blog is set to **Public** (not private).
- **Verification disappeared after restoring `dist/medium-theme.xml`**
  - Restoring a theme replaces `<head>`. Add the `<meta .../>` tag to `src/partials/head.xml` and rebuild so future uploads always keep it.
