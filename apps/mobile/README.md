# ClimateOS Africa — Mobile App

Expo / React Native client for farmers and field officers. It is intentionally
outside the root npm workspace so the main monorepo install stays light.

## Screens

| Screen | Data source |
| --- | --- |
| Home | `/integrations/weather`, `/climatepulse/alerts` |
| Map | Layer catalog (production swaps in `react-native-maps`) |
| My Farm | `/climateshield/farms` |
| Alerts | `/climatepulse/alerts` |
| AI Assistant | `/integrations/ai/advise` |
| Insurance | `/climateinsurance/crop-policies` |
| Loans | `/climatefinance/loans` |
| Market | `/climatemarket/listings` |
| Profile | `/auth/me`, sign out |

## Run

```bash
cd apps/mobile
npm install
EXPO_PUBLIC_API_URL=http://<your-lan-ip>:4000/api npx expo start
```

`localhost` works only on an iOS simulator or the web target. On a physical
device use the machine's LAN address, because the phone cannot reach the
development machine's loopback interface.

## Session

The app stores the access token from `POST /auth/login` in `expo-secure-store`
and sends it as a bearer token. Refresh tokens stay on the web PWA, where
HttpOnly cookies are available. Re-authenticate when the access token expires.

## Offline

Screens keep the last successful response in component state and fail closed to
an empty list with an explanatory message. The full offline write queue and
service worker run in the web PWA (`apps/web`); the mobile app is a thin,
read-mostly companion in this release.
