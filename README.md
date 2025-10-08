# AmbagPH

## Core Features:

- User Profile and Verification: Allow users to create profiles as donors or recipients, with a mandatory verification process for recipients using government ID and document uploads. Verification badges are awarded upon successful validation to enhance trust.
- Donation Campaign Creation: Enable verified recipients to create campaigns with a title, detailed story, target amount, and multimedia uploads (photos/videos).
- Campaign Discovery: Implement browsing, search, and filtering options for donors to find campaigns by categories (e.g., Health, Education) and region.
- Secure Payment Processing: Integrate local payment gateways (GCash, Maya, PayMongo, Xendit) and global options (PayPal, Credit/Debit cards) for one-time and recurring donations with a low minimum amount.
- Transparency and Impact Tracking: Display real-time progress bars on campaign pages, enable recipients to post updates (text/photos), and provide donors the option for anonymity.
- Community Interaction: Implement a public comment section on campaign pages for donors to leave messages of support, with moderation controls for recipients.
- Personalized Thank-You Notes/Videos: Allow recipients to create thank-you messages using generative AI tools, addressing each donor personally to show appreciation and enhance engagement. The LLM tool will reason over available info about each donor.

## Style Guidelines:

- Primary color: oklch(0.4650 0.1470 24.9381)
- Background color: oklch(0.9779 0.0042 56.3756)
- Accent color: oklch(0.9619 0.0580 95.6174)
- Headline font: 'Libre Baskerville' serif, for headlines to convey elegance.
- Body font: 'Poppins' sans-serif, for body to ensure readability.
- Use clean and recognizable icons, ensuring they are intuitive and align with the platform's overall design, for improved user navigation and experience.
- Design a well-structured layout that presents information clearly and logically, prioritizing ease of navigation for both donors and recipients. Employ a grid-based system for consistent spacing and alignment.

## Backend/Datastore Schema
Here is a high-level overview of the datastore schema. For more details, see `docs/backend.json`.

-   **User Profiles:** Stored in a `userProfiles` collection.
-   **Donation Campaigns:** Stored under the recipient's profile using a subcollection called `donationCampaigns`.
-   **Donations:** Stored as a subcollection of the respective donation campaign (`/userProfiles/{recipientId}/donationCampaigns/{campaignId}/donations/{donationId}`).
-   **Campaign Updates and Comments:** Stored as subcollections under the respective campaign (`/userProfiles/{recipientId}/donationCampaigns/{campaignId}/updates/{updateId}` and `/userProfiles/{recipientId}/donationCampaigns/{campaignId}/comments/{commentId}`).
-   **ThankYouNotes:** Stored as a subcollection of donations (`/userProfiles/{recipientId}/donationCampaigns/{campaignId}/donations/{donationId}/thankYouNotes/{thankYouNoteId}`).

## Getting Started

This is a Next.js project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start by editing the page at `src/app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.
