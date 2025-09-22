
# BobbyPlast - Next.js & Firebase Project

This project is a modern, full-stack web application built for BobbyPlast, a company specializing in high-quality PVC and aluminum solutions. The application is developed using Next.js for the frontend and Firebase for the backend services.

## Key Features

- **Dynamic Content Management**: A complete admin panel allows for easy management of products, services, blog posts, projects, testimonials, and general site settings.
- **Bilingual Support (EN/BG)**: The entire application, including the admin panel, supports both English and Bulgarian.
- **AI-Powered Content Generation**: Utilizes Genkit to automatically translate content and generate blog post previews, streamlining the content creation process.
- **Interactive UI**: Features an interactive price calculator, animated components using GSAP and Framer Motion, and a modern UI built with ShadCN and Tailwind CSS.
- **Secure Backend**: Leverages Firebase Authentication and Firestore Security Rules to protect data and manage admin roles.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Animations**: [GSAP](https://gsap.com/) & [Framer Motion](https://www.framer.com/motion/)
- **Backend & Database**: [Firebase](https://firebase.google.com/) (Firestore, Authentication, Storage via ImgBB)
- **Generative AI**: [Genkit](https://firebase.google.com/docs/genkit)
- **Form Management**: [React Hook Form](https://react-hook-form.com/) with [Zod](https://zod.dev/) for validation
- **Deployment**: Firebase App Hosting

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env.local` file in the root of the project and add your Firebase project configuration and other necessary API keys. You can get the Firebase config from your Firebase project settings.

    ```
    # Firebase Client SDK Config
    NEXT_PUBLIC_FIREBASE_API_KEY=...
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
    NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
    NEXT_PUBLIC_FIREBASE_APP_ID=...

    # Firebase Admin SDK (for server-side operations)
    FIREBASE_SERVICE_ACCOUNT_KEY=...

    # Image Uploading Service (ImgBB)
    NEXT_PUBLIC_IMGBB_API_KEY=...
    
    # Google reCAPTCHA
    NEXT_PUBLIC_RECAPTCHA_SITE_KEY=...
    RECAPTCHA_SECRET_KEY=...
    ```

### Running the Development Server

To run the Next.js frontend application:

```bash
npm run dev
```

This will start the development server, usually on `http://localhost:9002`.
