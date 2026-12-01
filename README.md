# Portfolio

The public résumés live in `resume/en.html` and `resume/it.html` and share `resume/resume.css`. Edit both versions together and review them for professional relevance and privacy. The public copies may link to the portfolio and public GitHub and LinkedIn profiles. Keep private CVs outside the repository.

With Node.js 24 and Poppler (`pdfinfo`, `pdftotext`, `pdfimages`, `pdffonts`, `pdftoppm`) installed, run:

```sh
npm ci
npx playwright install chromium
npm run verify
```

The check rebuilds the deployable static site in `_site/`. Chromium waits for the locally served Inter and JetBrains Mono fonts before printing. Verification checks both A4 pages in each PDF for complete extractable text, embedded fonts, clickable public links, and common private data patterns. It also checks for raster images and tests the localized downloads in desktop and mobile layouts. Review privacy manually when editing the source as well.

Render each PDF for visual review whenever the layout changes.

```sh
for locale in en it; do
  pdftoppm -r 120 -png "_site/resume/giuseppe-casillo-$locale.pdf" "/tmp/caspel-resume-$locale"
done
```

GitHub Pages uses **GitHub Actions** as its publishing source for this workflow. Pull requests run verification. Pushes to `main` publish the verified static site. If migrating from branch publishing, select **Settings → Pages → Build and deployment → Source → GitHub Actions** before merging the workflow.
