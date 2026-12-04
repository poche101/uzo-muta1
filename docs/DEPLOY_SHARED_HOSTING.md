# Deploying to shared hosting (cPanel)

The site runs as a Node.js app. Inquiries and registrations are stored in your hosting
account's MySQL database; Supabase is not used. Visit **/admin** to read them.

Requirements: cPanel with **Setup Node.js App** (Node 20+), and MySQL databases.

## 1. Create the database
cPanel → **MySQL Databases**: create a database and a user, and add the user to the database
with all privileges. Note the full names (they are prefixed, e.g. `cpuser_uzo`). The app creates
its tables itself on first use (`database/schema.sql` has the same SQL if you prefer phpMyAdmin).

## 2. Build on your computer (Git Bash)
```bash
npm install
npm run build:host
```
This creates `.output/` containing the server, `public/` assets and `app.mjs`.

## 3. Zip and upload
```bash
cd .output
tar -a -cf ../uzomuta-deploy.zip *
```
In cPanel → **File Manager**, upload `uzomuta-deploy.zip` to the app root (e.g. `/home/USER/uzomuta`)
and **Extract** it, so `app.mjs`, `server/` and `public/` sit directly in that folder.

## 4. Create the Node.js app
cPanel → **Setup Node.js App** → **Create Application**:
- Node.js version: 22 (or highest available)
- Application mode: Production
- Application root: the folder from step 3
- Application URL: your domain
- Application startup file: `app.mjs`

Add these **environment variables**:

| Name | Value |
| --- | --- |
| `DATABASE_URL` | `mysql://cpuser_dbuser:URL_ENCODED_PASSWORD@localhost:3306/cpuser_uzo` |
| `ADMIN_PASSWORD` | a long, unique password for /admin |
| `ADMIN_SESSION_SECRET` | optional random string |

In the password, encode special characters: `@` → `%40`, `/` → `%2F`, `:` → `%3A`, `#` → `%23`.

Click **Run / Restart**. Visit the site, send a test inquiry, then open `/admin` and sign in.

## Updating later
Re-run steps 2–3 (replace the files in the app root) and press **Restart** in Setup Node.js App.

## Local development
Create `.env.local` from `.env.example` (needs a local MySQL, e.g. XAMPP or Laragon), then `npm run dev`.

## Notes
- Sessions last 8 hours; 5 wrong passwords lock sign-in for 15 minutes.
- Changing `ADMIN_PASSWORD` signs everyone out.
- Use HTTPS (free SSL in cPanel) so the login cookie is sent securely.
