# Blog Deployment Guide

## How This Site Deploys

This site runs on **Firebase App Hosting** — a server-side Next.js app (Node 22 on Cloud Run),
configured in `apphosting.yaml`. It is **not** a static export.

- The App Hosting backend is `bluemind`, in region `europe-west4`.
- It is connected to the GitHub repo and **rolls out automatically on push to `main`**.
- There is no `firebase deploy --only hosting` step, no `out/` directory, and no deploy workflow
  in `.github/`. Those belonged to the old static-export setup and have been removed.

> The only `firebase deploy` commands still valid in this repo are the rules deploys:
> `firebase deploy --only firestore:rules` and `firebase deploy --only storage:rules`.

## Deploying New Posts

```bash
git add .
git commit -m "Add new blog post"
git push origin main
```

App Hosting builds and rolls out automatically. Watch progress in the Firebase console under
**App Hosting → bluemind → Rollouts**.

### Does publishing a post require a deploy?

Partly — and this is worth verifying against the current build output:

- `src/app/blog/[slug]/page.tsx` uses `generateStaticParams()`. Known slugs are prerendered at
  build time; a slug that did not exist at build time is rendered on demand at request time
  (`dynamicParams` defaults to `true`). So an **individual new post is reachable by URL** without
  a rebuild.
- `src/app/blog/page.tsx` (the index listing) declares no `revalidate` or `dynamic`, so it is
  prerendered at build time. That means **the index may not list a newly published post until the
  next rollout.**

If you want new posts to appear on the index without pushing a commit, add a revalidation window
to `src/app/blog/page.tsx`:

```ts
export const revalidate = 300; // re-render the index at most every 5 minutes
```

## SEO Considerations

✅ **KEEPING Server-Side Rendering**
- All blog content is in the initial HTML
- Search engines can crawl and index immediately
- Perfect for SEO and social media previews
- Blog posts have full OpenGraph and Twitter Card metadata

❌ **AVOID Client-Side Rendering**
- Would hurt SEO significantly
- Search engines might not see content
- Social media previews would fail

## Recommended Workflow

1. **Draft posts** in the admin panel (status: draft)
2. **Review and edit** until ready
3. **Publish** the post (status: published)
4. **Push to `main`** to trigger an App Hosting rollout
5. **Wait for the rollout** to go green in the Firebase console
6. **Verify** the post is live
