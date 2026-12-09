# Warm Welcome

hii

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/2f53e895-f4ba-4474-9faa-b0c4747a77c5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Project enquiry email

The contact form sends enquiries to `info@archvellodesign.com` using Resend. To enable delivery:

1. Create a Resend API key and verify the domain used by the sender address.
2. Set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` as server-side environment variables in the hosting platform. `RESEND_FROM_EMAIL` must be an address on the verified domain, for example `Archvello Design <enquiries@your-verified-domain.com>`.
3. For local development, set both variables in the shell before running `npm run dev`. Do not use `VITE_` prefixes or expose the API key to the browser.

The form reports success only after Resend accepts the message. If these variables are missing or email delivery fails, visitors are asked to email the business directly.
