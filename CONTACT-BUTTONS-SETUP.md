# Contact buttons setup

The Contact section now supports WhatsApp and LinkedIn message buttons.

1. Copy `.env.example` to `.env` in the project root.
2. Set `VITE_WHATSAPP_NUMBER` to your full international WhatsApp number using digits only (no `+`, spaces or hyphens). For Sri Lanka, include country code `94`.
3. Set `VITE_LINKEDIN_URL` to your public LinkedIn profile URL. This is used for the “Message on LinkedIn” button when no direct message URL is supplied.
4. Optionally set `VITE_LINKEDIN_MESSAGE_URL` to a direct LinkedIn message/compose URL if you have one.
5. Restart Vite after changing `.env`: `npm run dev`.

The WhatsApp button opens a chat with a pre-filled introduction. The LinkedIn button opens your configured LinkedIn URL. The buttons remain hidden until their corresponding values are configured, so the site never publishes invented contact details.
