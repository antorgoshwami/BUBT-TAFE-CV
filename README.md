# CV Builder: BUBT TAFE

A free, browser-based CV builder for BUBT TAFE trainees. Users fill in blank fields, see a live A4 preview, and download a clean PDF.

## Features
- Sections: personal details, objective, education, experience, publications and projects, certifications, skills, activities
- Live preview that updates as you type
- Classic and Modern templates with a color picker
- Add, remove and reorder entries
- Autosave in the browser
- Download as PDF through the browser print dialog

## Project structure
```
cv-builder/
├── index.html   # page structure
├── style.css    # styling and print layout
└── script.js    # form, preview, templates, saving
```

## Run locally
Open a terminal in the project folder and run:

```bash
npx http-server -c-1 -o
```

On Windows PowerShell, use `npx.cmd http-server -c-1 -o`.
You can also open `index.html` directly in your browser.

## How to download a CV
1. Fill in your details.
2. Click **Download PDF**.
3. In the print window, choose **Save as PDF** as the destination and save.

## Built with
Plain HTML, CSS and JavaScript. No frameworks or build step.

## Planned
- Save CVs to a PostgreSQL database with user login
- Pre-fill details from the admission record
- Link CVs to the BUBT TAFE certificate verification portal

## License
Add a license here if you want others to reuse the code.