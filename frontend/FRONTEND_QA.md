# Frontend - Run & Quick QA

This document shows how to run the frontend locally and what to check after the recent visual updates (demo-like theme and home sections).

Prerequisites
- Node.js (14+ recommended)
- npm

Run the app
1. Open PowerShell in the project frontend folder:

```powershell
cd 'C:\Users\ACER\Desktop\job-portal\frontend'
npm install    # only if dependencies not installed
npm start
```

2. Visit: http://localhost:3000

Quick visual checks
- Home page
  - Hero: dark teal gradient, centered search card and suggested tags present
  - Sections: Trending Categories, Featured Jobs, Working Process, Companies, Testimonials appear below the hero
- Jobs list
  - Job cards show company avatar at left, filled skill chips, and an "Apply Now" CTA at the right
- Job details
  - Title/company prominent; Apply button visible in header (top-right)
- Profile
  - Avatar (initials) displays in profile header
  - Avatar upload button overlay (cloud icon) allows selecting an image; if backend avatar endpoint isn't available, the image will be stored locally as a preview
- Navbar & Footer
  - Navbar shows centered nav items and right-side auth actions
  - Footer is darker with high-contrast links and newsletter field

Notes
- Images in new home sections use hotlinked Unsplash/demo URLs. If you want local copies, I can download and add them to `public/assets/`.
- Avatar upload attempts a server POST to `/api/users/upload-avatar`. If your backend does not provide this endpoint yet, the frontend will fallback to a local data-URL preview stored in `localStorage` under `avatarDataUrl`.

Next steps you may want
- Add backend endpoint `/api/users/upload-avatar` to persist avatars (I can implement this server-side).
- Replace hotlinked demo images with local image assets for offline stability.
- Tweak colors/spacing for pixel-perfect parity with the demo.

If you'd like, I can run the dev server here and report runtime errors — tell me to "Run frontend" and I'll start it and report results.