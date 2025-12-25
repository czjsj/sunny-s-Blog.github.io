# Deployment Guide: GitHub Pages

Follow these steps to deploy your Astro blog to GitHub Pages.

## 1. Create a GitHub Repository
1. Go to [GitHub.com](https://github.com/new).
2. Create a new repository (e.g., `minimal-blog`).
3. **Do not** initialize with README, .gitignore, or License (we already have them).

## 2. Update Configuration
Open `astro.config.mjs` and update the `site` and `base` options:

```javascript
export default defineConfig({
  // Your GitHub Pages URL (e.g. https://<username>.github.io)
  site: 'https://YOUR_USERNAME.github.io',
  
  // Your repository name (e.g. '/minimal-blog')
  // If your repository is exactly '<username>.github.io', set this to '/'
  base: '/minimal-blog', 
  
  // ...
});
```

## 3. Push Code
Run the following commands in your terminal:

```bash
# Stage all files
git add .

# Commit changes
git commit -m "Initial commit"

# Link to your GitHub repository (replace URL with your actual repo URL)
git remote add origin https://github.com/YOUR_USERNAME/minimal-blog.git

# Push to main branch
git branch -M main
git push -u origin main
```

## 4. Configure GitHub Pages
1. Go to your repository settings on GitHub.
2. Navigate to **Settings** > **Pages**.
3. Under **Build and deployment**:
   - Source: **GitHub Actions**
4. That's it! The workflow file I created (`.github/workflows/deploy.yml`) will automatically build and deploy your site.

## 5. Verify
Wait for the Action to complete (check the "Actions" tab in your repo). Your site will be live at the URL specified in `site` + `base`.
