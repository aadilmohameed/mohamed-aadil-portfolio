# Mohamed Aadil — Cyber Security Consultant Portfolio

A Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion portfolio, deployed on
Netlify. The contact form sends email entirely from the browser using the **EmailJS Browser SDK**
— there is no backend server, API route, or Netlify Function involved.

---

## Tech Stack

- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons
- EmailJS Browser SDK (`@emailjs/browser`) for the contact form
- Deployed on Netlify via `@netlify/plugin-nextjs`

---

## 1. Install dependencies

```bash
npm install
```

This installs `@emailjs/browser` along with the rest of the project's dependencies.

---

## 2. Set up EmailJS

The contact form (`components/ContactForm.tsx`) sends two emails per submission:

1. **Enquiry notification** → sent to you (Mohamed Aadil), with the visitor's details.
2. **Auto-reply** → sent back to the visitor, confirming receipt.

### 2.1 Create an EmailJS account

1. Go to [https://www.emailjs.com](https://www.emailjs.com) and sign up (the free tier is enough
   for a personal portfolio).
2. Verify your email address.

### 2.2 Create an Email Service

1. In the EmailJS dashboard, go to **Email Services → Add New Service**.
2. Connect the inbox you want to send from/to (Gmail, Outlook, or any supported provider work
   fine — Gmail is the simplest to set up).
3. Note the **Service ID** shown after creation (e.g. `service_abc1234`). You'll need this for
   `NEXT_PUBLIC_EMAILJS_SERVICE_ID`.

### 2.3 Create the "enquiry notification" template

1. Go to **Email Templates → Create New Template**.
2. Switch to the code/HTML view and paste the contents of
   [`emailjs-templates/enquiry-notification.html`](./emailjs-templates/enquiry-notification.html).
3. Set the template fields (top of the editor):
   - **Subject:** `New Portfolio Enquiry — {{subject}}`
   - **To email:** your own inbox, typed directly (e.g. `aadil2305b@gmail.com`) — do **not** use
     a variable here, this one always goes to you.
   - **From name:** `{{name}}`
   - **Reply To:** `{{reply_to}}` (so hitting "Reply" in your inbox replies straight to the
     visitor)
4. Save the template and note its **Template ID** (e.g. `template_notify123`). This goes into
   `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`.

### 2.4 Create the "auto-reply" template

1. Create a second template the same way, pasting
   [`emailjs-templates/auto-reply.html`](./emailjs-templates/auto-reply.html).
2. Set the template fields:
   - **Subject:** `Thanks for reaching out, {{name}}`
   - **To email:** `{{email}}` — this one **does** use a variable, since it goes back to the
     visitor who submitted the form.
   - **From name:** `Mohamed Aadil`
   - **Reply To:** your own inbox (e.g. `aadil2305b@gmail.com`)
3. Save and note its **Template ID** (e.g. `template_autoreply1`). This goes into
   `NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID`.

### 2.5 Get your Public Key

1. Go to **Account → General**.
2. Copy the **Public Key** shown there. This goes into `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`.
3. (Optional but recommended) Under **Account → Security**, add your production domain
   (e.g. `mohamedaadil.com`) and `localhost` to the allowlist so the public key can only be used
   to send from those origins.

---

## 3. Configure environment variables

Copy the example file:

```bash
cp .env.local.example .env.local
```

Fill in the four values from the steps above:

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_abc1234
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_notify123
NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID=template_autoreply1
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key_here
```

**Why `NEXT_PUBLIC_`?** This form is sent entirely client-side (EmailJS Browser SDK, no backend),
so Next.js needs to inline these values into the browser bundle at build time — that's exactly
what the `NEXT_PUBLIC_` prefix does. The EmailJS Public Key is designed to be exposed in the
browser; it can't do anything on its own without your Service + Templates configured on your
account, and you can further restrict it to your domain in step 2.5 above.

`.env.local` is already covered by `.gitignore` — never commit real keys.

---

## 4. Run locally

```bash
npm run dev
```

Visit `http://localhost:3000/contact` and submit the form to test end-to-end (see Testing below).

---

## 5. Deploy to Netlify

1. Push the repository to GitHub.
2. In Netlify: **Add new site → Import an existing project → GitHub**, and select the repo.
3. Build settings (should be auto-detected via `netlify.toml`):
   - Build command: `npm run build`
   - Publish directory: `.next`
4. Before the first deploy (or any time after), go to **Site configuration → Environment
   variables** and add the same four variables from step 3:
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
5. Trigger a deploy (or redeploy if you added the variables after the first build —
   `NEXT_PUBLIC_` variables are baked in at build time, so a rebuild is required after changing
   them).

Netlify Forms is no longer used for the contact form and can be left disabled; no server-side
form detection or Netlify Function is required for this to work.

---

## 6. Testing

1. **Local test:** run `npm run dev`, go to `/contact`, and submit the form with a real email
   address you can check. You should see:
   - The button disable itself and show a spinner with "Sending...".
   - A success toast in the top-right corner.
   - The form area replaced by the "Message Sent" success animation.
   - An email arriving in your inbox (the enquiry notification).
   - A confirmation email arriving in the address you submitted (the auto-reply).
2. **Validation test:** try submitting with an empty field, an invalid email (e.g. `notanemail`),
   or a message under 10 characters — each field should show its own inline error and no request
   should be sent.
3. **Double-submit test:** click "Send Message" rapidly more than once — only one email should be
   sent (the button disables immediately and a submission lock prevents re-entry).
4. **Spam field test:** the form includes a hidden honeypot field (`company`). It's invisible and
   unreachable by keyboard for real visitors; if a script fills it in, submission is silently
   accepted on the UI without actually sending email.
5. **Production test:** after deploying to Netlify with the environment variables set, repeat the
   local test steps against the live URL.
6. **Error-state test:** temporarily set an invalid `NEXT_PUBLIC_EMAILJS_SERVICE_ID` locally and
   confirm the form shows the professional error message and error toast instead of crashing.

---

## Project Structure

```
app/                Next.js App Router pages
components/          Shared UI components (incl. ContactForm.tsx)
lib/                 Site content and data (services, projects, skills, etc.)
emailjs-templates/   Ready-to-paste EmailJS HTML templates
public/              Static assets, resume PDFs
.env.local.example   Environment variable reference (copy to .env.local)
```
