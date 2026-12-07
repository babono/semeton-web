# Semeton — website

Marketing, support and legal site for **Semeton**, the in-person icebreaker app for iPhone.
Built with Next.js 16 (App Router), Tailwind CSS 4, and Notion as the support inbox.

## Pages

| Route          | Purpose                                                                  |
| -------------- | ------------------------------------------------------------------------ |
| `/`            | Landing page (App Store **Marketing URL**)                               |
| `/support`     | Quick help + contact form → Notion (App Store **Support URL**)           |
| `/privacy`     | Privacy Policy (App Store **Privacy Policy URL**)                        |
| `/terms`       | Terms of Use (also linkable as the EULA / Terms in the app description)  |
| `/join/[code]` | Web fallback for invite links: opens `semeton://join/CODE` or the store |

`/sitemap.xml`, `/robots.txt`, the favicon/Apple touch icon and the Open Graph image are generated automatically.

## Develop

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
```

## Environment variables

| Variable                     | Required | Notes                                                        |
| ---------------------------- | -------- | ------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`       | yes      | e.g. `https://semeton.app`. Used for canonical URLs and OG.  |
| `NEXT_PUBLIC_APP_STORE_URL`  | later    | Leave empty until approved — buttons show "Coming soon".     |
| `NEXT_PUBLIC_SUPPORT_EMAIL`  | no       | Shown next to the support form if set.                       |
| `NOTION_TOKEN`               | yes      | Notion internal integration secret.                          |
| `NOTION_SUPPORT_DATABASE_ID` | yes      | ID of the support database.                                  |

## Set up the Notion support inbox

1. Go to <https://www.notion.so/profile/integrations> → **New integration** (internal).
   Give it the **Insert content** capability. Copy the secret into `NOTION_TOKEN`.
2. Create a full-page database (e.g. "Semeton Support") with these properties — names must match exactly:

   | Property  | Type   |
   | --------- | ------ |
   | `Name`    | Title  |
   | `Email`   | Email  |
   | `Topic`   | Select |
   | `Message` | Text   |
   | `Device`  | Text   |
   | `Status`  | Select |

   Select options are created automatically on first use (`Status` starts as `New`).
3. On the database page: **••• → Connections → Add connection** → pick your integration.
4. Copy the database ID from its URL (`notion.so/<workspace>/<DATABASE_ID>?v=…`, the 32-character part) into `NOTION_SUPPORT_DATABASE_ID`.

If the variables are missing, the form shows a friendly "not set up yet" message and logs an error on the server.

## Deploy (Vercel)

1. Import this repo on Vercel (framework preset: Next.js).
2. Add the environment variables above for Production.
3. Add your custom domain, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

## App Store Connect checklist

- **Support URL:** `https://<your-domain>/support`
- **Marketing URL:** `https://<your-domain>/`
- **Privacy Policy URL:** `https://<your-domain>/privacy`
- After approval, set `NEXT_PUBLIC_APP_STORE_URL` to the app's listing and redeploy.
  You can also swap the App Store button for Apple's official badge from
  <https://tools.applemarketingtools.com>.

## Invite links

The app currently shares `semeton://join/CODE`, which isn't clickable in many apps.
If you switch the share text to `https://<your-domain>/join/CODE`, people get a tappable
link that opens the app (or points to the App Store). For a seamless jump straight into the
app, add Universal Links later (an `apple-app-site-association` file plus the Associated
Domains entitlement).
