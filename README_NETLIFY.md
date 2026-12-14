# Deploy this portfolio to Netlify

## Build settings
- Build command: `npm run build`
- Publish directory: `dist`
- Node version: `22` (also configured in `netlify.toml`)

## Deploy using GitHub (recommended)
1. Extract this project folder.
2. Push the contents of this folder to a GitHub repository. Do not commit `node_modules` or `dist`.
3. In Netlify, choose **Add new site → Import an existing project**.
4. Connect GitHub and select the repository.
5. Confirm build command `npm run build` and publish directory `dist`.
6. Select **Deploy**.

## Before publishing
- Add your real portrait as `public/assets/tanishq-profile.png`.
- The resume is already included at `public/assets/Tanishq_Abhilash_Shastri_Resume.pdf`.
- After deployment, test the resume viewer/download, external links, mobile layout, and contact form.

The contact form currently opens the visitor's email application; it does not send messages through a server-side form service.
