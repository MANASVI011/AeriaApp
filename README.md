# AeriaApp

AeriaApp is an Expo / React Native sample app for iOS, Android, and web.

**Live web app:** [https://aeriaapp.vercel.app](https://aeriaapp.vercel.app)

Vercel team access protection may require signing in to view it.

> **Demo authentication:** Sign in accepts any non-empty email and password. Authentication and app data are simulated locally; there is no production backend. Do not enter real passwords or payment details.

## Run locally

Install dependencies:

```sh
npm ci
```

Start the Expo development server and scan its QR code with Expo Go:

```sh
npx expo start
```

Or start a specific target:

```sh
npm run web
npm run ios
npm run android
```

iOS and Android simulator commands require Xcode and Android Studio, respectively.

## Deploy the web app to Vercel

Import the GitHub repository in Vercel and configure the project:

- **Framework Preset:** Other
- **Install Command:** `npm ci`
- **Build Command:** `npx expo export --platform web`
- **Output Directory:** `dist`

The export command creates the static web build in `dist`. Connecting the Vercel project to GitHub enables automatic deployments for pushes to the production branch and preview deployments for other branches.

Alternatively, deploy a preview from the CLI after linking the project:

```sh
vercel link --repo
vercel deploy
```

Vercel deploys the web version only. For native iOS or Android releases, use Expo Application Services (EAS Build and Submit).
