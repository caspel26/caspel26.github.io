# Portfolio

The public résumés live in `resume/en.html` and `resume/it.html` and share `resume/resume.css`. Edit both versions together and review them for professional relevance and privacy. The public copies may link to the portfolio and public GitHub profile. Keep private CVs outside the repository.

With Node.js 24 and Poppler (`pdfinfo`, `pdftotext`, `pdfimages`) installed, run:

```sh
npm ci
npx playwright install chromium
npm run verify
```

The check rebuilds the deployable static site in `_site/`. It generates both PDFs with Chromium, checks for one A4 page and complete extractable text per language, screens for common private data patterns and images, and tests the actual localized downloads in desktop and mobile layouts. Review privacy manually when editing the source as well.

GitHub Pages uses **GitHub Actions** as its publishing source for this workflow. Pull requests run verification. Pushes to `main` publish the verified static site. If migrating from branch publishing, select **Settings → Pages → Build and deployment → Source → GitHub Actions** before merging the workflow.
