# AeriaApp

AeriaApp is a cross-platform **peer-to-peer payments app prototype** built with Expo and React Native. It demonstrates what a digital wallet experience could look like: view a balance, find a nearby person, enter a payment amount, review the details, and see a confirmation.

**Live web demo:** [https://aeriaapp.vercel.app](https://aeriaapp.vercel.app)

Vercel team access protection may require you to sign in to view it.

## Important: this is only a demo

This project is a UI and interaction prototype, **not a real banking or payment app**.

- No real money is moved. Payments, balances, recipients, and transaction records are sample data.
- There is no backend, database, payment processor, or real account system.
- Sign in accepts any non-empty email and password. Sign-up does not create a persistent account, and password reset does not send an email.
- Biometric and payment confirmation flows are demonstrations; they do not authorize a real account or transaction.
- Several actions—including Request, Scan, Add Money, Rewards, profile editing, and some settings—are placeholders.

Do not enter real passwords, financial details, or other sensitive information.

## What you can explore

- **Authentication screens:** sign in, sign up, forgot password, and a biometric sign-in option.
- **Wallet home:** sample balance, recent activity, animated cards, and quick actions.
- **Send-money demo:** a short simulated nearby-user search, recipient selection, amount and optional note, payment review, and success screen.
- **Transaction history:** sample sent and received transactions, search, filters, transaction details, and receipt sharing.
- **Profile and settings:** sample profile, logout, and local preference toggles.

The app uses sample users and transactions in [`src/utils/mockData.js`](src/utils/mockData.js). The payment flow is implemented in [`src/screens/PaymentScreen.js`](src/screens/PaymentScreen.js), [`src/screens/PaymentConfirmationScreen.js`](src/screens/PaymentConfirmationScreen.js), and [`src/screens/SuccessScreen.js`](src/screens/SuccessScreen.js).

## Technology

- **Language:** JavaScript with JSX (no TypeScript)
- **Framework:** React Native with Expo
- **Targets:** Web, iOS, and Android
- **Navigation:** React Navigation
- **UI:** React Native styles, Expo Linear Gradient, vector icons, and animation libraries
- **Local demo sign-in state:** AsyncStorage

## Run locally

Install dependencies:

```sh
npm ci
```

Start Expo and scan the QR code with Expo Go:

```sh
npx expo start
```

Or start a specific target:

```sh
npm run web
npm run ios
npm run android
```

The iOS and Android simulator commands require Xcode and Android Studio, respectively.

## Deploy the web version to Vercel

The Vercel project is connected to this GitHub repository. Pushes to the production branch deploy the web app; other branches create preview deployments.

For a new Vercel project, use:

- **Framework Preset:** Other
- **Install Command:** `npm ci`
- **Build Command:** `npx expo export --platform web`
- **Output Directory:** `dist`

Vercel hosts the web build only. To create native iOS or Android builds, use Expo Application Services (EAS Build and Submit).
