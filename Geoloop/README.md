# GeoLoop

GeoLoop is an Expo + React Native app with a clean app-first folder structure.

## Project Structure

```text
Geoloop/
  index.js
  app.json
  package.json
  app/
    _layout.jsx
    index.js
    (auth)/
      _layout.jsx
      SplashScreen.js
      AccessPortalScreen.js
    (tabs)/
      _layout.jsx
      DashboardScreen.js
      LiveTrackingScreen.js
      MissionsScreen.js
      LeaderboardScreen.js
      profile/
        _layout.jsx
        index.js
        settings.js
  assets/
    fonts/
    images/
  components/
    common/
      ThemeToggleButton.js
  constants/
    .gitkeep
  context/
    ThemeContext.js
  data/
    appData.js
    screens.js
  scripts/
    download_screens.js
```

Navigation is handled by Expo Router layouts and route files inside `app/` (no separate navigation folder).

## How To Run

1. Open terminal in project folder:

```bash
cd Geoloop
```

2. Install dependencies:

```bash
npm install
```

3. Start Expo dev server:

```bash
npm start
```

4. Run on your target platform:

```bash
npm run android
npm run ios
npm run web
```

## Notes

- For a physical Android/iOS device, install Expo Go and scan the QR code from `npm start`.
- If Metro cache causes stale output, restart with:

```bash
npx expo start -c
```

- If PowerShell blocks `npm` with an execution policy error, run commands in Command Prompt, or run:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```
