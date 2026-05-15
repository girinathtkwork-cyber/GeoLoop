# 🔄 React Native Revision Guide — GeoLoop Edition

> Every concept below is explained using **your actual GeoLoop code**. No generic examples.

---

## Module 1: Project Structure — What Each Folder Does

```
Geoloop/
├── index.js              ← 🚀 TRUE ENTRY POINT (bootstraps everything)
├── app.json              ← ⚙️ App config (name, icons, plugins)
├── package.json          ← 📦 Dependencies & scripts
├── tsconfig.json         ← TypeScript config
│
├── app/                  ← 📱 ALL SCREENS + NAVIGATION (file-based routing)
│   ├── _layout.jsx       ← Root layout (wraps entire app)
│   ├── index.js          ← Default route "/" (redirects to splash)
│   ├── (auth)/           ← Auth route group (login/signup flow)
│   └── (tabs)/           ← Tabs route group (main app with bottom tabs)
│
├── assets/               ← 🖼️ Static files (images, fonts)
├── components/           ← 🧩 Reusable UI pieces
├── constants/            ← 📐 App-wide constants (colors, sizes)
├── context/              ← 🌐 React Context providers (global state)
├── data/                 ← 📊 Mock data / static data
├── services/             ← 🔌 API layer (auth, walks, friends, etc.)
└── scripts/              ← 🛠️ Utility scripts
```

### What each folder does:

| Folder | Purpose | Your Files |
|--------|---------|------------|
| `app/` | **Screens + routing.** Each file = a screen/route. Expo Router reads this folder to auto-generate navigation. | SplashScreen, DashboardScreen, etc. |
| `assets/` | **Static resources** that get bundled into the app. Images, fonts, icons. | `images/icon.png`, `fonts/` |
| `components/` | **Reusable UI components** shared across screens. Not screens themselves. | `ThemeToggleButton.js` |
| `context/` | **Global state** using React's Context API. Available to any component in the tree. | `AuthContext.js`, `ThemeContext.js` |
| `data/` | **Mock/static data.** Arrays of missions, leaderboard entries, etc. Will be replaced by real API calls later. | `appData.js` |
| `services/` | **Business logic + API calls.** Each service handles one domain. Currently mock, ready for Supabase swap. | `authService.js`, `walkService.js`, etc. |
| `constants/` | **Shared constants** — color tokens, spacing, config values. | `.gitkeep` (empty for now) |

---

## Module 2: Execution Flow — Where Does Code Start?

### Step-by-step boot sequence:

```mermaid
graph TD
    A["1. index.js"] -->|"import 'expo-router/entry'"| B["2. Expo Router takes over"]
    B --> C["3. app/_layout.jsx — RootLayout()"]
    C --> D["4. Wraps app in Providers"]
    D --> E["5. app/index.js — Redirect"]
    E --> F["6. app/(auth)/SplashScreen.js"]
    F -->|"after 2.8s"| G["7. AccessPortalScreen"]
    G -->|"on login"| H["8. app/(tabs)/DashboardScreen"]
```

### Detailed breakdown:

**Step 1 — `index.js` (the true entry point)**
```js
import 'expo-router/entry';  // That's it! This hands control to Expo Router
```
- `package.json` says `"main": "index.js"` — this is where React Native looks first
- This single import tells Expo Router: "scan the `app/` folder and build navigation"

**Step 2 — `app/_layout.jsx` (Root Layout)**
```jsx
export default function RootLayout() {
  return (
    <SafeAreaProvider>        // Safe area boundaries
      <ThemeProvider>          // Theme colors available everywhere
        <AuthProvider>         // Auth state available everywhere
          <RootNavigator />    // The actual screen stack
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
```
- `_layout.jsx` files define **HOW screens are arranged** (Stack, Tabs, etc.)
- The root layout wraps everything in **Providers** (explained in Module 5)

**Step 3 — `app/index.js` (the "/" route)**
```jsx
export default function Index() {
  return <Redirect href="/(auth)/SplashScreen" />;
}
```
- When the app opens, Expo Router loads `/` which is `app/index.js`
- It immediately **redirects** to the splash screen

---

## Module 3: File-Based Routing (Expo Router)

### Core rule: **file name = route name**

| File Path | URL Route | What it is |
|-----------|-----------|------------|
| `app/index.js` | `/` | Home (redirects) |
| `app/(auth)/SplashScreen.js` | `/(auth)/SplashScreen` | Splash |
| `app/(auth)/AccessPortalScreen.js` | `/(auth)/AccessPortalScreen` | Login |
| `app/(tabs)/DashboardScreen.js` | `/(tabs)/DashboardScreen` | Dashboard |
| `app/(tabs)/profile/index.js` | `/(tabs)/profile` | Profile main |
| `app/(tabs)/profile/settings.js` | `/(tabs)/profile/settings` | Settings |

### Special files:

| File | Purpose |
|------|---------|
| `_layout.jsx` | Defines navigation type (Stack/Tabs) for that folder. **Every folder with screens needs one.** |
| `index.js` | The default screen for that folder (like `index.html` in web) |

---

## Module 4: Why `(auth)` Has Brackets — Route Groups

### The parentheses `()` create a **Route Group**

```
app/
├── (auth)/          ← Group: auth flow screens
│   ├── _layout.jsx  ← Stack navigator for auth
│   ├── SplashScreen.js
│   └── AccessPortalScreen.js
│
├── (tabs)/          ← Group: main app screens
│   ├── _layout.jsx  ← Tab navigator for main app
│   ├── DashboardScreen.js
│   └── LiveTrackingScreen.js
```

**Key facts about route groups:**

1. **The folder name is NOT part of the URL path** — `(auth)` is a logical grouping only. You navigate to `/(auth)/SplashScreen` but the `(auth)` part is just for organization.

2. **Each group has its own `_layout.jsx`** — so `(auth)` uses a Stack (screens slide over each other) and `(tabs)` uses Tabs (bottom tab bar).

3. **Groups let you have different navigation types** side by side:
   - Auth flow → plain Stack (no tabs visible during login)
   - Main app → Tabs (bottom navigation bar)

4. **Without parentheses**, the folder name becomes part of the route AND shows as a screen.

### Your `(auth)/_layout.jsx`:
```jsx
export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SplashScreen" />
      <Stack.Screen name="AccessPortalScreen" />
      <Stack.Screen name="SignupScreen" />
    </Stack>
  );
}
```
- **Stack** = screens stack on top of each other (push/pop)
- `headerShown: false` = hides the default navigation header

### Your `(tabs)/_layout.jsx`:
```jsx
export default function TabsLayout() {
  return (
    <Tabs screenOptions={({ route }) => ({
      headerShown: false,
      tabBarIcon: ({ color, focused }) => { /* icon logic */ },
    })}>
      <Tabs.Screen name="DashboardScreen" options={{ title: 'Missions' }} />
      <Tabs.Screen name="LiveTrackingScreen" options={{ title: 'Scan' }} />
      {/* Hidden screens — no tab, accessed via navigation only */}
      <Tabs.Screen name="MissionsScreen" options={{ href: null }} />
    </Tabs>
  );
}
```
- **Tabs** = bottom tab bar navigation
- `href: null` = screen exists but has NO tab icon (hidden from tab bar, accessed by `router.push()`)

### Nested groups — Profile subfolder:
```
(tabs)/
└── profile/           ← Nested Stack inside a Tab
    ├── _layout.jsx    ← Stack navigator
    ├── index.js       ← /profile (main profile screen)
    ├── settings.js    ← /profile/settings
    └── edit.js        ← /profile/edit
```
- `profile` is a **subfolder** inside tabs — it gets its own tab ("Cargo")
- Inside it, another `_layout.jsx` creates a **Stack** so you can push/pop between profile → settings → edit

---

## Module 5: Navigation — How Moving Between Screens Works

### Two navigation methods used in GeoLoop:

#### 1. `router.replace()` — Replace current screen (no back button)
```jsx
// SplashScreen.js
const router = useRouter();
router.replace('/(auth)/AccessPortalScreen');  // Can't go back to splash
```
```jsx
// AccessPortalScreen.js — after login
router.replace('/(tabs)/DashboardScreen');     // Can't go back to login
```

#### 2. `router.push()` — Push new screen on top (can go back)
```jsx
// DashboardScreen.js
router.push('/(tabs)/NotificationsScreen');    // Can press back to return
router.push('/(tabs)/profile/settings');       // Navigate to nested route
```

#### 3. `<Redirect>` component — Declarative redirect
```jsx
// app/index.js
export default function Index() {
  return <Redirect href="/(auth)/SplashScreen" />;
}
```

### Navigation hierarchy in your app:
```
RootLayout (Stack)
├── (auth) group (Stack)
│   ├── SplashScreen → replace → AccessPortalScreen
│   ├── AccessPortalScreen → replace → DashboardScreen (on login)
│   │                      → push → SignupScreen
│   ├── SignupScreen → push → OnboardingScreen
│   └── OnboardingScreen
│
└── (tabs) group (Tabs)
    ├── DashboardScreen (tab)
    ├── LiveTrackingScreen (tab)
    ├── LeaderboardScreen (tab)
    ├── FriendsScreen (tab)
    ├── profile/ (tab → nested Stack)
    │   ├── index (profile main)
    │   ├── settings
    │   └── edit
    ├── MissionsScreen (hidden, push only)
    ├── NotificationsScreen (hidden, push only)
    ├── ActivityFeedScreen (hidden, push only)
    └── TerritoryResultScreen (hidden, push only)
```

### `unstable_settings` — Initial route config:
```jsx
// (auth)/_layout.jsx
export const unstable_settings = {
  initialRouteName: 'SplashScreen',  // First screen in auth group
};

// (tabs)/_layout.jsx
export const unstable_settings = {
  initialRouteName: 'DashboardScreen',  // First tab shown
};
```
This tells Expo Router which screen to show first in each group.

---

## Module 6: React Hooks Used in GeoLoop

### `useState` — Store & update data
```jsx
// AccessPortalScreen.js
const [username, setUsername] = useState('');        // Text input value
const [password, setPassword] = useState('');
const [showPassword, setShowPassword] = useState(false);  // Toggle boolean
const [error, setError] = useState('');              // Error message string
```
- `useState(initialValue)` → returns `[currentValue, setterFunction]`
- When you call `setUsername('new value')`, React **re-renders** the component

### `useEffect` — Run code on mount / when dependencies change
```jsx
// SplashScreen.js
useEffect(() => {
  // This runs ONCE when SplashScreen mounts
  Animated.parallel([...]).start();

  const timer = setTimeout(() => {
    router.replace('/(auth)/AccessPortalScreen');
  }, 2800);

  return () => clearTimeout(timer);  // CLEANUP: runs when unmounting
}, [router]);  // dependency array — re-run if `router` changes
```

| Dependency Array | When it runs |
|------------------|--------------|
| `[]` (empty) | Once on mount only |
| `[router]` | On mount + whenever `router` changes |
| *(omitted)* | Every single render (avoid this!) |

### `useRef` — Store a value that persists across renders WITHOUT causing re-render
```jsx
// SplashScreen.js
const progressAnim = useRef(new Animated.Value(0)).current;
const fadeAnim = useRef(new Animated.Value(0)).current;
```
- `useRef` is perfect for **animation values** — they change constantly but you don't want to re-render each time
- `.current` gives you the actual value

### `useContext` — Read value from a Context provider above you
```jsx
// Any screen
const { colors } = useTheme();           // reads from ThemeContext
const { login, isLoading } = useAuth();  // reads from AuthContext
```
- These are just **custom wrappers** around `useContext()` (see Module 7)

### `useMemo` — Cache a computed value, only recalculate when dependencies change
```jsx
// AuthContext.js
const value = useMemo(() => ({
  user, isLoading, isAuthenticated, login, signup, logout,
}), [user, isLoading, isAuthenticated]);
```
- Without `useMemo`, this object would be **recreated every render**, causing all consumers to re-render
- With `useMemo`, it only recalculates when `user`, `isLoading`, or `isAuthenticated` change

---

## Module 7: Context API — Global State Management

### The Pattern (used for both Auth and Theme):

```mermaid
graph TD
    A["1. createContext()"] --> B["2. Provider component"]
    B --> C["3. Custom hook (useAuth / useTheme)"]
    C --> D["4. Any child component consumes it"]
```

### `AuthContext.js` — Step by step:

**Step 1: Create the context**
```jsx
const AuthContext = createContext(null);
```

**Step 2: Create a Provider component**
```jsx
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  async function login(username, password) {
    const { user: u } = await authService.login(username, password);
    setUser(u);
    setIsAuthenticated(true);
  }

  // Pass values down
  return <AuthContext.Provider value={{ user, login, logout }}>
    {children}
  </AuthContext.Provider>;
}
```

**Step 3: Create a custom hook**
```jsx
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
```

**Step 4: Wrap your app in the Provider** (in `_layout.jsx`)
```jsx
<AuthProvider>
  <RootNavigator />   {/* everything inside can use useAuth() */}
</AuthProvider>
```

**Step 5: Use it in any screen**
```jsx
// AccessPortalScreen.js
const { login, isLoading } = useAuth();
const result = await login(username, password);
```

### Why Context? 
Without it, you'd need to pass `user`, `login`, `logout` through **every single component** as props (called "prop drilling"). Context lets any component grab it directly.

---

## Module 8: Core React Native Components

### Layout & Display:
| Component | HTML Equivalent | Used For |
|-----------|----------------|----------|
| `<View>` | `<div>` | Container / layout box |
| `<Text>` | `<p>` / `<span>` | Any text content |
| `<ScrollView>` | `<div style="overflow:scroll">` | Scrollable content area |
| `<Image>` | `<img>` | Display images |

### Input & Interaction:
| Component | Purpose | Example in GeoLoop |
|-----------|---------|-------------------|
| `<Pressable>` | Touchable area with press feedback | Login button, navigation buttons |
| `<TouchableOpacity>` | Touchable with opacity fade | ThemeToggleButton |
| `<TextInput>` | Text field | Username/password inputs |
| `<ActivityIndicator>` | Loading spinner | Login loading state |

### `<Pressable>` — the modern way to handle touches:
```jsx
// DashboardScreen.js
<Pressable
  onPress={() => router.push('/(tabs)/MissionsScreen')}
  style={({ pressed }) => [
    styles.missionItem,
    { opacity: pressed ? 0.9 : 1 },    // Visual feedback on press
  ]}
>
```
- `style` can be a **function** that receives `{ pressed }` — lets you change appearance on press

### `<>...</>` (Fragment) — Group elements without adding a DOM node:
```jsx
// _layout.jsx
<>
  <StatusBar style={isDarkMode ? 'light' : 'dark'} />
  <Stack>...</Stack>
</>
```
- Useful when a component must return a single root element but you need siblings

---

## Module 9: Styling — StyleSheet.create()

### How it works:
```jsx
// No CSS files! Styles are JavaScript objects.
const styles = StyleSheet.create({
  container: {
    flex: 1,                    // flexbox (like CSS flex: 1)
    backgroundColor: '#fff',
    paddingHorizontal: 24,      // padding-left + padding-right
  },
  title: {
    fontSize: 42,               // no units (pixels assumed)
    fontWeight: '900',          // must be string in RN
    letterSpacing: 0.5,
  },
});
```

### Key differences from CSS:
| CSS | React Native |
|-----|-------------|
| `background-color` | `backgroundColor` (camelCase) |
| `font-size: 42px` | `fontSize: 42` (no units) |
| `font-weight: 900` | `fontWeight: '900'` (string!) |
| `border-radius: 50%` | `borderRadius: 999` (use large number for circle) |
| `padding: 10px 20px` | `paddingVertical: 10, paddingHorizontal: 20` |
| `box-shadow: ...` | `shadowColor, shadowOffset, shadowOpacity, shadowRadius` + `elevation` (Android) |

### Dynamic styling — merge static + dynamic:
```jsx
<View style={[styles.container, { backgroundColor: colors.background }]}>
```
- Array syntax: `[staticStyle, dynamicStyle]` — right overrides left

### `absoluteFillObject` — Fill parent completely:
```jsx
dotsOverlay: {
  ...StyleSheet.absoluteFillObject,  // position:absolute, top:0, left:0, right:0, bottom:0
},
```

---

## Module 10: Animations (Animated API)

### Used in `SplashScreen.js`:

**Step 1: Create animated values (with useRef)**
```jsx
const fadeAnim = useRef(new Animated.Value(0)).current;     // starts at 0
const scaleAnim = useRef(new Animated.Value(0.8)).current;  // starts at 0.8
```

**Step 2: Run animations in useEffect**
```jsx
useEffect(() => {
  Animated.parallel([                    // Run multiple animations AT THE SAME TIME
    Animated.timing(fadeAnim, {          // Smooth linear animation
      toValue: 1, duration: 600,
      useNativeDriver: true,             // Runs on native thread (faster)
    }),
    Animated.spring(scaleAnim, {         // Bouncy spring animation
      toValue: 1, friction: 6, tension: 40,
      useNativeDriver: true,
    }),
  ]).start();
}, []);
```

**Step 3: Use `Animated.View` / `Animated.Text` instead of regular ones**
```jsx
<Animated.View style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}>
  <Image source={require('../../assets/images/icon.png')} />
</Animated.View>
```

**Step 4: `interpolate` — map one range to another**
```jsx
const progressWidth = progressAnim.interpolate({
  inputRange: [0, 1],
  outputRange: ['0%', '100%'],     // Animated value 0→1 maps to width 0%→100%
});
```

| Method | What it does |
|--------|-------------|
| `Animated.timing()` | Smooth animation over duration |
| `Animated.spring()` | Bouncy physics-based animation |
| `Animated.parallel()` | Run multiple animations simultaneously |
| `useNativeDriver: true` | Better performance (runs on native thread) |
| `useNativeDriver: false` | Required for layout properties like width/height |

---

## Module 11: Services Layer Architecture

```
services/
├── apiClient.js           ← Base HTTP client config
├── authService.js         ← Login, signup, logout, session
├── walkService.js         ← Walk tracking, history
├── territoryService.js    ← Territory claiming
├── friendService.js       ← Friends management
├── leaderboardService.js  ← Rankings
├── profileService.js      ← User profile CRUD
├── notificationService.js ← Notifications
└── activityService.js     ← Activity feed
```

### Pattern: Each service exports an object with async methods
```jsx
// authService.js
export const authService = {
  async login(username, password) {
    await _delay(800);  // Simulate network delay
    // TODO: Replace with real Supabase call
    return { user, session };
  },
  async signup(username, email, password) { ... },
  async logout() { ... },
};
```

### How services connect to the app:
```
Screen → Context → Service
DashboardScreen → useAuth() → authService.login()
```

---

## Module 12: Key Config Files

### `app.json` — Expo project configuration
```json
{
  "expo": {
    "name": "Geoloop",           // App display name
    "slug": "Geoloop",           // URL-friendly name (for Expo services)
    "scheme": "geoloop",         // Deep link scheme (geoloop://...)
    "orientation": "portrait",   // Lock to portrait
    "icon": "./assets/images/icon.png",
    "plugins": [
      "expo-router",             // Enable file-based routing
      ["expo-splash-screen", { "image": "..." }]  // Native splash config
    ]
  }
}
```

### `package.json` — Key dependencies explained
| Package | Purpose |
|---------|---------|
| `expo` | Core framework, manages native builds |
| `expo-router` | File-based navigation (scans `app/` folder) |
| `react-native` | The actual RN runtime |
| `react-native-safe-area-context` | Handles notches/status bars |
| `react-native-screens` | Native screen containers (performance) |
| `react-native-gesture-handler` | Touch gesture handling |
| `react-native-reanimated` | High-performance animations |
| `@expo/vector-icons` | Icon library (Ionicons, etc.) |
| `@react-navigation/*` | Navigation library (used by expo-router internally) |
| `@supabase/supabase-js` | Future backend (currently unused, ready to integrate) |

---

## Module 13: Common Patterns Cheat Sheet

### Pattern 1: Screen component structure
```jsx
import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';

export default function MyScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [data, setData] = useState(null);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={{ color: colors.textPrimary }}>Hello</Text>
    </View>
  );
}

const styles = StyleSheet.create({ /* ... */ });
```

### Pattern 2: List rendering with `.map()`
```jsx
{missionCards.map((mission) => (
  <View key={mission.id}>           {/* key is required! */}
    <Text>{mission.title}</Text>
  </View>
))}
```

### Pattern 3: Conditional rendering
```jsx
{!!error && (                        // Show only if error is truthy
  <View><Text>{error}</Text></View>
)}

{isLoading ? (                       // Ternary: if/else
  <ActivityIndicator />
) : (
  <Text>Loaded!</Text>
)}
```

### Pattern 4: Passing dynamic styles
```jsx
<View style={[
  styles.static,                     // Base styles
  { backgroundColor: colors.bg },    // Dynamic theme
  pressed && styles.pressed,         // Conditional style
]} />
```

---

## Quick Reference: Full App Flow

```
[App Launch]
    → index.js (import 'expo-router/entry')
    → app/_layout.jsx (RootLayout)
        → SafeAreaProvider → ThemeProvider → AuthProvider
        → Stack navigator with (auth) and (tabs) groups
    → app/index.js → Redirect to /(auth)/SplashScreen
    → SplashScreen (2.8s animation)
    → AccessPortalScreen (login form)
        → useAuth().login() → authService.login()
        → router.replace('/(tabs)/DashboardScreen')
    → DashboardScreen (with bottom tabs)
        → Can push to hidden screens (Missions, Notifications)
        → Can navigate to nested routes (profile/settings)
```
