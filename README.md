# Purpose
This repository is the base template that should be used for all future businesses, including basic files such as navbar, footer, and other configs.

# Business Name

Replace this README with business-specific details.

---

## 🚀 Overview

Short description of the business and what this website is for.

Example:
"This website serves as the official online presence for [Business Name], showcasing services, contact information, and brand identity."

---

## 🛠 Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Hosted on Vercel

---

## 📂 Project Structure

- `src/app` → App Router (homepage, layout, globals)
- `src/app/pages` → Site pages (About, Contact, etc.)
- `src/lib/components` → Shared UI components (Navbar/Footer)
- `public` → Static assets

---

## 🧑‍💻 Development

Install dependencies:

```bash
npm install
npm install --save-dev @types/react
```

Run locally:

```bash
npm run dev
```

---

## ✏️ Customization Checklist

- [ ] Replace Business Name in navbar + footer
- [ ] Update metadata in `src/app/layout.tsx`
- [ ] Replace homepage content (`src/app/page.tsx`)
- [ ] Update About + Contact pages (`src/app/pages/*`)
- [ ] Replace favicon + assets in `public/`
- [ ] Update SEO metadata
- [ ] (Optional) Update Novus credit link text / URL in the footer

## Customer accounts and the blog

Set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in the deployment and local development environments. Apply the SQL files in `supabase/migrations` in order to a dedicated Supabase project.

Enable email sign-ins and account creation in Supabase Auth. Configure production SMTP and include `{{ .Token }}` in the Magic Link email template so the sign-in page can verify emailed codes. The shop needs only the publishable key. Account sessions use Supabase’s access-token lifetime.

After the owner signs in once and verifies their email, grant that specific Supabase user ID owner access using the SQL editor:

```sql
insert into chey_private.owners (user_id)
values ('OWNER_USER_UUID');
```

The owner can then open **Owner dashboard** from **Account** to write or publish posts and view verified customer accounts.

### Purchase history and rewards

For a confirmed purchase, the owner records the order using the customer’s verified account email and a unique order reference. Enter the merchandise payment after discounts and before tax and delivery. Record any rewards applied to that order in $5 increments. Each $50 in recorded merchandise payments earns $5. Unused spend carries forward. This workflow uses the existing phone-order process.
