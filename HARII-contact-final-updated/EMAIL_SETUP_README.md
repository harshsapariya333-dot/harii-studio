# HARII Studio — Contact Email Setup

The contact form is prepared to use Web3Forms and send enquiries to the email address used when creating the Web3Forms access key.

## One-time setup

1. Open https://web3forms.com/ and create a free form/access key using **harshsapariya00@gmail.com**.
2. Verify that Gmail address if Web3Forms asks you to.
3. Copy the Access Key that Web3Forms provides.
4. In this project folder (`sitework_v3`), create a file named `.env.local`.
5. Add this line, replacing the example text with your real key:

   `VITE_WEB3FORMS_ACCESS_KEY=YOUR_REAL_ACCESS_KEY`

6. Save the file. Stop the Vite server if it is running, then start it again with `npm run dev`.
7. Submit one test message on the website and check the Gmail Inbox and Spam folders.

## Important

- Do not share your real access key publicly. The `.env.local` file is excluded by `.gitignore`.
- The free Web3Forms plan currently advertises up to 250 submissions per month.
- A success message is shown only after Web3Forms returns a successful response. A fifteen-second timeout means delivery is not confirmed if the service takes longer.
- The website code cannot complete the account verification or create the access key on your behalf.

## When you put the site online (Netlify / Vercel / GitHub Pages)

`.env.local` is NOT uploaded (it is in `.gitignore`), so the live site will not have your key unless you add it in your hosting dashboard:

1. Open your hosting project -> Settings -> Environment variables.
2. Add `VITE_WEB3FORMS_ACCESS_KEY` with your real access key.
3. Redeploy (Vite puts the key into the code at build time, so a new build is required).
4. Send a test message from the live site and check Inbox + Spam.
