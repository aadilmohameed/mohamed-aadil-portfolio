# Mohamed Aadil — Cybersecurity Portfolio

Premium Next.js portfolio for Mohamed Aadil, aligned to the consolidated Cyber Security Specialist resume.

## Local setup

1. Install Node.js and npm.
2. Run `npm ci`.
3. Copy `.env.local.example` to `.env.local` and configure the EmailJS values from your EmailJS account.
4. Confirm `NEXT_PUBLIC_WHATSAPP_NUMBER` is the correct public Saudi contact number.
5. Run `npm run dev` for local review.
6. Run `npm run build` before production deployment.

## Netlify deployment

The project includes `netlify.toml` and the Netlify Next.js adapter. Configure the EmailJS environment variables in Netlify Site configuration > Environment variables before deploying. The WhatsApp number is also present as a public fallback in `lib/site.ts` and `.env.local.example`.

## Resume

The Resume page contains one consolidated PDF:
`public/resumes/Mohamed_Aadil_Cyber_Security_Specialist.pdf`

## Security

Never commit `.env.local`, private credentials, or client-confidential evidence. The deployment archive excludes `.env.local`, Git history, `node_modules`, and Next.js build output.

## Verification

The source package has been updated, but a clean dependency installation and production build must complete before publishing. The deployment package does not include production secrets or Netlify account access.


## Getting Hired Before Ramadan campaign

Portfolio 2.0 includes a featured personal career initiative at `/campaign`, promoted on the homepage and Blog page. Campaign copy and the editable roadmap/journal seed entry are maintained in `lib/campaign.ts`. Add future journal entries only after the corresponding activity has happened, and add actual LinkedIn post URLs when available.

The campaign is a personal initiative and is not company-sponsored. This source package is independent of the existing live portfolio; do not connect it to or overwrite the existing Netlify site.
