# Abu Raihan — Personal Portfolio Website

A responsive, static personal website built with plain HTML, CSS and JavaScript. It is designed to be easy to edit and can be hosted free using GitHub Pages.

## 1. Preview the website on your computer

1. Download and unzip this project.
2. Open the `abu_raihan_portfolio` folder.
3. Double-click `index.html`.
4. The website should open in your browser. You do not need to install anything.

The first time you preview it, an internet connection is needed for the optional Google Fonts. The website still works with standard system fonts if those fonts cannot load.

## 2. The easiest way to edit your website

Open **`data.js`** with Notepad, VS Code, or another text editor. This is the main content file. You do not need to edit `index.html`, `styles.css` or `script.js` for normal content updates.

Examples:

- Change the introduction: edit `heroIntro`.
- Change the About section: edit `about`.
- Add or remove research interests: edit the `interests` list.
- Update jobs: edit the `experience` list. Each job has a role, organisation, place, dates and bullet points.
- Add a project: add another item to the `research` list.
- Add a skill: add it to the appropriate `skills` group.
- Update your education, publication, awards or IELTS score in their matching sections.
- Add your social media URLs in `links`. For example, put your complete LinkedIn profile address between the quotation marks after `linkedin:`.

**Editing tip:** Keep the quotation marks and commas in place. If you add a new list item, copy the structure of an existing item and change its text.

## 3. Publish it with GitHub Pages (free)

You need a GitHub account. Your public website address will usually look like `https://YOUR-USERNAME.github.io/abu-raihan-portfolio/`.

1. Sign in at [https://github.com](https://github.com).
2. Click **New repository**.
3. Name the repository `abu-raihan-portfolio` (or choose another name). Set it to **Public**.
4. Click **Create repository**.
5. On the new repository page, choose **Add file → Upload files**.
6. Open the downloaded project folder on your computer. Select and upload the files and the `assets` folder inside it. Upload the files themselves, including `index.html`, `data.js`, `script.js`, `styles.css`, `README.md`, `.nojekyll` and the `assets` folder. Do not upload the ZIP file only.
7. Add a short commit message such as `Add portfolio website`, then click **Commit changes**.
8. In the repository, open **Settings → Pages**.
9. Under **Build and deployment**, choose **Deploy from a branch**.
10. Select branch **main** and folder **/ (root)**, then click **Save**.
11. Wait for GitHub Pages to publish the site. The website address will appear in the Pages settings.

GitHub may take a few minutes to publish the first version. You do not need to buy web hosting.

## 4. How to update the live website later

1. Open your repository on GitHub.
2. Click `data.js`.
3. Click the pencil icon to edit.
4. Change the text you want to update. Keep the quotation marks and commas.
5. Click **Commit changes**.
6. GitHub Pages will automatically refresh the website after the change is published.

You can also edit `data.js` on your computer and upload the revised file to replace the old one.

## 5. Before making the website public

- Add your LinkedIn and Google Scholar URLs to `data.js`.
- Check the spelling of names, dates, titles and publication details.
- Your phone number is intentionally **not included** in the website files, so it will not appear publicly. Add it only if you decide you want it published.
- Referee names, phone numbers and email addresses from the CV have intentionally not been included in the website.
- The original CV PDF is not included as a public download, to avoid publishing referee contact details unintentionally.

## 6. Which file does what?

| File | Purpose |
| --- | --- |
| `index.html` | The page structure and section order |
| `styles.css` | Colours, fonts, layout and mobile design |
| `script.js` | Displays the content and controls the menu, theme and animations |
| `data.js` | **Your content — edit this file for normal updates** |
| `assets/favicon.svg` | Small icon shown in the browser tab |
| `.nojekyll` | Helps GitHub Pages serve the files as intended |

## Notes

- No build tools, paid themes, database or JavaScript frameworks are required.
- The website adapts to mobile phones, tablets and desktop screens.
- A light/dark theme switch is included.
- Your LinkedIn, Google Scholar and GitHub links stay hidden until you add their URLs in `data.js`.
