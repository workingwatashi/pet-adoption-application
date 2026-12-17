# Paws & Homes — Pet Adoption & Foster Application

A friendly, responsive PHP web application for a classroom project. Applicants can share their contact details, choose whether they want to adopt or foster, select a pet preference, and describe their home and lifestyle. A successful submission displays a printable **Adoption Profile Summary**.

> This is a classroom demonstration. It does not save or email submissions. Please test with made-up information, not real personal details.

## Features

- Applicant information: name, Gmail address, 10-digit phone, and city/location.
- Application type: Adopt, Foster, or Either.
- Pet choice cards for Dog, Cat, Small Pet, or Any Pet, with inline SVG illustrations.
- Preferred age, home type, daily hours at home, experience level, and a short reason.
- Friendly client-side validation with inline messages, plus matching PHP server-side validation.
- Light and dark themes. Your selection is kept in the browser using `localStorage`.
- Live hours slider and reason character count.
- On success, PHP creates a reference number and submission date/time and displays a print-ready profile summary.
- The print button opens the browser’s print dialog, where you can choose **Save as PDF**.

## Project files

```text
student-registration-app/
├── index.php                 # Form, server-side validation, and result summary
├── assets/
│   ├── css/
│   │   └── style.css         # Layout, themes, responsive styles, print styles
│   └── js/
│       └── app.js            # jQuery interactions and browser-side validation
└── README.md                 # This guide
```

## Technologies

- **HTML** provides page structure and form controls. It is written in `index.php` alongside PHP.
- **CSS** styles the page, pet cards, light/dark themes, and print layout.
- **JavaScript** handles browser-side validation, loading feedback, and theme changes.
- **jQuery** updates the live character count and slider value and connects interaction handlers. jQuery 3.7.1 is loaded from its CDN.
- **PHP** receives form values with `$_POST`, validates them on the server, escapes displayed values with `htmlspecialchars()`, and renders the summary.

## Run locally

You need PHP 8 or later installed, or a local web server package that includes PHP such as XAMPP. Opening `index.php` directly as a file will not run PHP.

### With PHP installed

1. Open this project folder in VS Code.
2. Choose **Terminal → New Terminal**. Make sure the terminal is in the `student-registration-app` folder.
3. Check PHP is available:

   ```powershell
   php --version
   ```

4. Start PHP’s local development server:

   ```powershell
   php -S localhost:8000
   ```

5. Visit [http://localhost:8000](http://localhost:8000) in your browser.
6. Stop the server with **Ctrl+C** in the terminal when finished.

PHP’s built-in server is for local development and testing, not for hosting a public production site. See the [PHP manual](https://www.php.net/manual/en/features.commandline.webserver.php).

### With XAMPP

1. Copy the whole `student-registration-app` folder into XAMPP’s `htdocs` directory.
2. Open XAMPP Control Panel and start **Apache**.
3. Visit [http://localhost/student-registration-app/](http://localhost/student-registration-app/).

## Test the form

Try the following in your local browser:

1. Submit an empty form; required fields should show friendly errors.
2. Enter an invalid email or a non-Gmail address; the form should ask for a valid `@gmail.com` address.
3. Enter a phone number that is not ten digits. Spaces and dashes are allowed in an otherwise valid number.
4. Type fewer than 20 characters in the reason field; the form should ask for more detail.
5. Complete all fields and submit. The summary should show the submitted information, pet badge, reference number, and submission date/time.
6. Switch to dark mode, submit the form, and confirm the theme remains selected after the page reloads.
7. On the successful summary, select **Print / Save as PDF** and check that the print view contains the summary without the form or page decoration.
8. Resize the browser to check the mobile layout.

## Save the project to GitHub

GitHub stores the source code and its history. Create an empty repository on GitHub named something like `pet-adoption-application`. Leave **Add a README**, license, and `.gitignore` unchecked because this project already has a README.

In VS Code, open the project folder, then choose **Terminal → New Terminal**. If this folder is not yet a Git repository, run:

```powershell
git init -b main
git add index.php assets/css/style.css assets/js/app.js README.md
git commit -m "Create pet adoption application"
git remote add origin https://github.com/YOUR-USERNAME/pet-adoption-application.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. GitHub may ask you to sign in. These are one-time setup commands; do not run `git init` or `git remote add origin` again once configured.

To save future changes, use:

```powershell
git add .
git commit -m "Describe your change"
git push
```

Keep passwords and hosting credentials out of the repository. GitHub’s guide to adding a local project is [here](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github).

## Deploy to PHP hosting

GitHub itself stores this project but does not run the PHP. **GitHub Pages cannot host this app**, because it does not support server-side PHP. See [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

For a simple classroom deployment, use a PHP shared host. [InfinityFree](https://www.infinityfree.com/) currently advertises PHP hosting; its account setup, availability, and free-plan limits may change, so check its current terms.

1. Create an account with a PHP hosting provider and set up a site address.
2. Open the provider’s File Manager or connect using the FTP details from its control panel.
3. Open the website document root. It is commonly named `htdocs` or `public_html`.
4. Upload the **contents** of this project folder into that document root. The final remote layout should be:

   ```text
   htdocs/
   ├── index.php
   └── assets/
       ├── css/style.css
       └── js/app.js
   ```

   Make sure `index.php` is directly inside the document root and the `assets` folder is beside it. Do not upload the project folder as an extra nested folder unless you want the website URL to include that folder name.

5. Visit the public website address. Submit one valid test application and check the summary, theme toggle, and styling. If the provider offers HTTPS, use and test the HTTPS address.
6. For future updates, push to GitHub and upload the changed files to your host again. With this manual upload process, a GitHub push does not automatically update the hosted copy.

A provider’s file upload rules can differ; for example, see this [InfinityFree support discussion about the `htdocs` folder](https://forum.infinityfree.com/t/file-uploading-issue/122046). Render also supports PHP deployments from a Git-connected Docker service, which requires a Dockerfile and additional setup; see [Render’s PHP hosting guide](https://render.com/hosting/php).

## Notes and limits

- Form entries are displayed in the response only. There is no database, email delivery, or permanent application storage.
- Do not use real personal details while demonstrating the project publicly.
- jQuery and the Google Fonts are loaded from external CDNs and require an internet connection. The PHP form processing runs on the server.
- The phone input is validated after spaces and dashes are removed and must contain exactly ten digits.
- Server-side checks are essential: browser-side JavaScript can be bypassed, so PHP validates the submitted values again.
