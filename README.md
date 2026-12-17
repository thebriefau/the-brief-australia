# The Brief Australia — website starter

A responsive, static news website with article listings and live-blog pages.

## Preview
Open `index.html` in a browser. For best results, publish it to a static host as described below.

## Publish free with GitHub Pages
1. Create or sign in to a GitHub account.
2. Create a **public** repository called `the-brief-australia`.
3. Upload all files in this folder to the repository's top level. Keep `index.html`, `styles.css`, `app.js`, and `data.json` together.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then save.
7. Wait for GitHub Pages to publish. Your site address will be shown in Settings → Pages.

GitHub Pages is free for public repositories. The source repository and published site are public, so do not put private information in it. A custom domain is optional and usually costs money.

## How to publish a news article
1. Open your repository on GitHub.
2. Select `data.json`, then tap the pencil/edit button.
3. Find the `articles` array.
4. Add a new article object, separated from the previous object by a comma. Copy the example below and change the text.
5. Commit/save the change. GitHub Pages republishes the site.

Article example:
```json
{
  "id": "short-unique-story-name",
  "category": "POLITICS",
  "title": "Your headline goes here",
  "excerpt": "A short summary of the story.",
  "date": "2026-12-17T16:30:00+08:00",
  "author": "The Brief Australia",
  "image": "",
  "featured": false,
  "body": [
    "Your first paragraph.",
    "Your second paragraph."
  ]
}
```

## How to publish a live blog
1. In `data.json`, find the `liveBlogs` array.
2. Add a live-blog object, or edit the demonstration blog.
3. Add each new update at the start of its `updates` array so it appears first.
4. Update the blog's `updated` field and commit/save the file.

Live blog example:
```json
{
  "id": "election-night-live",
  "title": "Election night: live updates",
  "summary": "Results, reaction and key developments as they happen.",
  "category": "POLITICS",
  "status": "LIVE",
  "updated": "2026-12-17T18:00:00+08:00",
  "updates": [
    {
      "time": "2026-12-17T18:00:00+08:00",
      "label": "LATEST",
      "title": "A new development",
      "text": "Write the update here. Attribute claims and link to primary sources.",
      "source": "https://example.com/source",
      "sourceName": "Source name"
    }
  ]
}
```

## Automatic refresh
A live-blog page checks `data.json` every 60 seconds. When you publish a new version of `data.json`, readers' open pages will pick up the new updates on the next check. Publishing the changed file itself may take a short time.

## Important notes
- The supplied content is demonstration text, not real reporting. Replace it before launch.
- This is a static site: publishing is done by editing `data.json` in GitHub. There is no private admin dashboard or password-protected editor.
- Use original text and images you have permission to publish. Credit and link to sources. Verify information before publishing, especially during breaking news.
- The site does not collect comments, subscriber details or payments.
