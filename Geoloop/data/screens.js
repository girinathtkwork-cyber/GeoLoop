export const screens = {
  LiveTracking: {
    light: `<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700;800&amp;family=Be+Vietnam+Pro:wght@400;500;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "background": "#fff8f7",
                    "surface-container-highest": "#fbdbdb",
                    "surface-tint": "#bf0031",
                    "inverse-primary": "#ffb3b4",
                    "primary": "#ba0030",
                    "error-container": "#ffdad6",
                    "primary-container": "#e12444",
                    "tertiary-fixed-dim": "#44ddc1",
                    "on-secondary": "#ffffff",
                    "tertiary-container": "#008471",
                    "on-secondary-fixed": "#221b00",
                    "secondary-fixed-dim": "#e9c400",
                    "on-error-container": "#93000a",
                    "error": "#ba1a1a",
                    "surface-dim": "#f2d3d2",
                    "surface-container-low": "#fff0f0",
                    "surface-bright": "#fff8f7",
                    "on-primary-fixed": "#40000a",
                    "on-tertiary": "#ffffff",
                    "on-surface-variant": "#5c3f40",
                    "on-secondary-container": "#6e5c00",
                    "primary-fixed": "#ffdad9",
                    "secondary": "#705d00",
                    "inverse-surface": "#3f2c2c",
                    "on-background": "#281717",
                    "on-error": "#ffffff",
                    "surface-container": "#ffe9e8",
                    "on-tertiary-fixed": "#00201a",
                    "on-primary-container": "#fffbff",
                    "on-primary": "#ffffff",
                    "on-surface": "#281717",
                    "outline": "#906f6f",
                    "tertiary": "#006859",
                    "secondary-container": "#fcd400",
                    "on-secondary-fixed-variant": "#544600",
                    "on-primary-fixed-variant": "#920024",
                    "on-tertiary-fixed-variant": "#005145",
                    "primary-fixed-dim": "#ffb3b4",
                    "surface": "#fff8f7",
                    "on-tertiary-container": "#f4fffa",
                    "surface-container-lowest": "#ffffff",
                    "surface-variant": "#fbdbdb",
                    "outline-variant": "#e5bdbd",
                    "secondary-fixed": "#ffe16d",
                    "inverse-on-surface": "#ffedec",
                    "tertiary-fixed": "#68fadd",
                    "surface-container-high": "#ffe1e1"
            },
            "borderRadius": {
                    "DEFAULT": "1rem",
                    "lg": "2rem",
                    "xl": "3rem",
                    "full": "9999px"
            },
            "spacing": {
                    "base": "8px",
                    "xs": "4px",
                    "gutter": "16px",
                    "sm": "12px",
                    "lg": "32px",
                    "margin-desktop": "64px",
                    "md": "20px",
                    "margin-mobile": "20px",
                    "xl": "48px"
            },
            "fontFamily": {
                    "headline-lg": ["Plus Jakarta Sans"],
                    "label-bold": ["Plus Jakarta Sans"],
                    "body-md": ["Be Vietnam Pro"],
                    "body-lg": ["Be Vietnam Pro"],
                    "headline-md": ["Plus Jakarta Sans"],
                    "headline-lg-mobile": ["Plus Jakarta Sans"]
            },
            "fontSize": {
                    "headline-lg": ["40px", {"lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "800"}],
                    "label-bold": ["14px", {"lineHeight": "20px", "fontWeight": "700"}],
                    "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                    "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                    "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "700"}],
                    "headline-lg-mobile": ["32px", {"lineHeight": "38px", "fontWeight": "800"}]
            }
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .map-gradient-overlay {
            background: linear-gradient(to bottom, rgba(255,248,247,0.9) 0%, rgba(255,248,247,0) 20%, rgba(255,248,247,0) 80%, rgba(255,248,247,0.9) 100%);
        }
        .bouncy-tap:active {
            transform: scale(0.92);
            transition: transform 0.1s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background font-body-md text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed overflow-hidden">
<!-- Top Navigation Anchor -->
<header class="w-full top-0 sticky flex justify-between items-center px-margin-mobile py-base bg-background shadow-[0_4px_10px_rgba(186,0,48,0.1)] z-50">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center bg-secondary-container">
<span class="material-symbols-outlined text-on-secondary-container" style="font-variation-settings: 'FILL' 1;">celebration</span>
</div>
<h1 class="font-headline-lg text-headline-lg text-primary italic tracking-tight">GeoLoop</h1>
</div>
<button class="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-high text-primary hover:scale-105 transition-transform active:scale-95">
<span class="material-symbols-outlined">settings</span>
</button>
</header>
<main class="relative h-[calc(100vh-140px)] w-full overflow-hidden">
<!-- Live Map Canvas -->
<div class="absolute inset-0 z-0">
<img class="w-full h-full object-cover" data-alt="A stylized light-mode digital map of a vibrant city center, featuring clean cream-colored streets and soft green park areas. The map is overlaid with a thick, glowing golden route path that winds through the blocks with smooth curves. Bright teal circular markers with a soft white glow indicate key waypoints along the festive, energetic festival route." data-location="Tokyo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJOcfK_SY0FrbBASqbkPjXEp3AQFRnR3d0RMhEjnNthx9SXk6aPiChylbcVDJ5eDSVRJdRY04IVJsfsxty7s5U1vqrAEGwDFNSaZ4i1fUD7GUiMH7F6MTmUFLRqcCFdbtypB4a8Ydn8Up2oCv-1Qm7qQ66006NHRtDZMPIWsPsaXSzOwExJyBqRoWzv9ugE-OTwCNwzAHYDJ3VWl2TY9Xke1QmevDsMUp7xp2VpxLGYaVTUPA42S_UwJ-Qwzj2H_fmU54tpbWc19w"/>
<div class="absolute inset-0 map-gradient-overlay pointer-events-none"></div>
</div>
<!-- Floating HUD Widgets -->
<div class="absolute top-md left-margin-mobile right-margin-mobile flex justify-between gap-sm z-10 pointer-events-none">
<!-- Velocity Widget -->
<div class="pointer-events-auto bg-white/90 backdrop-blur-md rounded-xl p-sm shadow-[0_8px_20px_rgba(186,0,48,0.12)] border border-primary/10 flex items-center gap-sm w-[48%]">
<div class="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-container to-secondary-container flex items-center justify-center shadow-inner">
<span class="material-symbols-outlined text-white" style="font-variation-settings: 'FILL' 1;">speed</span>
</div>
<div>
<p class="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Velocity</p>
<p class="font-headline-md text-headline-md text-primary">12.4<span class="text-label-bold ml-xs">km/h</span></p>
</div>
</div>
<!-- Distance Widget -->
<div class="pointer-events-auto bg-white/90 backdrop-blur-md rounded-xl p-sm shadow-[0_8px_20px_rgba(186,0,48,0.12)] border border-primary/10 flex items-center gap-sm w-[48%]">
<div class="w-12 h-12 rounded-lg bg-gradient-to-br from-tertiary-container to-tertiary-fixed-dim flex items-center justify-center shadow-inner">
<span class="material-symbols-outlined text-white" style="font-variation-settings: 'FILL' 1;">route</span>
</div>
<div>
<p class="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Distance</p>
<p class="font-headline-md text-headline-md text-tertiary">3.2<span class="text-label-bold ml-xs">km</span></p>
</div>
</div>
</div>
<!-- Activity Overlay (Asymmetric Bento Card) -->
<div class="absolute bottom-[20px] left-margin-mobile right-margin-mobile flex flex-col gap-sm z-10">
<!-- Progress Shimmer Card -->
<div class="bg-white/95 rounded-lg p-md shadow-[0_12px_24px_rgba(186,0,48,0.15)] border border-outline-variant">
<div class="flex justify-between items-end mb-sm">
<div>
<h3 class="font-headline-md text-headline-md text-on-surface">Main Loop Mission</h3>
<p class="text-on-surface-variant font-body-md italic">Keep moving to earn Cargo Points!</p>
</div>
<div class="bg-secondary-container px-sm py-xs rounded-full flex items-center gap-xs">
<span class="material-symbols-outlined text-[16px]">stars</span>
<span class="font-label-bold text-on-secondary-container">XP +250</span>
</div>
</div>
<div class="relative h-6 w-full bg-surface-container rounded-full overflow-hidden mb-xs">
<div class="absolute inset-0 bg-gradient-to-r from-primary to-primary-container w-[65%] rounded-full shadow-[0_0_15px_rgba(186,0,48,0.3)]">
<div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-full h-full -skew-x-12 translate-x-[-100%] animate-[shimmer_2s_infinite]"></div>
</div>
</div>
<div class="flex justify-between font-label-bold text-primary">
<span>Active Energy</span>
<span>65%</span>
</div>
</div>
<!-- Playful Controls -->
<div class="flex items-center gap-sm">
<button class="flex-1 bg-primary text-on-primary h-16 rounded-full font-headline-md flex items-center justify-center gap-sm shadow-[0_8px_0px_#920024] active:shadow-none active:translate-y-[4px] transition-all duration-150">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">pause_circle</span>
                    PAUSE TRACKING
                </button>
<button class="w-16 h-16 bg-tertiary text-white rounded-full flex items-center justify-center shadow-[0_8px_0px_#005145] active:shadow-none active:translate-y-[4px] transition-all duration-150">
<span class="material-symbols-outlined text-[32px]">camera_enhance</span>
</button>
</div>
</div>
<!-- Decorative Pattern Accents -->
<div class="absolute top-[120px] right-4 pointer-events-none opacity-20">
<svg fill="none" height="100" viewbox="0 0 100 100" width="100" xmlns="http://www.w3.org/2000/svg">
<circle cx="50" cy="50" r="40" stroke="#ba0030" stroke-dasharray="8 8" stroke-width="2"></circle>
<circle cx="50" cy="50" fill="#fcd400" r="20"></circle>
</svg>
</div>
</main>
<!-- Bottom Navigation Shell -->
<nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-margin-mobile pb-md pt-sm bg-surface-container shadow-[0_-8px_20px_rgba(186,0,48,0.15)] rounded-t-xl z-50">
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-container-highest transition-colors rounded-full px-lg py-xs" href="#">
<span class="material-symbols-outlined">military_tech</span>
<span class="font-label-bold text-label-bold">Missions</span>
</a>
<a class="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-lg py-xs transition-all duration-300 -translate-y-1" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">radar</span>
<span class="font-label-bold text-label-bold">Scan</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-container-highest transition-colors rounded-full px-lg py-xs" href="#">
<span class="material-symbols-outlined">leaderboard</span>
<span class="font-label-bold text-label-bold">Rank</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-container-highest transition-colors rounded-full px-lg py-xs" href="#">
<span class="material-symbols-outlined">inventory_2</span>
<span class="font-label-bold text-label-bold">Cargo</span>
</a>
</nav>
<style>
        @keyframes shimmer {
            100% {
                transform: translateX(200%);
            }
        }
    </style>
</body></html>`,
    dark: `<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                "surface-bright": "#3d392c",
                "outline-variant": "#4d4732",
                "error": "#ffb4ab",
                "on-surface-variant": "#d0c6ab",
                "on-background": "#eae2cf",
                "on-tertiary-fixed-variant": "#005144",
                "on-tertiary": "#00382f",
                "surface-container": "#231f14",
                "inverse-primary": "#705d00",
                "on-primary-fixed-variant": "#544600",
                "on-error-container": "#ffdad6",
                "primary-fixed": "#ffe16d",
                "on-secondary-fixed": "#40000e",
                "on-secondary-container": "#5b0017",
                "error-container": "#93000a",
                "secondary-fixed": "#ffdadb",
                "primary": "#fff6df",
                "surface": "#161308",
                "on-secondary-fixed-variant": "#92002a",
                "inverse-on-surface": "#343024",
                "surface-container-low": "#1f1b10",
                "secondary-fixed-dim": "#ffb2b7",
                "on-primary-container": "#705e00",
                "surface-container-high": "#2e2a1e",
                "inverse-surface": "#eae2cf",
                "secondary-container": "#ff506b",
                "on-tertiary-fixed": "#00201a",
                "on-error": "#690005",
                "on-primary-fixed": "#221b00",
                "tertiary": "#d7fff3",
                "surface-variant": "#393528",
                "surface-container-highest": "#393528",
                "surface-container-lowest": "#110e05",
                "on-primary": "#3a3000",
                "background": "#161308",
                "on-tertiary-container": "#006c5c",
                "on-secondary": "#67001b",
                "tertiary-fixed": "#26fedc",
                "outline": "#999077",
                "surface-tint": "#e9c400",
                "tertiary-fixed-dim": "#00dfc1",
                "secondary": "#ffb2b7",
                "primary-fixed-dim": "#e9c400",
                "tertiary-container": "#00f5d4",
                "surface-dim": "#161308",
                "primary-container": "#ffd700",
                "on-surface": "#eae2cf"
            },
            "borderRadius": {
                    "DEFAULT": "1rem",
                    "lg": "2rem",
                    "xl": "3rem",
                    "full": "9999px"
            },
            "spacing": {
                    "base": "8px",
                    "xs": "4px",
                    "gutter": "24px",
                    "sm": "12px",
                    "lg": "32px",
                    "margin-desktop": "48px",
                    "md": "20px",
                    "margin-mobile": "16px",
                    "xl": "48px",
                    "unit": "4px",
                    "container-max-width": "1280px"
            },
            "fontFamily": {
                    "body-md": ["Plus Jakarta Sans"],
                    "headline-md": ["Plus Jakarta Sans"],
                    "headline-lg": ["Plus Jakarta Sans"],
                    "display-lg": ["Plus Jakarta Sans"],
                    "body-lg": ["Plus Jakarta Sans"],
                    "label-sm": ["Plus Jakarta Sans"],
                    "label-lg": ["Plus Jakarta Sans"],
                    "label-bold": ["Plus Jakarta Sans"],
                    "headline-lg-mobile": ["Plus Jakarta Sans"]
            },
            "fontSize": {
                    "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                    "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "700"}],
                    "headline-lg": ["32px", {"lineHeight": "40px", "fontWeight": "700"}],
                    "display-lg": ["48px", {"lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "800"}],
                    "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                    "label-sm": ["12px", {"lineHeight": "16px", "fontWeight": "600"}],
                    "label-lg": ["14px", {"lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600"}],
                    "label-bold": ["14px", {"lineHeight": "20px", "fontWeight": "700"}],
                    "headline-lg-mobile": ["32px", {"lineHeight": "38px", "fontWeight": "800"}]
            }
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .map-gradient-overlay {
            background: linear-gradient(to bottom, rgba(22,19,8,0.9) 0%, rgba(22,19,8,0) 20%, rgba(22,19,8,0) 80%, rgba(22,19,8,0.9) 100%);
        }
        .bouncy-tap:active {
            transform: scale(0.92);
            transition: transform 0.1s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
</head>
<body class="bg-background font-body-md text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed overflow-hidden">
<!-- Top Navigation Anchor -->
<header class="w-full top-0 sticky flex justify-between items-center px-margin-mobile py-base bg-background shadow-lg shadow-black/20 z-50">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center bg-secondary-container">
<span class="material-symbols-outlined text-on-secondary-container" style="font-variation-settings: 'FILL' 1;">celebration</span>
</div>
<h1 class="font-headline-lg text-headline-lg text-primary italic tracking-tight">GeoLoop</h1>
</div>
<button class="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-high text-primary hover:scale-105 transition-transform active:scale-95">
<span class="material-symbols-outlined">settings</span>
</button>
</header>
<main class="relative h-[calc(100vh-140px)] w-full overflow-hidden">
<!-- Live Map Canvas -->
<div class="absolute inset-0 z-0">
<img class="w-full h-full object-cover" data-alt="A stylized light-mode digital map of a vibrant city center, featuring clean cream-colored streets and soft green park areas. The map is overlaid with a thick, glowing golden route path that winds through the blocks with smooth curves. Bright teal circular markers with a soft white glow indicate key waypoints along the festive, energetic festival route." data-location="Tokyo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJOcfK_SY0FrbBASqbkPjXEp3AQFRnR3d0RMhEjnNthx9SXk6aPiChylbcVDJ5eDSVRJdRY04IVJsfsxty7s5U1vqrAEGwDFNSaZ4i1fUD7GUiMH7F6MTmUFLRqcCFdbtypB4a8Ydn8Up2oCv-1Qm7qQ66006NHRtDZMPIWsPsaXSzOwExJyBqRoWzv9ugE-OTwCNwzAHYDJ3VWl2TY9Xke1QmevDsMUp7xp2VpxLGYaVTUPA42S_UwJ-Qwzj2H_fmU54tpbWc19w"/>
<div class="absolute inset-0 map-gradient-overlay pointer-events-none"></div>
</div>
<!-- Floating HUD Widgets -->
<div class="absolute top-md left-margin-mobile right-margin-mobile flex justify-between gap-sm z-10 pointer-events-none">
<!-- Velocity Widget -->
<div class="pointer-events-auto bg-surface-container-high/90 backdrop-blur-md rounded-xl p-sm shadow-xl shadow-black/20 border border-outline-variant/30 flex items-center gap-sm w-[48%]">
<div class="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-container to-secondary-container flex items-center justify-center shadow-inner">
<span class="material-symbols-outlined text-black" style="font-variation-settings: 'FILL' 1;">speed</span>
</div>
<div>
<p class="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Velocity</p>
<p class="font-headline-md text-headline-md text-primary">12.4<span class="text-label-bold ml-xs text-on-surface-variant">km/h</span></p>
</div>
</div>
<!-- Distance Widget -->
<div class="pointer-events-auto bg-surface-container-high/90 backdrop-blur-md rounded-xl p-sm shadow-xl shadow-black/20 border border-outline-variant/30 flex items-center gap-sm w-[48%]">
<div class="w-12 h-12 rounded-lg bg-gradient-to-br from-tertiary-container to-tertiary-fixed-dim flex items-center justify-center shadow-inner">
<span class="material-symbols-outlined text-black" style="font-variation-settings: 'FILL' 1;">route</span>
</div>
<div>
<p class="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Distance</p>
<p class="font-headline-md text-headline-md text-tertiary">3.2<span class="text-label-bold ml-xs text-on-surface-variant">km</span></p>
</div>
</div>
</div>
<!-- Activity Overlay (Asymmetric Bento Card) -->
<div class="absolute bottom-[20px] left-margin-mobile right-margin-mobile flex flex-col gap-sm z-10">
<!-- Progress Shimmer Card -->
<div class="bg-surface-container-highest/95 rounded-lg p-md shadow-2xl shadow-black/30 border border-outline-variant/30">
<div class="flex justify-between items-end mb-sm">
<div>
<h3 class="font-headline-md text-headline-md text-on-surface">Main Loop Mission</h3>
<p class="text-on-surface-variant font-body-md italic">Keep moving to earn Cargo Points!</p>
</div>
<div class="bg-secondary-container px-sm py-xs rounded-full flex items-center gap-xs">
<span class="material-symbols-outlined text-[16px] text-on-secondary-container">stars</span>
<span class="font-label-bold text-on-secondary-container">XP +250</span>
</div>
</div>
<div class="relative h-6 w-full bg-surface-container rounded-full overflow-hidden mb-xs">
<div class="absolute inset-0 bg-gradient-to-r from-primary to-primary-container w-[65%] rounded-full shadow-[0_0_15px_rgba(255,246,223,0.3)]">
<div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-full h-full -skew-x-12 translate-x-[-100%] animate-[shimmer_2s_infinite]"></div>
</div>
</div>
<div class="flex justify-between font-label-bold text-primary">
<span>Active Energy</span>
<span>65%</span>
</div>
</div>
<!-- Playful Controls -->
<div class="flex items-center gap-sm">
<button class="flex-1 bg-primary text-on-primary h-16 rounded-full font-headline-md flex items-center justify-center gap-sm shadow-[0_8px_0px_#705d00] active:shadow-none active:translate-y-[4px] transition-all duration-150">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">pause_circle</span>
                    PAUSE TRACKING
                </button>
<button class="w-16 h-16 bg-tertiary text-on-tertiary rounded-full flex items-center justify-center shadow-[0_8px_0px_#005144] active:shadow-none active:translate-y-[4px] transition-all duration-150">
<span class="material-symbols-outlined text-[32px]">camera_enhance</span>
</button>
</div>
</div>
<!-- Decorative Pattern Accents -->
<div class="absolute top-[120px] right-4 pointer-events-none opacity-20">
<svg fill="none" height="100" viewbox="0 0 100 100" width="100" xmlns="http://www.w3.org/2000/svg">
<circle cx="50" cy="50" r="40" stroke="#fff6df" stroke-dasharray="8 8" stroke-width="2"></circle>
<circle cx="50" cy="50" fill="#ff506b" r="20"></circle>
</svg>
</div>
</main>
<!-- Bottom Navigation Shell -->
<nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-margin-mobile pb-md pt-sm bg-surface-container shadow-[0_-8px_20px_rgba(0,0,0,0.3)] rounded-t-xl z-50">
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-container-highest transition-colors rounded-full px-lg py-xs" href="#">
<span class="material-symbols-outlined">military_tech</span>
<span class="font-label-bold text-label-bold">Missions</span>
</a>
<a class="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-lg py-xs transition-all duration-300 -translate-y-1" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">radar</span>
<span class="font-label-bold text-label-bold">Scan</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-container-highest transition-colors rounded-full px-lg py-xs" href="#">
<span class="material-symbols-outlined">leaderboard</span>
<span class="font-label-bold text-label-bold">Rank</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-container-highest transition-colors rounded-full px-lg py-xs" href="#">
<span class="material-symbols-outlined">inventory_2</span>
<span class="font-label-bold text-label-bold">Cargo</span>
</a>
</nav>
<style>
        @keyframes shimmer {
            100% {
                transform: translateX(200%);
            }
        }
    </style>
</body></html>`,
  },
  Settings: {
    light: `<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700;800&amp;family=Be+Vietnam+Pro:wght@400;500;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
    tailwind.config = {
      darkMode: "class",
      theme: {
        extend: {
          "colors": {
                  "background": "#fff8f7",
                  "surface-container-highest": "#fbdbdb",
                  "surface-tint": "#bf0031",
                  "inverse-primary": "#ffb3b4",
                  "primary": "#ba0030",
                  "error-container": "#ffdad6",
                  "primary-container": "#e12444",
                  "tertiary-fixed-dim": "#44ddc1",
                  "on-secondary": "#ffffff",
                  "tertiary-container": "#008471",
                  "on-secondary-fixed": "#221b00",
                  "secondary-fixed-dim": "#e9c400",
                  "on-error-container": "#93000a",
                  "error": "#ba1a1a",
                  "surface-dim": "#f2d3d2",
                  "surface-container-low": "#fff0f0",
                  "surface-bright": "#fff8f7",
                  "on-primary-fixed": "#40000a",
                  "on-tertiary": "#ffffff",
                  "on-surface-variant": "#5c3f40",
                  "on-secondary-container": "#6e5c00",
                  "primary-fixed": "#ffdad9",
                  "secondary": "#705d00",
                  "inverse-surface": "#3f2c2c",
                  "on-background": "#281717",
                  "on-error": "#ffffff",
                  "surface-container": "#ffe9e8",
                  "on-tertiary-fixed": "#00201a",
                  "on-primary-container": "#fffbff",
                  "on-primary": "#ffffff",
                  "on-surface": "#281717",
                  "outline": "#906f6f",
                  "tertiary": "#006859",
                  "secondary-container": "#fcd400",
                  "on-secondary-fixed-variant": "#544600",
                  "on-primary-fixed-variant": "#920024",
                  "on-tertiary-fixed-variant": "#005145",
                  "primary-fixed-dim": "#ffb3b4",
                  "surface": "#fff8f7",
                  "on-tertiary-container": "#f4fffa",
                  "surface-container-lowest": "#ffffff",
                  "surface-variant": "#fbdbdb",
                  "outline-variant": "#e5bdbd",
                  "secondary-fixed": "#ffe16d",
                  "inverse-on-surface": "#ffedec",
                  "tertiary-fixed": "#68fadd",
                  "surface-container-high": "#ffe1e1"
          },
          "borderRadius": {
                  "DEFAULT": "1rem",
                  "lg": "2rem",
                  "xl": "3rem",
                  "full": "9999px"
          },
          "spacing": {
                  "base": "8px",
                  "xs": "4px",
                  "gutter": "16px",
                  "sm": "12px",
                  "lg": "32px",
                  "margin-desktop": "64px",
                  "md": "20px",
                  "margin-mobile": "20px",
                  "xl": "48px"
          },
          "fontFamily": {
                  "headline-lg": ["Plus Jakarta Sans"],
                  "label-bold": ["Plus Jakarta Sans"],
                  "body-md": ["Be Vietnam Pro"],
                  "body-lg": ["Be Vietnam Pro"],
                  "headline-md": ["Plus Jakarta Sans"],
                  "headline-lg-mobile": ["Plus Jakarta Sans"]
          },
          "fontSize": {
                  "headline-lg": ["40px", {"lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "800"}],
                  "label-bold": ["14px", {"lineHeight": "20px", "fontWeight": "700"}],
                  "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                  "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                  "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "700"}],
                  "headline-lg-mobile": ["32px", {"lineHeight": "38px", "fontWeight": "800"}]
          }
        },
      },
    }
  </script>
<style>
    .material-symbols-outlined {
      font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
    }
    .custom-shadow-sm { box-shadow: 0 4px 10px rgba(186, 0, 48, 0.08); }
    .custom-shadow-md { box-shadow: 0 8px 24px rgba(186, 0, 48, 0.12); }
    .spring-hover { transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
    .spring-hover:hover { transform: scale(1.02); }
    .spring-hover:active { transform: scale(0.95); }
  </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background text-on-background font-body-md min-h-screen pb-32">
<!-- TopAppBar -->
<header class="w-full top-0 sticky z-50 bg-background flex justify-between items-center px-margin-mobile py-base shadow-[0_4px_10px_rgba(186,0,48,0.1)]">
<div class="flex items-center gap-sm transition-all duration-300 ease-out active:scale-95 hover:scale-105 transition-transform">
<div class="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center overflow-hidden border-2 border-primary">
<img alt="Avatar" class="w-full h-full object-cover" data-alt="A vibrant geometric pattern avatar featuring abstract shapes and festive colors including red, yellow, and white. The style is playful and tactile, resembling a high-quality vector illustration for a festival-themed application. The lighting is bright and cheerful, reinforcing a celebratory and welcoming atmosphere." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmuG7MAaQfNRoOgufN9eAxpGtuQ7WmPBwZfDaoh2MkwYDmer-TQPmf8Csvt8KN6rVepGxFGyBLBkbdn7tnU6o4CvCqXiCZs7m0IgAsnjX7hAgMha7q2-LAZmnqIBn9tSUm50BjtI4PSvTTMxb9yp_TVyxqQ-a_zgjym41lVOHctTaRHqzg-uxsAeW3sczOL2uMWwysfssn7Kb8wvV_yHdxsoBRNDcZTOPBVUKtymT0fwVaFPA0i8D2fCfLTJrs277O40vLcxTXYzs"/>
</div>
</div>
<h1 class="font-headline-lg text-headline-lg text-primary italic">GeoLoop</h1>
<button class="transition-all duration-300 ease-out active:scale-95 hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-primary text-headline-md" data-icon="settings">settings</span>
</button>
</header>
<main class="max-w-xl mx-auto px-margin-mobile pt-lg">
<!-- Profile Hero Section -->
<section class="mb-xl text-center">
<div class="relative inline-block mb-md">
<div class="w-32 h-32 rounded-xl bg-surface-container-highest p-base flex items-center justify-center custom-shadow-md border-2 border-primary-container">
<span class="material-symbols-outlined text-[64px] text-primary" data-icon="celebration" style="font-variation-settings: 'FILL' 1;">celebration</span>
</div>
<div class="absolute -bottom-2 -right-2 bg-secondary-container text-on-secondary-container p-xs rounded-full border-2 border-background custom-shadow-sm">
<span class="material-symbols-outlined text-md" data-icon="edit">edit</span>
</div>
</div>
<h2 class="font-headline-md text-headline-md text-primary mb-xs">Captain Carnival</h2>
<p class="font-body-md text-on-surface-variant opacity-80">Rookie Scavenger • LVL 14</p>
</section>
<!-- Settings Groups -->
<div class="space-y-gutter">
<!-- Account Section -->
<section class="bg-surface-container-low p-md rounded-lg custom-shadow-sm border border-outline-variant/30">
<div class="flex items-center gap-sm mb-md">
<span class="material-symbols-outlined text-primary" data-icon="person">person</span>
<h3 class="font-label-bold text-label-bold text-on-surface">Account Settings</h3>
</div>
<div class="space-y-sm">
<div class="flex items-center justify-between p-sm bg-white rounded-md spring-hover">
<span class="font-body-md text-on-surface">Profile Identity</span>
<span class="material-symbols-outlined text-on-surface-variant" data-icon="chevron_right">chevron_right</span>
</div>
<div class="flex items-center justify-between p-sm bg-white rounded-md spring-hover">
<span class="font-body-md text-on-surface">Email Address</span>
<span class="text-on-surface-variant text-sm font-body-md">geo.pro@fest.com</span>
</div>
</div>
</section>
<!-- Notifications Section -->
<section class="bg-surface-container-low p-md rounded-lg custom-shadow-sm border border-outline-variant/30">
<div class="flex items-center gap-sm mb-md">
<span class="material-symbols-outlined text-primary" data-icon="notifications">notifications</span>
<h3 class="font-label-bold text-label-bold text-on-surface">Notifications</h3>
</div>
<div class="space-y-sm">
<!-- Playful Toggle 1 -->
<div class="flex items-center justify-between p-sm bg-white rounded-md">
<span class="font-body-md text-on-surface">Mission Alerts</span>
<button class="w-14 h-8 bg-primary rounded-full relative flex items-center px-1 transition-colors duration-300 shadow-inner">
<div class="w-6 h-6 bg-white rounded-full shadow-md translate-x-6"></div>
</button>
</div>
<!-- Playful Toggle 2 -->
<div class="flex items-center justify-between p-sm bg-white rounded-md">
<span class="font-body-md text-on-surface">Cargo Updates</span>
<button class="w-14 h-8 bg-surface-container-highest rounded-full relative flex items-center px-1 transition-colors duration-300">
<div class="w-6 h-6 bg-white rounded-full shadow-md translate-x-0"></div>
</button>
</div>
</div>
</section>
<!-- Privacy & Security -->
<section class="bg-surface-container-low p-md rounded-lg custom-shadow-sm border border-outline-variant/30">
<div class="flex items-center gap-sm mb-md">
<span class="material-symbols-outlined text-primary" data-icon="security">security</span>
<h3 class="font-label-bold text-label-bold text-on-surface">Privacy &amp; Security</h3>
</div>
<div class="grid grid-cols-2 gap-sm">
<div class="p-md bg-tertiary-fixed/20 rounded-md text-center border border-tertiary/20 spring-hover">
<span class="material-symbols-outlined text-tertiary block mb-xs" data-icon="location_on" style="font-variation-settings: 'FILL' 1;">location_on</span>
<span class="font-label-bold text-tertiary text-xs">GPS Stealth</span>
</div>
<div class="p-md bg-secondary-fixed/20 rounded-md text-center border border-secondary/20 spring-hover">
<span class="material-symbols-outlined text-secondary block mb-xs" data-icon="lock" style="font-variation-settings: 'FILL' 1;">lock</span>
<span class="font-label-bold text-secondary text-xs">Cargo Lock</span>
</div>
</div>
</section>
<!-- Sign Out Action -->
<button class="w-full bg-primary text-on-primary font-headline-md text-headline-md py-md rounded-xl spring-hover shadow-[0_8px_20px_rgba(186,0,48,0.3)] mt-xl flex items-center justify-center gap-sm">
<span class="material-symbols-outlined" data-icon="logout">logout</span>
        Sign Out
      </button>
<div class="text-center py-lg opacity-40">
<p class="font-label-bold text-label-bold">v2.4.0-CARNIVAL</p>
</div>
</div>
</main>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-margin-mobile pb-md pt-sm bg-surface-container shadow-[0_-8px_20px_rgba(186,0,48,0.15)] rounded-t-xl z-50">
<div class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90 hover:bg-surface-container-highest transition-colors">
<span class="material-symbols-outlined" data-icon="military_tech">military_tech</span>
<span class="font-label-bold text-label-bold">Missions</span>
</div>
<div class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90 hover:bg-surface-container-highest transition-colors">
<span class="material-symbols-outlined" data-icon="radar">radar</span>
<span class="font-label-bold text-label-bold">Scan</span>
</div>
<div class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90 hover:bg-surface-container-highest transition-colors">
<span class="material-symbols-outlined" data-icon="leaderboard">leaderboard</span>
<span class="font-label-bold text-label-bold">Rank</span>
</div>
<div class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90 hover:bg-surface-container-highest transition-colors">
<span class="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
<span class="font-label-bold text-label-bold">Cargo</span>
</div>
</nav>
</body></html>`,
    dark: `<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700;800&amp;family=Be+Vietnam+Pro:wght@400;500;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
  tailwind.config = {
    darkMode: "class",
    theme: {
      extend: {
        "colors": {
                "error": "#ffb4ab",
                "secondary-fixed": "#ffdadb",
                "on-tertiary-container": "#006c5c",
                "tertiary-fixed-dim": "#00dfc1",
                "on-surface": "#eae2cf",
                "on-background": "#eae2cf",
                "surface-container": "#231f14",
                "on-secondary": "#67001b",
                "on-primary": "#3a3000",
                "outline-variant": "#4d4732",
                "surface-container-highest": "#393528",
                "surface-bright": "#3d392c",
                "outline": "#999077",
                "primary-container": "#ffd700",
                "error-container": "#93000a",
                "tertiary": "#d7fff3",
                "tertiary-container": "#00f5d4",
                "surface-dim": "#161308",
                "surface-container-lowest": "#110e05",
                "surface": "#161308",
                "surface-variant": "#393528",
                "on-tertiary-fixed-variant": "#005144",
                "on-tertiary": "#00382f",
                "on-secondary-fixed": "#40000e",
                "secondary-fixed-dim": "#ffb2b7",
                "secondary-container": "#ff506b",
                "on-error": "#690005",
                "on-surface-variant": "#d0c6ab",
                "background": "#161308",
                "tertiary-fixed": "#26fedc",
                "on-primary-fixed-variant": "#544600",
                "on-secondary-container": "#5b0017",
                "on-primary-fixed": "#221b00",
                "on-error-container": "#ffdad6",
                "surface-container-low": "#1f1b10",
                "secondary": "#ffb2b7",
                "on-primary-container": "#705e00",
                "primary-fixed": "#ffe16d",
                "on-tertiary-fixed": "#00201a",
                "primary": "#fff6df",
                "inverse-on-surface": "#343024",
                "surface-container-high": "#2e2a1e",
                "inverse-surface": "#eae2cf",
                "surface-tint": "#e9c400",
                "on-secondary-fixed-variant": "#92002a",
                "inverse-primary": "#705d00",
                "primary-fixed-dim": "#e9c400"
        },
        "borderRadius": {
                "DEFAULT": "1rem",
                "lg": "2rem",
                "xl": "3rem",
                "full": "9999px"
        },
        "spacing": {
                "container-max-width": "1280px",
                "margin-mobile": "16px",
                "unit": "4px",
                "margin-desktop": "48px",
                "gutter": "24px",
                "base": "8px",
                "xs": "4px",
                "sm": "12px",
                "lg": "32px",
                "md": "20px",
                "xl": "48px"
        },
        "fontFamily": {
                "headline-lg": [
                        "Plus Jakarta Sans"
                ],
                "display-lg": [
                        "Plus Jakarta Sans"
                ],
                "label-lg": [
                        "Plus Jakarta Sans"
                ],
                "headline-md": [
                        "Plus Jakarta Sans"
                ],
                "body-lg": [
                        "Plus Jakarta Sans"
                ],
                "label-sm": [
                        "Plus Jakarta Sans"
                ],
                "body-md": [
                        "Plus Jakarta Sans"
                ],
                "label-bold": ["Plus Jakarta Sans"],
                "headline-lg-mobile": ["Plus Jakarta Sans"]
        },
        "fontSize": {
                "headline-lg": [
                        "32px",
                        {
                                "lineHeight": "40px",
                                "fontWeight": "700"
                        }
                ],
                "display-lg": [
                        "48px",
                        {
                                "lineHeight": "56px",
                                "letterSpacing": "-0.02em",
                                "fontWeight": "800"
                        }
                ],
                "label-lg": [
                        "14px",
                        {
                                "lineHeight": "20px",
                                "letterSpacing": "0.05em",
                                "fontWeight": "600"
                        }
                ],
                "headline-md": [
                        "24px",
                        {
                                "lineHeight": "32px",
                                "fontWeight": "700"
                        }
                ],
                "body-lg": [
                        "18px",
                        {
                                "lineHeight": "28px",
                                "fontWeight": "400"
                        }
                ],
                "label-sm": [
                        "12px",
                        {
                                "lineHeight": "16px",
                                "fontWeight": "600"
                        }
                ],
                "body-md": [
                        "16px",
                        {
                                "lineHeight": "24px",
                                "fontWeight": "400"
                        }
                ],
                "label-bold": ["14px", {"lineHeight": "20px", "fontWeight": "700"}],
                "headline-lg-mobile": ["32px", {"lineHeight": "38px", "fontWeight": "800"}]
        }
},
    },
  }
</script>
<style>
    .material-symbols-outlined {
      font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
    }
    .custom-shadow-sm { box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3); }
    .custom-shadow-md { box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4); }
    .spring-hover { transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
    .spring-hover:hover { transform: scale(1.02); }
    .spring-hover:active { transform: scale(0.95); }
  </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
</head>
<body class="bg-background text-on-background font-body-md min-h-screen pb-32">
<!-- TopAppBar -->
<header class="w-full top-0 sticky z-50 bg-background flex justify-between items-center px-margin-mobile py-base shadow-[0_4px_10px_rgba(0,0,0,0.3)]">
<div class="flex items-center gap-sm transition-all duration-300 ease-out active:scale-95 hover:scale-105 transition-transform">
<div class="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center overflow-hidden border-2 border-primary">
<img alt="Avatar" class="w-full h-full object-cover" data-alt="A vibrant geometric pattern avatar featuring abstract shapes and festive colors including red, yellow, and white. The style is playful and tactile, resembling a high-quality vector illustration for a festival-themed application. The lighting is bright and cheerful, reinforcing a celebratory and welcoming atmosphere." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmuG7MAaQfNRoOgufN9eAxpGtuQ7WmPBwZfDaoh2MkwYDmer-TQPmf8Csvt8KN6rVepGxFGyBLBkbdn7tnU6o4CvCqXiCZs7m0IgAsnjX7hAgMha7q2-LAZmnqIBn9tSUm50BjtI4PSvTTMxb9yp_TVyxqQ-a_zgjym41lVOHctTaRHqzg-uxsAeW3sczOL2uMWwysfssn7Kb8wvV_yHdxsoBRNDcZTOPBVUKtymT0fwVaFPA0i8D2fCfLTJrs277O40vLcxTXYzs"/>
</div>
</div>
<h1 class="font-headline-lg text-headline-lg text-primary italic">GeoLoop</h1>
<button class="transition-all duration-300 ease-out active:scale-95 hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-primary text-headline-md" data-icon="settings">settings</span>
</button>
</header>
<main class="max-w-xl mx-auto px-margin-mobile pt-lg">
<!-- Profile Hero Section -->
<section class="mb-xl text-center">
<div class="relative inline-block mb-md">
<div class="w-32 h-32 rounded-xl bg-surface-container-highest p-base flex items-center justify-center custom-shadow-md border-2 border-primary-container">
<span class="material-symbols-outlined text-[64px] text-primary" data-icon="celebration" style="font-variation-settings: 'FILL' 1;">celebration</span>
</div>
<div class="absolute -bottom-2 -right-2 bg-secondary-container text-on-secondary-container p-xs rounded-full border-2 border-background custom-shadow-sm">
<span class="material-symbols-outlined text-md" data-icon="edit">edit</span>
</div>
</div>
<h2 class="font-headline-md text-headline-md text-primary mb-xs">Captain Carnival</h2>
<p class="font-body-md text-on-surface-variant opacity-80">Rookie Scavenger • LVL 14</p>
</section>
<!-- Settings Groups -->
<div class="space-y-gutter">
<!-- Account Section -->
<section class="bg-surface-container-low p-md rounded-lg custom-shadow-sm border border-outline-variant/30">
<div class="flex items-center gap-sm mb-md">
<span class="material-symbols-outlined text-primary" data-icon="person">person</span>
<h3 class="font-label-bold text-label-bold text-on-surface">Account Settings</h3>
</div>
<div class="space-y-sm">
<div class="flex items-center justify-between p-sm bg-surface-container-high rounded-md spring-hover">
<span class="font-body-md text-on-surface">Profile Identity</span>
<span class="material-symbols-outlined text-on-surface-variant" data-icon="chevron_right">chevron_right</span>
</div>
<div class="flex items-center justify-between p-sm bg-surface-container-high rounded-md spring-hover">
<span class="font-body-md text-on-surface">Email Address</span>
<span class="text-on-surface-variant text-sm font-body-md">geo.pro@fest.com</span>
</div>
</div>
</section>
<!-- Notifications Section -->
<section class="bg-surface-container-low p-md rounded-lg custom-shadow-sm border border-outline-variant/30">
<div class="flex items-center gap-sm mb-md">
<span class="material-symbols-outlined text-primary" data-icon="notifications">notifications</span>
<h3 class="font-label-bold text-label-bold text-on-surface">Notifications</h3>
</div>
<div class="space-y-sm">
<!-- Playful Toggle 1 -->
<div class="flex items-center justify-between p-sm bg-surface-container-high rounded-md">
<span class="font-body-md text-on-surface">Mission Alerts</span>
<button class="w-14 h-8 bg-primary rounded-full relative flex items-center px-1 transition-colors duration-300 shadow-inner">
<div class="w-6 h-6 bg-surface-container-lowest rounded-full shadow-md translate-x-6"></div>
</button>
</div>
<!-- Playful Toggle 2 -->
<div class="flex items-center justify-between p-sm bg-surface-container-high rounded-md">
<span class="font-body-md text-on-surface">Cargo Updates</span>
<button class="w-14 h-8 bg-surface-container-highest rounded-full relative flex items-center px-1 transition-colors duration-300">
<div class="w-6 h-6 bg-surface-container-lowest rounded-full shadow-md translate-x-0"></div>
</button>
</div>
</div>
</section>
<!-- Privacy & Security -->
<section class="bg-surface-container-low p-md rounded-lg custom-shadow-sm border border-outline-variant/30">
<div class="flex items-center gap-sm mb-md">
<span class="material-symbols-outlined text-primary" data-icon="security">security</span>
<h3 class="font-label-bold text-label-bold text-on-surface">Privacy &amp; Security</h3>
</div>
<div class="grid grid-cols-2 gap-sm">
<div class="p-md bg-tertiary-fixed/20 rounded-md text-center border border-tertiary/20 spring-hover">
<span class="material-symbols-outlined text-tertiary block mb-xs" data-icon="location_on" style="font-variation-settings: 'FILL' 1;">location_on</span>
<span class="font-label-bold text-tertiary text-xs">GPS Stealth</span>
</div>
<div class="p-md bg-secondary-fixed/20 rounded-md text-center border border-secondary/20 spring-hover">
<span class="material-symbols-outlined text-secondary block mb-xs" data-icon="lock" style="font-variation-settings: 'FILL' 1;">lock</span>
<span class="font-label-bold text-secondary text-xs">Cargo Lock</span>
</div>
</div>
</section>
<!-- Sign Out Action -->
<button class="w-full bg-primary text-on-primary font-headline-md text-headline-md py-md rounded-xl spring-hover shadow-[0_8px_20px_rgba(0,0,0,0.5)] mt-xl flex items-center justify-center gap-sm">
<span class="material-symbols-outlined" data-icon="logout">logout</span>
        Sign Out
      </button>
<div class="text-center py-lg opacity-40">
<p class="font-label-bold text-label-bold">v2.4.0-CARNIVAL</p>
</div>
</div>
</main>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-margin-mobile pb-md pt-sm bg-surface-container shadow-[0_-8px_20px_rgba(0,0,0,0.3)] rounded-t-xl z-50">
<div class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90 hover:bg-surface-container-highest transition-colors">
<span class="material-symbols-outlined" data-icon="military_tech">military_tech</span>
<span class="font-label-bold text-label-bold">Missions</span>
</div>
<div class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90 hover:bg-surface-container-highest transition-colors">
<span class="material-symbols-outlined" data-icon="radar">radar</span>
<span class="font-label-bold text-label-bold">Scan</span>
</div>
<div class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90 hover:bg-surface-container-highest transition-colors">
<span class="material-symbols-outlined" data-icon="leaderboard">leaderboard</span>
<span class="font-label-bold text-label-bold">Rank</span>
</div>
<div class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90 hover:bg-surface-container-highest transition-colors">
<span class="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
<span class="font-label-bold text-label-bold">Cargo</span>
</div>
</nav>
</body></html>`,
  },
  Missions: {
    light: `<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&amp;family=Be+Vietnam+Pro:wght@400;500&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
    tailwind.config = {
      darkMode: "class",
      theme: {
        extend: {
          "colors": {
                  "background": "#fff8f7",
                  "surface-container-highest": "#fbdbdb",
                  "surface-tint": "#bf0031",
                  "inverse-primary": "#ffb3b4",
                  "primary": "#ba0030",
                  "error-container": "#ffdad6",
                  "primary-container": "#e12444",
                  "tertiary-fixed-dim": "#44ddc1",
                  "on-secondary": "#ffffff",
                  "tertiary-container": "#008471",
                  "on-secondary-fixed": "#221b00",
                  "secondary-fixed-dim": "#e9c400",
                  "on-error-container": "#93000a",
                  "error": "#ba1a1a",
                  "surface-dim": "#f2d3d2",
                  "surface-container-low": "#fff0f0",
                  "surface-bright": "#fff8f7",
                  "on-primary-fixed": "#40000a",
                  "on-tertiary": "#ffffff",
                  "on-surface-variant": "#5c3f40",
                  "on-secondary-container": "#6e5c00",
                  "primary-fixed": "#ffdad9",
                  "secondary": "#705d00",
                  "inverse-surface": "#3f2c2c",
                  "on-background": "#281717",
                  "on-error": "#ffffff",
                  "surface-container": "#ffe9e8",
                  "on-tertiary-fixed": "#00201a",
                  "on-primary-container": "#fffbff",
                  "on-primary": "#ffffff",
                  "on-surface": "#281717",
                  "outline": "#906f6f",
                  "tertiary": "#006859",
                  "secondary-container": "#fcd400",
                  "on-secondary-fixed-variant": "#544600",
                  "on-primary-fixed-variant": "#920024",
                  "on-tertiary-fixed-variant": "#005145",
                  "primary-fixed-dim": "#ffb3b4",
                  "surface": "#fff8f7",
                  "on-tertiary-container": "#f4fffa",
                  "surface-container-lowest": "#ffffff",
                  "surface-variant": "#fbdbdb",
                  "outline-variant": "#e5bdbd",
                  "secondary-fixed": "#ffe16d",
                  "inverse-on-surface": "#ffedec",
                  "tertiary-fixed": "#68fadd",
                  "surface-container-high": "#ffe1e1"
          },
          "borderRadius": {
                  "DEFAULT": "1rem",
                  "lg": "2rem",
                  "xl": "3rem",
                  "full": "9999px"
          },
          "spacing": {
                  "base": "8px",
                  "xs": "4px",
                  "gutter": "16px",
                  "sm": "12px",
                  "lg": "32px",
                  "margin-desktop": "64px",
                  "md": "20px",
                  "margin-mobile": "20px",
                  "xl": "48px"
          },
          "fontFamily": {
                  "headline-lg": ["Plus Jakarta Sans"],
                  "label-bold": ["Plus Jakarta Sans"],
                  "body-md": ["Be Vietnam Pro"],
                  "body-lg": ["Be Vietnam Pro"],
                  "headline-md": ["Plus Jakarta Sans"],
                  "headline-lg-mobile": ["Plus Jakarta Sans"]
          },
          "fontSize": {
                  "headline-lg": ["40px", {"lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "800"}],
                  "label-bold": ["14px", {"lineHeight": "20px", "fontWeight": "700"}],
                  "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                  "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                  "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "700"}],
                  "headline-lg-mobile": ["32px", {"lineHeight": "38px", "fontWeight": "800"}]
          }
        },
      },
    }
  </script>
<style>
    .material-symbols-outlined {
      font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
    }
    .custom-shimmer {
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
      background-size: 200% 100%;
    }
    .sunset-gradient {
      background: linear-gradient(135deg, #ba0030 0%, #e12444 50%, #fcd400 100%);
    }
  </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background text-on-background font-body-md min-h-screen pb-24 overflow-x-hidden">
<!-- TopAppBar -->
<header class="w-full top-0 sticky flex justify-between items-center px-margin-mobile py-base bg-background dark:bg-background shadow-[0_4px_10px_rgba(186,0,48,0.1)] z-40">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center overflow-hidden transition-all duration-300 ease-out active:scale-95 hover:scale-105">
<div class="w-full h-full bg-surface-container-highest" data-alt="An abstract festive geometric pattern avatar with repeating red and yellow shapes on a light background, designed as a minimal vector graphic logo for a profile picture. The style is playful and tactile, evoking a sense of outdoor festival energy with bright organic colors." style="background-image: repeating-conic-gradient(#ba0030 0% 25%, #fcd400 0% 50%); background-size: 10px 10px;"></div>
</div>
<span class="font-headline-lg text-headline-lg text-primary dark:text-primary-fixed italic">GeoLoop</span>
</div>
<button class="material-symbols-outlined text-primary dark:text-inverse-primary text-[28px] transition-all duration-300 ease-out active:scale-95 hover:scale-105">settings</button>
</header>
<!-- Main Content Canvas -->
<main class="px-margin-mobile pt-lg max-w-5xl mx-auto">
<!-- Hero / Active Mission -->
<section class="mb-xl">
<div class="relative overflow-hidden rounded-xl bg-surface-container-low p-gutter border border-outline-variant shadow-[0_8px_30px_rgba(186,0,48,0.08)]">
<div class="flex justify-between items-start mb-sm">
<div>
<span class="inline-flex items-center px-sm py-xs rounded-full bg-primary text-on-primary text-[10px] font-bold tracking-widest uppercase mb-xs">Active Now</span>
<h2 class="font-headline-md text-headline-md text-on-surface">The Grand Bazaar Loop</h2>
</div>
<div class="w-12 h-12 rounded-lg bg-secondary-container flex items-center justify-center text-on-secondary-container">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">stars</span>
</div>
</div>
<p class="text-on-surface-variant font-body-md mb-md max-w-md">Navigate through the hidden corridors of the central market to find 5 lost artifacts before the festival ends.</p>
<!-- Progress Bar -->
<div class="space-y-xs mb-lg">
<div class="flex justify-between text-label-bold font-label-bold text-on-surface-variant">
<span>Progress</span>
<span class="text-primary">60%</span>
</div>
<div class="h-4 w-full bg-surface-container-highest rounded-full overflow-hidden">
<div class="h-full w-[60%] bg-gradient-to-r from-primary to-primary-container relative">
<div class="absolute inset-0 custom-shimmer opacity-30"></div>
</div>
</div>
</div>
<button class="w-full py-md rounded-full sunset-gradient text-on-primary font-headline-md shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-sm">
          Continue
          <span class="material-symbols-outlined">arrow_forward</span>
</button>
</div>
</section>
<!-- Missions Grid -->
<section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
<!-- Epic Mission -->
<div class="bg-white rounded-lg p-gutter border border-outline-variant shadow-[0_4px_10px_rgba(186,0,48,0.05)] transition-all duration-300 hover:scale-[1.02] group">
<div class="flex justify-between items-center mb-md">
<span class="px-sm py-xs rounded-full bg-secondary-container text-on-secondary-container text-label-bold font-label-bold">Epic</span>
<span class="material-symbols-outlined text-outline group-hover:text-primary transition-colors">info</span>
</div>
<div class="aspect-square w-full rounded-lg bg-surface-container mb-md flex items-center justify-center">
<span class="material-symbols-outlined text-[64px] text-primary" style="font-variation-settings: 'FILL' 1;">landscape</span>
</div>
<h3 class="font-headline-md text-[20px] text-on-surface mb-xs">Mountain Peak Pulse</h3>
<p class="text-on-surface-variant text-[14px] mb-md leading-tight">Climb the festival's highest watchpoint for a panoramic view sync.</p>
<div class="h-2 w-full bg-surface-container-highest rounded-full">
<div class="h-full w-0 bg-tertiary-container rounded-full"></div>
</div>
</div>
<!-- Rare Mission -->
<div class="bg-white rounded-lg p-gutter border border-outline-variant shadow-[0_4px_10px_rgba(186,0,48,0.05)] transition-all duration-300 hover:scale-[1.02] group">
<div class="flex justify-between items-center mb-md">
<span class="px-sm py-xs rounded-full bg-tertiary text-on-tertiary text-label-bold font-label-bold">Rare</span>
<span class="material-symbols-outlined text-outline group-hover:text-primary transition-colors">info</span>
</div>
<div class="aspect-square w-full rounded-lg bg-surface-container mb-md flex items-center justify-center">
<span class="material-symbols-outlined text-[64px] text-tertiary" style="font-variation-settings: 'FILL' 1;">eco</span>
</div>
<h3 class="font-headline-md text-[20px] text-on-surface mb-xs">Bio-Lume Hunt</h3>
<p class="text-on-surface-variant text-[14px] mb-md leading-tight">Collect 12 bioluminescent samples from the enchanted garden.</p>
<div class="h-2 w-full bg-surface-container-highest rounded-full">
<div class="h-full w-1/3 bg-tertiary-fixed-dim rounded-full"></div>
</div>
</div>
<!-- Common Mission -->
<div class="bg-white rounded-lg p-gutter border border-outline-variant shadow-[0_4px_10px_rgba(186,0,48,0.05)] transition-all duration-300 hover:scale-[1.02] group">
<div class="flex justify-between items-center mb-md">
<span class="px-sm py-xs rounded-full bg-surface-container-highest text-on-surface-variant text-label-bold font-label-bold">Common</span>
<span class="material-symbols-outlined text-outline group-hover:text-primary transition-colors">info</span>
</div>
<div class="aspect-square w-full rounded-lg bg-surface-container mb-md flex items-center justify-center">
<span class="material-symbols-outlined text-[64px] text-on-surface-variant" style="font-variation-settings: 'FILL' 1;">groups</span>
</div>
<h3 class="font-headline-md text-[20px] text-on-surface mb-xs">Tribe Greeting</h3>
<p class="text-on-surface-variant text-[14px] mb-md leading-tight">Interact with 3 different festival clans in the main arena.</p>
<div class="h-2 w-full bg-surface-container-highest rounded-full">
<div class="h-full w-full bg-primary rounded-full"></div>
</div>
</div>
<!-- Rare Mission 2 -->
<div class="bg-white rounded-lg p-gutter border border-outline-variant shadow-[0_4px_10px_rgba(186,0,48,0.05)] transition-all duration-300 hover:scale-[1.02] group">
<div class="flex justify-between items-center mb-md">
<span class="px-sm py-xs rounded-full bg-tertiary text-on-tertiary text-label-bold font-label-bold">Rare</span>
<span class="material-symbols-outlined text-outline group-hover:text-primary transition-colors">info</span>
</div>
<div class="aspect-square w-full rounded-lg bg-surface-container mb-md flex items-center justify-center">
<span class="material-symbols-outlined text-[64px] text-tertiary" style="font-variation-settings: 'FILL' 1;">music_note</span>
</div>
<h3 class="font-headline-md text-[20px] text-on-surface mb-xs">Sound Wave Collector</h3>
<p class="text-on-surface-variant text-[14px] mb-md leading-tight">Capture harmonic frequencies from 3 different music stages.</p>
<div class="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
<div class="h-full w-[80%] bg-gradient-to-r from-tertiary to-tertiary-fixed-dim rounded-full"></div>
</div>
</div>
</section>
</main>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-margin-mobile pb-md pt-sm bg-surface-container dark:bg-surface-dim shadow-[0_-8px_20px_rgba(186,0,48,0.15)] z-50 rounded-t-xl">
<!-- Active Item: Missions -->
<a class="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-lg py-xs transition-all duration-300 hover:-translate-y-1 active:scale-90" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">military_tech</span>
<span class="font-label-bold text-label-bold">Missions</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-container-highest transition-colors rounded-lg p-xs hover:-translate-y-1 active:scale-90" href="#">
<span class="material-symbols-outlined">radar</span>
<span class="font-label-bold text-label-bold">Scan</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-container-highest transition-colors rounded-lg p-xs hover:-translate-y-1 active:scale-90" href="#">
<span class="material-symbols-outlined">leaderboard</span>
<span class="font-label-bold text-label-bold">Rank</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-container-highest transition-colors rounded-lg p-xs hover:-translate-y-1 active:scale-90" href="#">
<span class="material-symbols-outlined">inventory_2</span>
<span class="font-label-bold text-label-bold">Cargo</span>
</a>
</nav>
</body></html>`,
    dark: `<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&amp;family=Be+Vietnam+Pro:wght@400;500&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
  tailwind.config = {
    darkMode: "class",
    theme: {
      extend: {
        "colors": {
                "surface": "#161308",
                "on-tertiary-container": "#006c5c",
                "on-secondary-container": "#5b0017",
                "surface-container": "#231f14",
                "secondary": "#ffb2b7",
                "inverse-surface": "#eae2cf",
                "primary-fixed-dim": "#e9c400",
                "on-tertiary": "#00382f",
                "surface-container-highest": "#393528",
                "on-primary-container": "#705e00",
                "on-error": "#690005",
                "primary-fixed": "#ffe16d",
                "on-tertiary-fixed": "#00201a",
                "inverse-primary": "#705d00",
                "on-secondary-fixed-variant": "#92002a",
                "secondary-container": "#ff506b",
                "inverse-on-surface": "#343024",
                "error-container": "#93000a",
                "surface-bright": "#3d392c",
                "on-background": "#eae2cf",
                "surface-container-low": "#1f1b10",
                "on-secondary-fixed": "#40000e",
                "background": "#161308",
                "on-surface-variant": "#d0c6ab",
                "tertiary": "#d7fff3",
                "on-error-container": "#ffdad6",
                "secondary-fixed": "#ffdadb",
                "surface-variant": "#393528",
                "on-secondary": "#67001b",
                "tertiary-fixed-dim": "#00dfc1",
                "primary": "#fff6df",
                "on-primary-fixed": "#221b00",
                "on-surface": "#eae2cf",
                "surface-container-high": "#2e2a1e",
                "secondary-fixed-dim": "#ffb2b7",
                "surface-tint": "#e9c400",
                "outline": "#999077",
                "surface-container-lowest": "#110e05",
                "on-primary-fixed-variant": "#544600",
                "tertiary-fixed": "#26fedc",
                "surface-dim": "#161308",
                "tertiary-container": "#00f5d4",
                "on-tertiary-fixed-variant": "#005144",
                "outline-variant": "#4d4732",
                "primary-container": "#ffd700",
                "on-primary": "#3a3000",
                "error": "#ffb4ab"
        },
        "borderRadius": {
                "DEFAULT": "1rem",
                "lg": "2rem",
                "xl": "3rem",
                "full": "9999px"
        },
        "spacing": {
                "gutter": "24px",
                "unit": "4px",
                "margin-mobile": "16px",
                "margin-desktop": "48px",
                "container-max-width": "1280px",
                "base": "8px",
                "xs": "4px",
                "sm": "12px",
                "lg": "32px",
                "md": "20px",
                "xl": "48px"
        },
        "fontFamily": {
                "label-lg": [
                        "Plus Jakarta Sans"
                ],
                "body-md": [
                        "Plus Jakarta Sans"
                ],
                "headline-md": [
                        "Plus Jakarta Sans"
                ],
                "label-sm": [
                        "Plus Jakarta Sans"
                ],
                "body-lg": [
                        "Plus Jakarta Sans"
                ],
                "headline-lg": [
                        "Plus Jakarta Sans"
                ],
                "display-lg": [
                        "Plus Jakarta Sans"
                ],
                "label-bold": ["Plus Jakarta Sans"],
                "headline-lg-mobile": ["Plus Jakarta Sans"]
        },
        "fontSize": {
                "label-lg": [
                        "14px",
                        {
                                "lineHeight": "20px",
                                "letterSpacing": "0.05em",
                                "fontWeight": "600"
                        }
                ],
                "body-md": [
                        "16px",
                        {
                                "lineHeight": "24px",
                                "fontWeight": "400"
                        }
                ],
                "headline-md": [
                        "24px",
                        {
                                "lineHeight": "32px",
                                "fontWeight": "700"
                        }
                ],
                "label-sm": [
                        "12px",
                        {
                                "lineHeight": "16px",
                                "fontWeight": "600"
                        }
                ],
                "body-lg": [
                        "18px",
                        {
                                "lineHeight": "28px",
                                "fontWeight": "400"
                        }
                ],
                "headline-lg": [
                        "32px",
                        {
                                "lineHeight": "40px",
                                "fontWeight": "700"
                        }
                ],
                "display-lg": [
                        "48px",
                        {
                                "lineHeight": "56px",
                                "letterSpacing": "-0.02em",
                                "fontWeight": "800"
                        }
                ],
                "label-bold": ["14px", {"lineHeight": "20px", "fontWeight": "700"}],
                "headline-lg-mobile": ["32px", {"lineHeight": "38px", "fontWeight": "800"}]
        }
},
    },
  }
</script>
<style>
    .material-symbols-outlined {
      font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
    }
    .custom-shimmer {
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
      background-size: 200% 100%;
    }
    .sunset-gradient {
      background: linear-gradient(135deg, #ff506b 0%, #92002a 50%, #ffd700 100%);
    }
  </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
</head>
<body class="bg-background text-on-background font-body-md min-h-screen pb-24 overflow-x-hidden">
<!-- TopAppBar -->
<header class="w-full top-0 sticky flex justify-between items-center px-margin-mobile py-base bg-background dark:bg-background shadow-[0_4px_10px_rgba(255,80,107,0.1)] z-40">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center overflow-hidden transition-all duration-300 ease-out active:scale-95 hover:scale-105">
<div class="w-full h-full bg-surface-container-highest" data-alt="An abstract festive geometric pattern avatar with repeating red and yellow shapes on a light background, designed as a minimal vector graphic logo for a profile picture. The style is playful and tactile, evoking a sense of outdoor festival energy with bright organic colors." style="background-image: repeating-conic-gradient(#ff506b 0% 25%, #ffd700 0% 50%); background-size: 10px 10px;"></div>
</div>
<span class="font-headline-lg text-headline-lg text-primary-container dark:text-primary-fixed italic">GeoLoop</span>
</div>
<button class="material-symbols-outlined text-primary-container dark:text-inverse-primary text-[28px] transition-all duration-300 ease-out active:scale-95 hover:scale-105">settings</button>
</header>
<!-- Main Content Canvas -->
<main class="px-margin-mobile pt-lg max-w-5xl mx-auto">
<!-- Hero / Active Mission -->
<section class="mb-xl">
<div class="relative overflow-hidden rounded-xl bg-surface-container-low p-gutter border border-outline-variant shadow-[0_8px_30px_rgba(255,80,107,0.08)]">
<div class="flex justify-between items-start mb-sm">
<div>
<span class="inline-flex items-center px-sm py-xs rounded-full bg-primary-container text-on-primary-container text-[10px] font-bold tracking-widest uppercase mb-xs">Active Now</span>
<h2 class="font-headline-md text-headline-md text-on-surface">The Grand Bazaar Loop</h2>
</div>
<div class="w-12 h-12 rounded-lg bg-secondary-container flex items-center justify-center text-on-secondary-container">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">stars</span>
</div>
</div>
<p class="text-on-surface-variant font-body-md mb-md max-w-md">Navigate through the hidden corridors of the central market to find 5 lost artifacts before the festival ends.</p>
<!-- Progress Bar -->
<div class="space-y-xs mb-lg">
<div class="flex justify-between text-label-bold font-label-bold text-on-surface-variant">
<span>Progress</span>
<span class="text-primary-container">60%</span>
</div>
<div class="h-4 w-full bg-surface-container-highest rounded-full overflow-hidden">
<div class="h-full w-[60%] bg-gradient-to-r from-secondary-container to-primary-container relative">
<div class="absolute inset-0 custom-shimmer opacity-30"></div>
</div>
</div>
</div>
<button class="w-full py-md rounded-full sunset-gradient text-on-primary font-headline-md shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-sm">
          Continue
          <span class="material-symbols-outlined">arrow_forward</span>
</button>
</div>
</section>
<!-- Missions Grid -->
<section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
<!-- Epic Mission -->
<div class="bg-surface-container rounded-lg p-gutter border border-outline-variant shadow-[0_4px_10px_rgba(255,80,107,0.05)] transition-all duration-300 hover:scale-[1.02] group">
<div class="flex justify-between items-center mb-md">
<span class="px-sm py-xs rounded-full bg-secondary-container text-on-secondary-container text-label-bold font-label-bold">Epic</span>
<span class="material-symbols-outlined text-outline group-hover:text-primary-container transition-colors">info</span>
</div>
<div class="aspect-square w-full rounded-lg bg-surface-container-high mb-md flex items-center justify-center">
<span class="material-symbols-outlined text-[64px] text-primary-container" style="font-variation-settings: 'FILL' 1;">landscape</span>
</div>
<h3 class="font-headline-md text-[20px] text-on-surface mb-xs">Mountain Peak Pulse</h3>
<p class="text-on-surface-variant text-[14px] mb-md leading-tight">Climb the festival's highest watchpoint for a panoramic view sync.</p>
<div class="h-2 w-full bg-surface-container-highest rounded-full">
<div class="h-full w-0 bg-tertiary-container rounded-full"></div>
</div>
</div>
<!-- Rare Mission -->
<div class="bg-surface-container rounded-lg p-gutter border border-outline-variant shadow-[0_4px_10px_rgba(255,80,107,0.05)] transition-all duration-300 hover:scale-[1.02] group">
<div class="flex justify-between items-center mb-md">
<span class="px-sm py-xs rounded-full bg-tertiary text-on-tertiary text-label-bold font-label-bold">Rare</span>
<span class="material-symbols-outlined text-outline group-hover:text-primary-container transition-colors">info</span>
</div>
<div class="aspect-square w-full rounded-lg bg-surface-container-high mb-md flex items-center justify-center">
<span class="material-symbols-outlined text-[64px] text-tertiary" style="font-variation-settings: 'FILL' 1;">eco</span>
</div>
<h3 class="font-headline-md text-[20px] text-on-surface mb-xs">Bio-Lume Hunt</h3>
<p class="text-on-surface-variant text-[14px] mb-md leading-tight">Collect 12 bioluminescent samples from the enchanted garden.</p>
<div class="h-2 w-full bg-surface-container-highest rounded-full">
<div class="h-full w-1/3 bg-tertiary-fixed-dim rounded-full"></div>
</div>
</div>
<!-- Common Mission -->
<div class="bg-surface-container rounded-lg p-gutter border border-outline-variant shadow-[0_4px_10px_rgba(255,80,107,0.05)] transition-all duration-300 hover:scale-[1.02] group">
<div class="flex justify-between items-center mb-md">
<span class="px-sm py-xs rounded-full bg-surface-container-highest text-on-surface-variant text-label-bold font-label-bold">Common</span>
<span class="material-symbols-outlined text-outline group-hover:text-primary-container transition-colors">info</span>
</div>
<div class="aspect-square w-full rounded-lg bg-surface-container-high mb-md flex items-center justify-center">
<span class="material-symbols-outlined text-[64px] text-on-surface-variant" style="font-variation-settings: 'FILL' 1;">groups</span>
</div>
<h3 class="font-headline-md text-[20px] text-on-surface mb-xs">Tribe Greeting</h3>
<p class="text-on-surface-variant text-[14px] mb-md leading-tight">Interact with 3 different festival clans in the main arena.</p>
<div class="h-2 w-full bg-surface-container-highest rounded-full">
<div class="h-full w-full bg-primary-container rounded-full"></div>
</div>
</div>
<!-- Rare Mission 2 -->
<div class="bg-surface-container rounded-lg p-gutter border border-outline-variant shadow-[0_4px_10px_rgba(255,80,107,0.05)] transition-all duration-300 hover:scale-[1.02] group">
<div class="flex justify-between items-center mb-md">
<span class="px-sm py-xs rounded-full bg-tertiary text-on-tertiary text-label-bold font-label-bold">Rare</span>
<span class="material-symbols-outlined text-outline group-hover:text-primary-container transition-colors">info</span>
</div>
<div class="aspect-square w-full rounded-lg bg-surface-container-high mb-md flex items-center justify-center">
<span class="material-symbols-outlined text-[64px] text-tertiary" style="font-variation-settings: 'FILL' 1;">music_note</span>
</div>
<h3 class="font-headline-md text-[20px] text-on-surface mb-xs">Sound Wave Collector</h3>
<p class="text-on-surface-variant text-[14px] mb-md leading-tight">Capture harmonic frequencies from 3 different music stages.</p>
<div class="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
<div class="h-full w-[80%] bg-gradient-to-r from-tertiary to-tertiary-fixed-dim rounded-full"></div>
</div>
</div>
</section>
</main>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-margin-mobile pb-md pt-sm bg-surface-container dark:bg-surface-dim shadow-[0_-8px_20px_rgba(0,0,0,0.5)] z-50 rounded-t-xl border-t border-outline-variant">
<!-- Active Item: Missions -->
<a class="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full px-lg py-xs transition-all duration-300 hover:-translate-y-1 active:scale-90" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">military_tech</span>
<span class="font-label-bold text-label-bold">Missions</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-container-highest transition-colors rounded-lg p-xs hover:-translate-y-1 active:scale-90" href="#">
<span class="material-symbols-outlined">radar</span>
<span class="font-label-bold text-label-bold">Scan</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-container-highest transition-colors rounded-lg p-xs hover:-translate-y-1 active:scale-90" href="#">
<span class="material-symbols-outlined">leaderboard</span>
<span class="font-label-bold text-label-bold">Rank</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-container-highest transition-colors rounded-lg p-xs hover:-translate-y-1 active:scale-90" href="#">
<span class="material-symbols-outlined">inventory_2</span>
<span class="font-label-bold text-label-bold">Cargo</span>
</a>
</nav>
</body></html>`,
  },
  PlayerProfile: {
    light: `<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&amp;family=Be+Vietnam+Pro:wght@400;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "background": "#fff8f7",
                    "surface-container-highest": "#fbdbdb",
                    "surface-tint": "#bf0031",
                    "inverse-primary": "#ffb3b4",
                    "primary": "#ba0030",
                    "error-container": "#ffdad6",
                    "primary-container": "#e12444",
                    "tertiary-fixed-dim": "#44ddc1",
                    "on-secondary": "#ffffff",
                    "tertiary-container": "#008471",
                    "on-secondary-fixed": "#221b00",
                    "secondary-fixed-dim": "#e9c400",
                    "on-error-container": "#93000a",
                    "error": "#ba1a1a",
                    "surface-dim": "#f2d3d2",
                    "surface-container-low": "#fff0f0",
                    "surface-bright": "#fff8f7",
                    "on-primary-fixed": "#40000a",
                    "on-tertiary": "#ffffff",
                    "on-surface-variant": "#5c3f40",
                    "on-secondary-container": "#6e5c00",
                    "primary-fixed": "#ffdad9",
                    "secondary": "#705d00",
                    "inverse-surface": "#3f2c2c",
                    "on-background": "#281717",
                    "on-error": "#ffffff",
                    "surface-container": "#ffe9e8",
                    "on-tertiary-fixed": "#00201a",
                    "on-primary-container": "#fffbff",
                    "on-primary": "#ffffff",
                    "on-surface": "#281717",
                    "outline": "#906f6f",
                    "tertiary": "#006859",
                    "secondary-container": "#fcd400",
                    "on-secondary-fixed-variant": "#544600",
                    "on-primary-fixed-variant": "#920024",
                    "on-tertiary-fixed-variant": "#005145",
                    "primary-fixed-dim": "#ffb3b4",
                    "surface": "#fff8f7",
                    "on-tertiary-container": "#f4fffa",
                    "surface-container-lowest": "#ffffff",
                    "surface-variant": "#fbdbdb",
                    "outline-variant": "#e5bdbd",
                    "secondary-fixed": "#ffe16d",
                    "inverse-on-surface": "#ffedec",
                    "tertiary-fixed": "#68fadd",
                    "surface-container-high": "#ffe1e1"
            },
            "borderRadius": {
                    "DEFAULT": "1rem",
                    "lg": "2rem",
                    "xl": "3rem",
                    "full": "9999px"
            },
            "spacing": {
                    "base": "8px",
                    "xs": "4px",
                    "gutter": "16px",
                    "sm": "12px",
                    "lg": "32px",
                    "margin-desktop": "64px",
                    "md": "20px",
                    "margin-mobile": "20px",
                    "xl": "48px"
            },
            "fontFamily": {
                    "headline-lg": ["Plus Jakarta Sans"],
                    "label-bold": ["Plus Jakarta Sans"],
                    "body-md": ["Be Vietnam Pro"],
                    "body-lg": ["Be Vietnam Pro"],
                    "headline-md": ["Plus Jakarta Sans"],
                    "headline-lg-mobile": ["Plus Jakarta Sans"]
            },
            "fontSize": {
                    "headline-lg": ["40px", {"lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "800"}],
                    "label-bold": ["14px", {"lineHeight": "20px", "fontWeight": "700"}],
                    "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                    "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                    "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "700"}],
                    "headline-lg-mobile": ["32px", {"lineHeight": "38px", "fontWeight": "800"}]
            }
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .bouncy-hover:hover { transform: scale(1.02) translateY(-2px); transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .festive-pattern {
            background-image: radial-gradient(#ba0030 0.5px, transparent 0.5px), radial-gradient(#ba0030 0.5px, #fff8f7 0.5px);
            background-size: 20px 20px;
            background-position: 0 0, 10px 10px;
            opacity: 0.1;
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background text-on-background font-body-md min-h-screen pb-32">
<!-- Top Navigation -->
<header class="w-full top-0 sticky bg-background z-50 shadow-[0_4px_10px_rgba(186,0,48,0.1)] flex justify-between items-center px-margin-mobile py-base">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center overflow-hidden">
<img alt="User Avatar" class="w-full h-full" data-alt="A stylized geometric identicon avatar for a player profile, featuring symmetrical abstract patterns in shades of deep red and soft pink against a vibrant primary container background. The aesthetic is clean, playful, and minimalist, fitting perfectly within a modern festive mobile application interface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMo0txpIt0i1ifaL1XH4MUkWGjSz0EnslTDKz6wMroR-aBSrUzZrL-A6im7TXC-KNzizids496iw3alTVeanRRKExbvmU-tgUy7u7mCb2hB3z68Kzus8Z7KaJmGXalWP5vmJ73f7X6uQ-7G3VjNwbwhu3oFeX29LwGzryxz0D30uczt9GVvEvkzPdAkEJ36wWvIkY5lswWMAZr_JJkvDsLIwM76EawPX1GLIdmZu0AbvaHGkc05BrrOWH_zVpc07dZ8p07yfSeh4I"/>
</div>
<h1 class="font-headline-lg text-headline-lg text-primary italic">GeoLoop</h1>
</div>
<button class="material-symbols-outlined text-primary font-headline-md hover:scale-105 transition-transform active:scale-95" data-icon="settings">settings</button>
</header>
<main class="px-margin-mobile pt-lg space-y-lg max-w-4xl mx-auto">
<!-- Profile Header & Stats Card -->
<section class="relative overflow-hidden rounded-xl bg-surface-container shadow-[0_8px_30px_rgba(186,0,48,0.12)] p-lg">
<div class="absolute inset-0 festive-pattern pointer-events-none"></div>
<div class="relative z-10 flex flex-col md:flex-row items-center gap-lg">
<!-- Large Stylized Icon -->
<div class="w-32 h-32 md:w-40 md:h-40 bg-primary rounded-xl flex items-center justify-center shadow-lg border-4 border-surface-container-highest">
<span class="material-symbols-outlined text-white text-[80px]" style="font-variation-settings: 'FILL' 1;">rocket_launch</span>
</div>
<div class="flex-1 text-center md:text-left space-y-xs">
<h2 class="font-headline-lg-mobile text-headline-lg-mobile text-primary">Explorer_Alpha</h2>
<p class="font-body-lg text-on-surface-variant">Level 42 Master Pathfinder</p>
<div class="mt-base flex flex-wrap justify-center md:justify-start gap-sm">
<div class="bg-secondary-container px-lg py-xs rounded-full shadow-sm">
<span class="font-label-bold text-on-secondary-container">2,450 Loop Points</span>
</div>
<div class="bg-tertiary-fixed px-lg py-xs rounded-full shadow-sm">
<span class="font-label-bold text-on-tertiary-fixed">Top 5% Globally</span>
</div>
</div>
</div>
</div>
<!-- Stats Grid -->
<div class="grid grid-cols-2 md:grid-cols-4 gap-md mt-xl pt-xl border-t border-outline-variant/30 relative z-10">
<div class="text-center">
<p class="font-headline-md text-primary">128</p>
<p class="font-label-bold text-on-surface-variant uppercase text-[10px] tracking-widest">Missions</p>
</div>
<div class="text-center">
<p class="font-headline-md text-primary">842km</p>
<p class="font-label-bold text-on-surface-variant uppercase text-[10px] tracking-widest">Travelled</p>
</div>
<div class="text-center">
<p class="font-headline-md text-primary">15</p>
<p class="font-label-bold text-on-surface-variant uppercase text-[10px] tracking-widest">Cities</p>
</div>
<div class="text-center">
<p class="font-headline-md text-primary">4.9</p>
<p class="font-label-bold text-on-surface-variant uppercase text-[10px] tracking-widest">Rating</p>
</div>
</div>
</section>
<!-- Achievements Bento Grid -->
<section class="space-y-base">
<h3 class="font-headline-md text-on-surface ml-base">Achievements</h3>
<div class="grid grid-cols-2 md:grid-cols-4 gap-gutter">
<div class="bg-white p-lg rounded-xl shadow-sm border border-outline-variant/20 flex flex-col items-center justify-center space-y-sm bouncy-hover">
<div class="w-16 h-16 rounded-full bg-secondary-fixed flex items-center justify-center">
<span class="material-symbols-outlined text-on-secondary-fixed text-headline-md" style="font-variation-settings: 'FILL' 1;">military_tech</span>
</div>
<span class="font-label-bold text-center">First Runner</span>
</div>
<div class="bg-white p-lg rounded-xl shadow-sm border border-outline-variant/20 flex flex-col items-center justify-center space-y-sm bouncy-hover">
<div class="w-16 h-16 rounded-full bg-primary-fixed flex items-center justify-center">
<span class="material-symbols-outlined text-primary text-headline-md" style="font-variation-settings: 'FILL' 1;">local_fire_department</span>
</div>
<span class="font-label-bold text-center">7 Day Streak</span>
</div>
<div class="bg-white p-lg rounded-xl shadow-sm border border-outline-variant/20 flex flex-col items-center justify-center space-y-sm bouncy-hover">
<div class="w-16 h-16 rounded-full bg-tertiary-fixed flex items-center justify-center">
<span class="material-symbols-outlined text-on-tertiary-fixed text-headline-md" style="font-variation-settings: 'FILL' 1;">auto_awesome</span>
</div>
<span class="font-label-bold text-center">Loop Master</span>
</div>
<div class="bg-white p-lg rounded-xl shadow-sm border border-outline-variant/20 flex flex-col items-center justify-center space-y-sm bouncy-hover">
<div class="w-16 h-16 rounded-full bg-surface-container-highest flex items-center justify-center">
<span class="material-symbols-outlined text-on-surface-variant text-headline-md" style="font-variation-settings: 'FILL' 1;">package_2</span>
</div>
<span class="font-label-bold text-center">Cargo Pro</span>
</div>
</div>
</section>
<div class="grid grid-cols-1 md:grid-cols-2 gap-lg">
<!-- Weekly Activity Chart -->
<section class="bg-white p-lg rounded-xl shadow-sm border border-outline-variant/20 space-y-lg">
<div class="flex justify-between items-center">
<h3 class="font-headline-md text-on-surface">Weekly Energy</h3>
<span class="font-label-bold text-primary">Avg 82%</span>
</div>
<div class="flex items-end justify-between h-40 gap-xs">
<div class="w-full bg-secondary-fixed rounded-t-full h-[40%] transition-all duration-500"></div>
<div class="w-full bg-secondary-fixed rounded-t-full h-[65%] transition-all duration-500"></div>
<div class="w-full bg-secondary-fixed rounded-t-full h-[90%] transition-all duration-500"></div>
<div class="w-full bg-secondary-fixed rounded-t-full h-[55%] transition-all duration-500"></div>
<div class="w-full bg-secondary-fixed rounded-t-full h-[75%] transition-all duration-500"></div>
<div class="w-full bg-secondary-container rounded-t-full h-[100%] transition-all duration-500 relative">
<div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] px-xs py-[2px] rounded font-bold">MAX</div>
</div>
<div class="w-full bg-secondary-fixed rounded-t-full h-[30%] transition-all duration-500"></div>
</div>
<div class="flex justify-between px-xs">
<span class="text-[10px] font-label-bold text-on-surface-variant">M</span>
<span class="text-[10px] font-label-bold text-on-surface-variant">T</span>
<span class="text-[10px] font-label-bold text-on-surface-variant">W</span>
<span class="text-[10px] font-label-bold text-on-surface-variant">T</span>
<span class="text-[10px] font-label-bold text-on-surface-variant">F</span>
<span class="text-[10px] font-label-bold text-on-surface-variant">S</span>
<span class="text-[10px] font-label-bold text-on-surface-variant">S</span>
</div>
</section>
<!-- Social Passport -->
<section class="bg-white p-lg rounded-xl shadow-sm border border-outline-variant/20 space-y-lg">
<h3 class="font-headline-md text-on-surface">Social Passport</h3>
<div class="space-y-md">
<div class="flex items-center gap-md p-sm bg-surface-container-low rounded-lg bouncy-hover">
<div class="w-12 h-12 rounded-lg bg-white flex items-center justify-center text-primary shadow-sm">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">location_city</span>
</div>
<div class="flex-1">
<p class="font-label-bold">Tokyo Loop</p>
<p class="text-[12px] text-on-surface-variant">Visited Oct 2023</p>
</div>
<span class="material-symbols-outlined text-tertiary">verified</span>
</div>
<div class="flex items-center gap-md p-sm bg-surface-container-low rounded-lg bouncy-hover">
<div class="w-12 h-12 rounded-lg bg-white flex items-center justify-center text-primary shadow-sm">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">apartment</span>
</div>
<div class="flex-1">
<p class="font-label-bold">Berlin Base</p>
<p class="text-[12px] text-on-surface-variant">Visited Jan 2024</p>
</div>
<span class="material-symbols-outlined text-tertiary">verified</span>
</div>
<div class="flex items-center gap-md p-sm bg-surface-container-low rounded-lg bouncy-hover">
<div class="w-12 h-12 rounded-lg bg-white flex items-center justify-center text-primary shadow-sm opacity-50">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">castle</span>
</div>
<div class="flex-1">
<p class="font-label-bold text-on-surface-variant">London Sector</p>
<p class="text-[12px] text-on-surface-variant">Locked</p>
</div>
<span class="material-symbols-outlined text-outline">lock</span>
</div>
</div>
</section>
</div>
</main>
<!-- Bottom Navigation Bar -->
<nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-margin-mobile pb-md pt-sm bg-surface-container shadow-[0_-8px_20px_rgba(186,0,48,0.15)] rounded-t-xl z-50">
<button class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90">
<span class="material-symbols-outlined">military_tech</span>
<span class="font-label-bold text-label-bold">Missions</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90">
<span class="material-symbols-outlined">radar</span>
<span class="font-label-bold text-label-bold">Scan</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90">
<span class="material-symbols-outlined">leaderboard</span>
<span class="font-label-bold text-label-bold">Rank</span>
</button>
<button class="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-lg py-xs transition-all duration-300 hover:-translate-y-1 active:scale-90 shadow-md">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">inventory_2</span>
<span class="font-label-bold text-label-bold">Cargo</span>
</button>
</nav>
</body></html>`,
    dark: `<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&amp;family=Be+Vietnam+Pro:wght@400;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
  tailwind.config = {
    darkMode: "class",
    theme: {
      extend: {
        "colors": {
                "error": "#ffb4ab",
                "secondary-fixed": "#ffdadb",
                "on-tertiary-container": "#006c5c",
                "tertiary-fixed-dim": "#00dfc1",
                "on-surface": "#eae2cf",
                "on-background": "#eae2cf",
                "surface-container": "#231f14",
                "on-secondary": "#67001b",
                "on-primary": "#3a3000",
                "outline-variant": "#4d4732",
                "surface-container-highest": "#393528",
                "surface-bright": "#3d392c",
                "outline": "#999077",
                "primary-container": "#ffd700",
                "error-container": "#93000a",
                "tertiary": "#d7fff3",
                "tertiary-container": "#00f5d4",
                "surface-dim": "#161308",
                "surface-container-lowest": "#110e05",
                "surface": "#161308",
                "surface-variant": "#393528",
                "on-tertiary-fixed-variant": "#005144",
                "on-tertiary": "#00382f",
                "on-secondary-fixed": "#40000e",
                "secondary-fixed-dim": "#ffb2b7",
                "secondary-container": "#ff506b",
                "on-error": "#690005",
                "on-surface-variant": "#d0c6ab",
                "background": "#161308",
                "tertiary-fixed": "#26fedc",
                "on-primary-fixed-variant": "#544600",
                "on-secondary-container": "#5b0017",
                "on-primary-fixed": "#221b00",
                "on-error-container": "#ffdad6",
                "surface-container-low": "#1f1b10",
                "secondary": "#ffb2b7",
                "on-primary-container": "#705e00",
                "primary-fixed": "#ffe16d",
                "on-tertiary-fixed": "#00201a",
                "primary": "#fff6df",
                "inverse-on-surface": "#343024",
                "surface-container-high": "#2e2a1e",
                "inverse-surface": "#eae2cf",
                "surface-tint": "#e9c400",
                "on-secondary-fixed-variant": "#92002a",
                "inverse-primary": "#705d00",
                "primary-fixed-dim": "#e9c400"
        },
        "borderRadius": {
                "DEFAULT": "1rem",
                "lg": "2rem",
                "xl": "3rem",
                "full": "9999px"
        },
        "spacing": {
                "container-max-width": "1280px",
                "margin-mobile": "16px",
                "unit": "4px",
                "margin-desktop": "48px",
                "gutter": "24px",
                "base": "8px",
                "xs": "4px",
                "sm": "12px",
                "lg": "32px",
                "md": "20px",
                "xl": "48px"
        },
        "fontFamily": {
                "headline-lg": [
                        "Plus Jakarta Sans"
                ],
                "display-lg": [
                        "Plus Jakarta Sans"
                ],
                "label-lg": [
                        "Plus Jakarta Sans"
                ],
                "headline-md": [
                        "Plus Jakarta Sans"
                ],
                "body-lg": [
                        "Plus Jakarta Sans"
                ],
                "label-sm": [
                        "Plus Jakarta Sans"
                ],
                "body-md": [
                        "Plus Jakarta Sans"
                ],
                "label-bold": ["Plus Jakarta Sans"],
                "headline-lg-mobile": ["Plus Jakarta Sans"]
        },
        "fontSize": {
                "headline-lg": [
                        "32px",
                        {
                                "lineHeight": "40px",
                                "fontWeight": "700"
                        }
                ],
                "display-lg": [
                        "48px",
                        {
                                "lineHeight": "56px",
                                "letterSpacing": "-0.02em",
                                "fontWeight": "800"
                        }
                ],
                "label-lg": [
                        "14px",
                        {
                                "lineHeight": "20px",
                                "letterSpacing": "0.05em",
                                "fontWeight": "600"
                        }
                ],
                "headline-md": [
                        "24px",
                        {
                                "lineHeight": "32px",
                                "fontWeight": "700"
                        }
                ],
                "body-lg": [
                        "18px",
                        {
                                "lineHeight": "28px",
                                "fontWeight": "400"
                        }
                ],
                "label-sm": [
                        "12px",
                        {
                                "lineHeight": "16px",
                                "fontWeight": "600"
                        }
                ],
                "body-md": [
                        "16px",
                        {
                                "lineHeight": "24px",
                                "fontWeight": "400"
                        }
                ],
                "label-bold": ["14px", {"lineHeight": "20px", "fontWeight": "700"}],
                "headline-lg-mobile": ["32px", {"lineHeight": "38px", "fontWeight": "800"}]
        }
},
    },
  }
</script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .bouncy-hover:hover { transform: scale(1.02) translateY(-2px); transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .festive-pattern {
            background-image: radial-gradient(#e9c400 0.5px, transparent 0.5px), radial-gradient(#e9c400 0.5px, #161308 0.5px);
            background-size: 20px 20px;
            background-position: 0 0, 10px 10px;
            opacity: 0.1;
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
</head>
<body class="bg-background text-on-background font-body-md min-h-screen pb-32">
<!-- Top Navigation -->
<header class="w-full top-0 sticky bg-background z-50 shadow-[0_4px_10px_rgba(233,196,0,0.1)] flex justify-between items-center px-margin-mobile py-base">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center overflow-hidden">
<img alt="User Avatar" class="w-full h-full" data-alt="A stylized geometric identicon avatar for a player profile, featuring symmetrical abstract patterns in shades of deep red and soft pink against a vibrant primary container background. The aesthetic is clean, playful, and minimalist, fitting perfectly within a modern festive mobile application interface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMo0txpIt0i1ifaL1XH4MUkWGjSz0EnslTDKz6wMroR-aBSrUzZrL-A6im7TXC-KNzizids496iw3alTVeanRRKExbvmU-tgUy7u7mCb2hB3z68Kzus8Z7KaJmGXalWP5vmJ73f7X6uQ-7G3VjNwbwhu3oFeX29LwGzryxz0D30uczt9GVvEvkzPdAkEJ36wWvIkY5lswWMAZr_JJkvDsLIwM76EawPX1GLIdmZu0AbvaHGkc05BrrOWH_zVpc07dZ8p07yfSeh4I"/>
</div>
<h1 class="font-headline-lg text-headline-lg text-primary italic">GeoLoop</h1>
</div>
<button class="material-symbols-outlined text-primary font-headline-md hover:scale-105 transition-transform active:scale-95" data-icon="settings">settings</button>
</header>
<main class="px-margin-mobile pt-lg space-y-lg max-w-4xl mx-auto">
<!-- Profile Header & Stats Card -->
<section class="relative overflow-hidden rounded-xl bg-surface-container shadow-[0_8px_30px_rgba(233,196,0,0.12)] p-lg">
<div class="absolute inset-0 festive-pattern pointer-events-none"></div>
<div class="relative z-10 flex flex-col md:flex-row items-center gap-lg">
<!-- Large Stylized Icon -->
<div class="w-32 h-32 md:w-40 md:h-40 bg-primary-container rounded-xl flex items-center justify-center shadow-lg border-4 border-surface-container-highest">
<span class="material-symbols-outlined text-on-primary-container text-[80px]" style="font-variation-settings: 'FILL' 1;">rocket_launch</span>
</div>
<div class="flex-1 text-center md:text-left space-y-xs">
<h2 class="font-headline-lg-mobile text-headline-lg-mobile text-primary">Explorer_Alpha</h2>
<p class="font-body-lg text-on-surface-variant">Level 42 Master Pathfinder</p>
<div class="mt-base flex flex-wrap justify-center md:justify-start gap-sm">
<div class="bg-secondary-container px-lg py-xs rounded-full shadow-sm">
<span class="font-label-bold text-on-secondary-container">2,450 Loop Points</span>
</div>
<div class="bg-tertiary-fixed px-lg py-xs rounded-full shadow-sm">
<span class="font-label-bold text-on-tertiary-fixed">Top 5% Globally</span>
</div>
</div>
</div>
</div>
<!-- Stats Grid -->
<div class="grid grid-cols-2 md:grid-cols-4 gap-md mt-xl pt-xl border-t border-outline-variant/30 relative z-10">
<div class="text-center">
<p class="font-headline-md text-primary">128</p>
<p class="font-label-bold text-on-surface-variant uppercase text-[10px] tracking-widest">Missions</p>
</div>
<div class="text-center">
<p class="font-headline-md text-primary">842km</p>
<p class="font-label-bold text-on-surface-variant uppercase text-[10px] tracking-widest">Travelled</p>
</div>
<div class="text-center">
<p class="font-headline-md text-primary">15</p>
<p class="font-label-bold text-on-surface-variant uppercase text-[10px] tracking-widest">Cities</p>
</div>
<div class="text-center">
<p class="font-headline-md text-primary">4.9</p>
<p class="font-label-bold text-on-surface-variant uppercase text-[10px] tracking-widest">Rating</p>
</div>
</div>
</section>
<!-- Achievements Bento Grid -->
<section class="space-y-base">
<h3 class="font-headline-md text-on-surface ml-base">Achievements</h3>
<div class="grid grid-cols-2 md:grid-cols-4 gap-gutter">
<div class="bg-surface-container p-lg rounded-xl shadow-sm border border-outline-variant/20 flex flex-col items-center justify-center space-y-sm bouncy-hover">
<div class="w-16 h-16 rounded-full bg-secondary-fixed flex items-center justify-center">
<span class="material-symbols-outlined text-on-secondary-fixed text-headline-md" style="font-variation-settings: 'FILL' 1;">military_tech</span>
</div>
<span class="font-label-bold text-center text-on-surface">First Runner</span>
</div>
<div class="bg-surface-container p-lg rounded-xl shadow-sm border border-outline-variant/20 flex flex-col items-center justify-center space-y-sm bouncy-hover">
<div class="w-16 h-16 rounded-full bg-primary-fixed flex items-center justify-center">
<span class="material-symbols-outlined text-on-primary-fixed text-headline-md" style="font-variation-settings: 'FILL' 1;">local_fire_department</span>
</div>
<span class="font-label-bold text-center text-on-surface">7 Day Streak</span>
</div>
<div class="bg-surface-container p-lg rounded-xl shadow-sm border border-outline-variant/20 flex flex-col items-center justify-center space-y-sm bouncy-hover">
<div class="w-16 h-16 rounded-full bg-tertiary-fixed flex items-center justify-center">
<span class="material-symbols-outlined text-on-tertiary-fixed text-headline-md" style="font-variation-settings: 'FILL' 1;">auto_awesome</span>
</div>
<span class="font-label-bold text-center text-on-surface">Loop Master</span>
</div>
<div class="bg-surface-container p-lg rounded-xl shadow-sm border border-outline-variant/20 flex flex-col items-center justify-center space-y-sm bouncy-hover">
<div class="w-16 h-16 rounded-full bg-surface-container-highest flex items-center justify-center">
<span class="material-symbols-outlined text-on-surface-variant text-headline-md" style="font-variation-settings: 'FILL' 1;">package_2</span>
</div>
<span class="font-label-bold text-center text-on-surface">Cargo Pro</span>
</div>
</div>
</section>
<div class="grid grid-cols-1 md:grid-cols-2 gap-lg">
<!-- Weekly Activity Chart -->
<section class="bg-surface-container p-lg rounded-xl shadow-sm border border-outline-variant/20 space-y-lg">
<div class="flex justify-between items-center">
<h3 class="font-headline-md text-on-surface">Weekly Energy</h3>
<span class="font-label-bold text-primary">Avg 82%</span>
</div>
<div class="flex items-end justify-between h-40 gap-xs">
<div class="w-full bg-secondary-fixed rounded-t-full h-[40%] transition-all duration-500"></div>
<div class="w-full bg-secondary-fixed rounded-t-full h-[65%] transition-all duration-500"></div>
<div class="w-full bg-secondary-fixed rounded-t-full h-[90%] transition-all duration-500"></div>
<div class="w-full bg-secondary-fixed rounded-t-full h-[55%] transition-all duration-500"></div>
<div class="w-full bg-secondary-fixed rounded-t-full h-[75%] transition-all duration-500"></div>
<div class="w-full bg-secondary-container rounded-t-full h-[100%] transition-all duration-500 relative">
<div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary-container text-on-primary-container text-[10px] px-xs py-[2px] rounded font-bold">MAX</div>
</div>
<div class="w-full bg-secondary-fixed rounded-t-full h-[30%] transition-all duration-500"></div>
</div>
<div class="flex justify-between px-xs">
<span class="text-[10px] font-label-bold text-on-surface-variant">M</span>
<span class="text-[10px] font-label-bold text-on-surface-variant">T</span>
<span class="text-[10px] font-label-bold text-on-surface-variant">W</span>
<span class="text-[10px] font-label-bold text-on-surface-variant">T</span>
<span class="text-[10px] font-label-bold text-on-surface-variant">F</span>
<span class="text-[10px] font-label-bold text-on-surface-variant">S</span>
<span class="text-[10px] font-label-bold text-on-surface-variant">S</span>
</div>
</section>
<!-- Social Passport -->
<section class="bg-surface-container p-lg rounded-xl shadow-sm border border-outline-variant/20 space-y-lg">
<h3 class="font-headline-md text-on-surface">Social Passport</h3>
<div class="space-y-md">
<div class="flex items-center gap-md p-sm bg-surface-container-low rounded-lg bouncy-hover">
<div class="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary shadow-sm">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">location_city</span>
</div>
<div class="flex-1">
<p class="font-label-bold text-on-surface">Tokyo Loop</p>
<p class="text-[12px] text-on-surface-variant">Visited Oct 2023</p>
</div>
<span class="material-symbols-outlined text-tertiary">verified</span>
</div>
<div class="flex items-center gap-md p-sm bg-surface-container-low rounded-lg bouncy-hover">
<div class="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary shadow-sm">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">apartment</span>
</div>
<div class="flex-1">
<p class="font-label-bold text-on-surface">Berlin Base</p>
<p class="text-[12px] text-on-surface-variant">Visited Jan 2024</p>
</div>
<span class="material-symbols-outlined text-tertiary">verified</span>
</div>
<div class="flex items-center gap-md p-sm bg-surface-container-low rounded-lg bouncy-hover">
<div class="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary shadow-sm opacity-50">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">castle</span>
</div>
<div class="flex-1">
<p class="font-label-bold text-on-surface-variant">London Sector</p>
<p class="text-[12px] text-on-surface-variant">Locked</p>
</div>
<span class="material-symbols-outlined text-outline">lock</span>
</div>
</div>
</section>
</div>
</main>
<!-- Bottom Navigation Bar -->
<nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-margin-mobile pb-md pt-sm bg-surface-container shadow-[0_-8px_20px_rgba(233,196,0,0.15)] rounded-t-xl z-50 border-t border-outline-variant/30">
<button class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90 hover:text-primary">
<span class="material-symbols-outlined">military_tech</span>
<span class="font-label-bold text-label-bold">Missions</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90 hover:text-primary">
<span class="material-symbols-outlined">radar</span>
<span class="font-label-bold text-label-bold">Scan</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90 hover:text-primary">
<span class="material-symbols-outlined">leaderboard</span>
<span class="font-label-bold text-label-bold">Rank</span>
</button>
<button class="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-lg py-xs transition-all duration-300 hover:-translate-y-1 active:scale-90 shadow-md">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">inventory_2</span>
<span class="font-label-bold text-label-bold">Cargo</span>
</button>
</nav>
</body></html>`,
  },
  Leaderboard: {
    light: `<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>GeoLoop - Hall of Fame</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&amp;family=Be+Vietnam+Pro:wght@400;500&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "background": "#fff8f7",
                    "surface-container-highest": "#fbdbdb",
                    "surface-tint": "#bf0031",
                    "inverse-primary": "#ffb3b4",
                    "primary": "#ba0030",
                    "error-container": "#ffdad6",
                    "primary-container": "#e12444",
                    "tertiary-fixed-dim": "#44ddc1",
                    "on-secondary": "#ffffff",
                    "tertiary-container": "#008471",
                    "on-secondary-fixed": "#221b00",
                    "secondary-fixed-dim": "#e9c400",
                    "on-error-container": "#93000a",
                    "error": "#ba1a1a",
                    "surface-dim": "#f2d3d2",
                    "surface-container-low": "#fff0f0",
                    "surface-bright": "#fff8f7",
                    "on-primary-fixed": "#40000a",
                    "on-tertiary": "#ffffff",
                    "on-surface-variant": "#5c3f40",
                    "on-secondary-container": "#6e5c00",
                    "primary-fixed": "#ffdad9",
                    "secondary": "#705d00",
                    "inverse-surface": "#3f2c2c",
                    "on-background": "#281717",
                    "on-error": "#ffffff",
                    "surface-container": "#ffe9e8",
                    "on-tertiary-fixed": "#00201a",
                    "on-primary-container": "#fffbff",
                    "on-primary": "#ffffff",
                    "on-surface": "#281717",
                    "outline": "#906f6f",
                    "tertiary": "#006859",
                    "secondary-container": "#fcd400",
                    "on-secondary-fixed-variant": "#544600",
                    "on-primary-fixed-variant": "#920024",
                    "on-tertiary-fixed-variant": "#005145",
                    "primary-fixed-dim": "#ffb3b4",
                    "surface": "#fff8f7",
                    "on-tertiary-container": "#f4fffa",
                    "surface-container-lowest": "#ffffff",
                    "surface-variant": "#fbdbdb",
                    "outline-variant": "#e5bdbd",
                    "secondary-fixed": "#ffe16d",
                    "inverse-on-surface": "#ffedec",
                    "tertiary-fixed": "#68fadd",
                    "surface-container-high": "#ffe1e1"
            },
            "borderRadius": {
                    "DEFAULT": "1rem",
                    "lg": "2rem",
                    "xl": "3rem",
                    "full": "9999px"
            },
            "spacing": {
                    "base": "8px",
                    "xs": "4px",
                    "gutter": "16px",
                    "sm": "12px",
                    "lg": "32px",
                    "margin-desktop": "64px",
                    "md": "20px",
                    "margin-mobile": "20px",
                    "xl": "48px"
            },
            "fontFamily": {
                    "headline-lg": ["Plus Jakarta Sans"],
                    "label-bold": ["Plus Jakarta Sans"],
                    "body-md": ["Be Vietnam Pro"],
                    "body-lg": ["Be Vietnam Pro"],
                    "headline-md": ["Plus Jakarta Sans"],
                    "headline-lg-mobile": ["Plus Jakarta Sans"]
            },
            "fontSize": {
                    "headline-lg": ["40px", {"lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "800"}],
                    "label-bold": ["14px", {"lineHeight": "20px", "fontWeight": "700"}],
                    "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                    "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                    "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "700"}],
                    "headline-lg-mobile": ["32px", {"lineHeight": "38px", "fontWeight": "800"}]
            }
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .podium-gold {
            background: linear-gradient(135deg, #ffe16d 0%, #fcd400 50%, #e9c400 100%);
        }
        .podium-silver {
            background: linear-gradient(135deg, #fffbff 0%, #e5bdbd 50%, #906f6f 100%);
        }
        .podium-bronze {
            background: linear-gradient(135deg, #ffdad9 0%, #ba0030 50%, #40000a 100%);
        }
        .kinetic-float {
            animation: float 4s ease-in-out infinite;
        }
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background text-on-background font-body-md min-h-screen pb-32">
<!-- TopAppBar -->
<header class="w-full top-0 sticky z-50 bg-background dark:bg-background shadow-[0_4px_10px_rgba(186,0,48,0.1)] flex justify-between items-center px-margin-mobile py-base">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center overflow-hidden transition-all duration-300 ease-out active:scale-95 hover:scale-105 transition-transform">
<img alt="Profile" data-alt="A stylized geometric avatar featuring vibrant interlocking circles and triangles in shades of crimson red and golden yellow. The design is abstract and playful, set against a clean white background, embodying a modern festival aesthetic with clean vector lines and organic softness." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcoWLXwRMQ9kRgXIwOWBcJZFt-tOg2S_ZDu4ZJvoBQOyL_WRZFOf2QGpLwjzsRbWjD1WnKykesVpnJaYG_QUHiqBTz27C7X7PQXwNkpXE_CWuyBfOD_wdYk8BI4RFWa5z4NVqKB3NhUkCmMBucc_p6dobzE20TkKeobkOu-agCJVGMeLW3V11ah2I-Q6AeGxBWLFkKxEfcCPDKYi2Rk8UY91L1zjwSg2Zf6z7RVkHxOh9Zs7UAs-vQ-Ztmg-9u2xyyH0RUSbqqX3M"/>
</div>
</div>
<h1 class="font-headline-lg text-headline-lg text-primary italic">GeoLoop</h1>
<button class="transition-all duration-300 ease-out active:scale-95 hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-primary" data-icon="settings">settings</span>
</button>
</header>
<main class="max-w-4xl mx-auto px-margin-mobile pt-lg space-y-xl">
<!-- Podium Section -->
<section class="flex items-end justify-center gap-xs sm:gap-md pt-xl">
<!-- Rank 2 -->
<div class="flex flex-col items-center group">
<div class="relative mb-base kinetic-float" style="animation-delay: -1s;">
<div class="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-outline-variant bg-surface-container overflow-hidden p-1 shadow-lg">
<img alt="User 2" data-alt="A vibrant geometric pattern composed of layered cobalt blue and turquoise triangles creating a kaleidoscopic effect. The aesthetic is sharp yet playful, using clean vector shapes to form a unique, high-energy festival avatar that feels kinetic and modern." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_D1Zm5mf_Y-PZrJqDQC9C3bOQaN16IpNP3B-Yb0hWF-6BdXxvJidDUNeZCL11RFon91PUOjalFUhDO4yp-TXI_660GS-BliFr_YZpnGLDMdefUeA5rpw8kTd1PHW6p1UW1Q-aERqtDgtR-bCzSYLzZd5L8wLcPYklUe9vm9qFSOK0k74O2-SNb2hFxTbe58ySJsWbjBcL-1oQT79kmOuFhaqBzJHLbvPp-rNhx-iyzVt6TTw78D4Hx7D8sKEoMhlvqrKYveXzoig"/>
</div>
<div class="absolute -bottom-2 -right-2 bg-surface-variant text-on-surface-variant font-bold rounded-full w-8 h-8 flex items-center justify-center border-2 border-background">2</div>
</div>
<div class="podium-silver w-24 sm:w-28 h-32 rounded-t-lg shadow-[0_10px_30px_rgba(144,111,111,0.2)] flex flex-col items-center justify-start pt-base">
<span class="font-headline-md text-on-primary-container">Neo</span>
<span class="font-label-bold text-on-primary-container opacity-80">14.2k</span>
</div>
</div>
<!-- Rank 1 -->
<div class="flex flex-col items-center group">
<div class="relative mb-base kinetic-float">
<div class="w-20 h-20 sm:w-28 sm:h-28 rounded-full border-4 border-secondary-container bg-surface-container overflow-hidden p-1 shadow-2xl">
<img alt="User 1" data-alt="A celebratory geometric pattern suggesting an explosion of colorful confetti. The design features small squares, circles, and zig-zags in a palette of bright magenta, vivid teal, and sunshine yellow. The composition is dynamic and dense, evoking the high-energy atmosphere of a festive outdoor esports event." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMjj5fby4qa-SILuDck-q019-0ydmsaqosYBNjYni3ecX9hNhOHxoqzRH8QRtnRLehbPc9jRYH9vapJMweOGl0zHdYxkaHwuPw4aeQzAQDROfyHN5J69Ucu2x8OnzfG1_Qx9labvspVjjZifA_ZaXRi9vbTzQ4NS4HgOosc1TM-bMTfQgzHTBMBZa7be_Krut7KNwlwgR65OT3fdP1kDLO3ghzVNGgf30ywXLijJ1x8ZgMN5i7S0mKNzpjbzYSf-kf7PTA5gDY--0"/>
</div>
<div class="absolute -bottom-2 -right-2 bg-secondary-container text-on-secondary-fixed font-bold rounded-full w-10 h-10 flex items-center justify-center border-4 border-background shadow-lg">
<span class="material-symbols-outlined text-[20px]" data-icon="military_tech" style="font-variation-settings: 'FILL' 1;">military_tech</span>
</div>
</div>
<div class="podium-gold w-32 sm:w-40 h-48 rounded-t-lg shadow-[0_15px_40px_rgba(233,196,0,0.3)] flex flex-col items-center justify-start pt-base">
<span class="font-headline-lg text-on-secondary-fixed text-center leading-tight">Vortex</span>
<span class="font-label-bold text-on-secondary-fixed opacity-80">18.5k</span>
</div>
</div>
<!-- Rank 3 -->
<div class="flex flex-col items-center group">
<div class="relative mb-base kinetic-float" style="animation-delay: -2s;">
<div class="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-primary-fixed bg-surface-container overflow-hidden p-1 shadow-lg">
<img alt="User 3" data-alt="An abstract grid of interconnected hexagons in varying shades of coral red and soft pink. The geometric structure is clean and minimalist, but the warm color palette gives it a friendly, tactile feel typical of a festive UI design system. The pattern creates a sense of depth and organization." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQkpiUzSO4wPZF_UB-aPw5U_UZ52aetc6bfjIvxc0VCEZZyECG3S0FsubSnLbikRTmoscJLwzovaIRKqM_JbKDQatU7_SfWKV0xZw12D8DgMkWtCjeR4RFagVc40fx62zYFRw4MRCRlOhj3QvHSlxaGrt5Jn0pZFN8DOtNcEQPncNSxodY4DnlibGOe3_znsUxhW6yYf4McjgF4Qi_tP4Gc-y3lf7hOQlHQMNZy1ZYAZLsHaCpfdBr0UTlViUyZ9biQ7xMJQ65GoM"/>
</div>
<div class="absolute -bottom-2 -right-2 bg-primary-container text-on-primary-container font-bold rounded-full w-8 h-8 flex items-center justify-center border-2 border-background">3</div>
</div>
<div class="podium-bronze w-24 sm:w-28 h-24 rounded-t-lg shadow-[0_10px_30px_rgba(186,0,48,0.2)] flex flex-col items-center justify-start pt-base">
<span class="font-headline-md text-on-primary-container">Pulse</span>
<span class="font-label-bold text-on-primary-container opacity-80">12.8k</span>
</div>
</div>
</section>
<!-- Your Rank Card -->
<section class="bg-primary text-on-primary p-gutter rounded-xl shadow-[0_15px_30px_rgba(186,0,48,0.25)] flex items-center justify-between hover:scale-[1.02] transition-transform duration-300">
<div class="flex items-center gap-md">
<div class="w-14 h-14 rounded-full border-2 border-primary-fixed bg-white/20 flex items-center justify-center font-headline-md">42</div>
<div>
<h3 class="font-headline-md">You're catching up!</h3>
<p class="text-primary-fixed text-sm">Rank 42 • Top 5% this week</p>
</div>
</div>
<button class="bg-secondary-container text-on-secondary-fixed px-lg py-xs rounded-full font-label-bold hover:scale-105 active:scale-95 transition-all shadow-lg">
                View All
            </button>
</section>
<!-- Main List -->
<section class="space-y-sm pb-10">
<div class="flex justify-between items-center mb-base">
<h2 class="font-headline-md text-on-background">Challengers</h2>
<div class="flex gap-xs">
<span class="bg-surface-container-highest text-on-surface-variant px-sm py-xs rounded-full text-xs font-label-bold">Global</span>
<span class="bg-primary-container text-on-primary-container px-sm py-xs rounded-full text-xs font-label-bold">Regional</span>
</div>
</div>
<!-- List Item 4 -->
<div class="bg-white border border-outline-variant p-sm sm:p-base rounded-lg flex items-center gap-base sm:gap-md shadow-[0_4px_12px_rgba(186,0,48,0.05)] hover:shadow-[0_8px_20px_rgba(186,0,48,0.1)] transition-shadow">
<span class="font-headline-md text-on-surface-variant w-8 text-center">4</span>
<div class="w-12 h-12 rounded-lg bg-surface-dim overflow-hidden">
<img alt="User 4" data-alt="A playful pattern of stylized four-pointed stars in deep magenta and soft cream. The stars are arranged in a rhythmic, slightly asymmetrical grid that gives a hand-drawn, tactile feel. The overall look is welcoming and fits perfectly within a festive, celebratory mobile app interface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAX5h0MQfu-P8Xspj_PCb4W5c6aCcj0KYRFHtqaRyH-VLvKNe-zc14DzUoX35M48fbmmsR7HildIGJyIcLR3s7rk5aCd-z-F7YTQTTYrhiaACC7QW387u197F962FT2OpC5Wv2zdKefozofLA6zBIGw77C_6sG0iiJ_0oJeLYSe5lvLh9FSw7-TK1b9rafVyhnNLGHk4oI7vj3cFxdTAZHz30DrzW8RRdpMJRR5nw6hJwvyaRR1qemnZbKNfbtHD3nEzomCYa5Rayw"/>
</div>
<div class="flex-grow">
<h4 class="font-label-bold text-on-background">Cosmic_Ray</h4>
<p class="text-on-surface-variant text-xs font-medium">9.4k points</p>
</div>
<div class="text-tertiary font-bold flex items-center gap-xs">
<span class="material-symbols-outlined text-sm">trending_up</span>
<span>+12</span>
</div>
</div>
<!-- List Item 5 -->
<div class="bg-white border border-outline-variant p-sm sm:p-base rounded-lg flex items-center gap-base sm:gap-md shadow-[0_4px_12px_rgba(186,0,48,0.05)] hover:shadow-[0_8px_20px_rgba(186,0,48,0.1)] transition-shadow">
<span class="font-headline-md text-on-surface-variant w-8 text-center">5</span>
<div class="w-12 h-12 rounded-lg bg-tertiary-container overflow-hidden">
<img alt="User 5" data-alt="A modern geometric pattern of concentric circles in shades of forest green and mint teal. The varying line weights create a subtle vibrating optical effect, making the avatar look dynamic and energetic. The aesthetic is clean, sophisticated, and aligns with an organic, festival-inspired visual language." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnr5U9TlpaLhH0u4emJzFxjzFSD1TSlzRGrh8k4K4b0p-lF2ixwVUvYPWJlAwnsf1tfMZifGXfiONapZDs5RWbSuxOX6wYcgDvG2_gpjIwxKt-3t8hgroHC9hy9rSVhRU8lpQPLBVCfIcOp4e3nz4sJNyKKOGr_ehvj267VydztUT_TGERdvp1Fr8GEEC3K6y-QP7T8nxokfdxkxC05fehnNVwRX9f5q2cGrUMKCt1Pp9hy0RJyNE_KvzCHfqSQnpovOIpeTw7cDI"/>
</div>
<div class="flex-grow">
<h4 class="font-label-bold text-on-background">GeoKnight</h4>
<p class="text-on-surface-variant text-xs font-medium">8.9k points</p>
</div>
<div class="text-error font-bold flex items-center gap-xs">
<span class="material-symbols-outlined text-sm">trending_down</span>
<span>-2</span>
</div>
</div>
<!-- List Item 6 -->
<div class="bg-white border border-outline-variant p-sm sm:p-base rounded-lg flex items-center gap-base sm:gap-md shadow-[0_4px_12px_rgba(186,0,48,0.05)] hover:shadow-[0_8px_20px_rgba(186,0,48,0.1)] transition-shadow">
<span class="font-headline-md text-on-surface-variant w-8 text-center">6</span>
<div class="w-12 h-12 rounded-lg bg-surface-container-highest overflow-hidden">
<img alt="User 6" data-alt="An abstract series of undulating waves in sunset colors—burnt orange, warm yellow, and deep red. The lines are smooth and flowing, creating a sense of movement and rhythm. The style is graphic and bold, consistent with a high-energy esports carnival theme that values visual excitement and friendliness." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlSnfRESTLB0SY3vJfHxoqEQ6zAO9kUt1x16slggOwF4_rJ0PXk-aTYzzsBlr8UjVir30fl_9JYyNKTeW7O0PDC50qHxg4IPvs1EZhxzhDsJwncNHe4eIr8_jMLZre8nGfPn744NvDAnWTPDkHy7RbebShGsUrVf3XeyQ8OAZsxo2Yoim5QqNZBhaDurX0jVPzqo18upthcuTTmgl1s5as7LxyLdyujMdyJC67GBg4ypQxEmIDGTA9jlDuZLiRhwKjLMSIoGNejB4"/>
</div>
<div class="flex-grow">
<h4 class="font-label-bold text-on-background">LoopMaster</h4>
<p class="text-on-surface-variant text-xs font-medium">8.1k points</p>
</div>
<div class="text-on-surface-variant opacity-40 font-bold flex items-center gap-xs">
<span class="material-symbols-outlined text-sm">remove</span>
<span>0</span>
</div>
</div>
<!-- Asymmetric Bento-style achievement -->
<div class="grid grid-cols-2 gap-md mt-xl">
<div class="bg-surface-container-low p-base rounded-xl border border-outline-variant flex flex-col justify-between">
<div class="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center mb-sm shadow-md">
<span class="material-symbols-outlined text-on-secondary-container" data-icon="bolt">bolt</span>
</div>
<div>
<h5 class="font-label-bold text-on-background">Top Scorer</h5>
<p class="text-xs text-on-surface-variant">3 days in a row</p>
</div>
</div>
<div class="bg-surface-container-highest p-base rounded-xl border border-outline-variant flex flex-col justify-between">
<div class="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center mb-sm shadow-md">
<span class="material-symbols-outlined text-on-primary-container" data-icon="local_fire_department">local_fire_department</span>
</div>
<div>
<h5 class="font-label-bold text-on-background">Hot Streak</h5>
<p class="text-xs text-on-surface-variant">25 Scan Combo</p>
</div>
</div>
</div>
</section>
</main>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-margin-mobile pb-md pt-sm bg-surface-container shadow-[0_-8px_20px_rgba(186,0,48,0.15)] rounded-t-xl z-50">
<div class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90 hover:bg-surface-container-highest transition-colors cursor-pointer">
<span class="material-symbols-outlined" data-icon="military_tech">military_tech</span>
<span class="font-label-bold text-label-bold">Missions</span>
</div>
<div class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90 hover:bg-surface-container-highest transition-colors cursor-pointer">
<span class="material-symbols-outlined" data-icon="radar">radar</span>
<span class="font-label-bold text-label-bold">Scan</span>
</div>
<div class="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-lg py-xs transition-all duration-300 shadow-md">
<span class="material-symbols-outlined" data-icon="leaderboard" style="font-variation-settings: 'FILL' 1;">leaderboard</span>
<span class="font-label-bold text-label-bold">Rank</span>
</div>
<div class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90 hover:bg-surface-container-highest transition-colors cursor-pointer">
<span class="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
<span class="font-label-bold text-label-bold">Cargo</span>
</div>
</nav>
</body></html>`,
    dark: `<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>GeoLoop - Hall of Fame</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&amp;family=Be+Vietnam+Pro:wght@400;500&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
  tailwind.config = {
    darkMode: "class",
    theme: {
      extend: {
        "colors": {
                "error": "#ffb4ab",
                "secondary-fixed": "#ffdadb",
                "on-tertiary-container": "#006c5c",
                "tertiary-fixed-dim": "#00dfc1",
                "on-surface": "#eae2cf",
                "on-background": "#eae2cf",
                "surface-container": "#231f14",
                "on-secondary": "#67001b",
                "on-primary": "#3a3000",
                "outline-variant": "#4d4732",
                "surface-container-highest": "#393528",
                "surface-bright": "#3d392c",
                "outline": "#999077",
                "primary-container": "#ffd700",
                "error-container": "#93000a",
                "tertiary": "#d7fff3",
                "tertiary-container": "#00f5d4",
                "surface-dim": "#161308",
                "surface-container-lowest": "#110e05",
                "surface": "#161308",
                "surface-variant": "#393528",
                "on-tertiary-fixed-variant": "#005144",
                "on-tertiary": "#00382f",
                "on-secondary-fixed": "#40000e",
                "secondary-fixed-dim": "#ffb2b7",
                "secondary-container": "#ff506b",
                "on-error": "#690005",
                "on-surface-variant": "#d0c6ab",
                "background": "#161308",
                "tertiary-fixed": "#26fedc",
                "on-primary-fixed-variant": "#544600",
                "on-secondary-container": "#5b0017",
                "on-primary-fixed": "#221b00",
                "on-error-container": "#ffdad6",
                "surface-container-low": "#1f1b10",
                "secondary": "#ffb2b7",
                "on-primary-container": "#705e00",
                "primary-fixed": "#ffe16d",
                "on-tertiary-fixed": "#00201a",
                "primary": "#fff6df",
                "inverse-on-surface": "#343024",
                "surface-container-high": "#2e2a1e",
                "inverse-surface": "#eae2cf",
                "surface-tint": "#e9c400",
                "on-secondary-fixed-variant": "#92002a",
                "inverse-primary": "#705d00",
                "primary-fixed-dim": "#e9c400"
        },
        "borderRadius": {
                "DEFAULT": "1rem",
                "lg": "2rem",
                "xl": "3rem",
                "full": "9999px"
        },
        "spacing": {
                "container-max-width": "1280px",
                "margin-mobile": "16px",
                "unit": "4px",
                "margin-desktop": "48px",
                "gutter": "24px",
                "base": "8px",
                "xs": "4px",
                "sm": "12px",
                "md": "20px",
                "lg": "32px",
                "xl": "48px"
        },
        "fontFamily": {
                "headline-lg": [
                        "Plus Jakarta Sans"
                ],
                "display-lg": [
                        "Plus Jakarta Sans"
                ],
                "label-lg": [
                        "Plus Jakarta Sans"
                ],
                "headline-md": [
                        "Plus Jakarta Sans"
                ],
                "body-lg": [
                        "Plus Jakarta Sans"
                ],
                "label-sm": [
                        "Plus Jakarta Sans"
                ],
                "body-md": [
                        "Plus Jakarta Sans"
                ],
                "label-bold": ["Plus Jakarta Sans"],
                "headline-lg-mobile": ["Plus Jakarta Sans"]
        },
        "fontSize": {
                "headline-lg": [
                        "32px",
                        {
                                "lineHeight": "40px",
                                "fontWeight": "700"
                        }
                ],
                "display-lg": [
                        "48px",
                        {
                                "lineHeight": "56px",
                                "letterSpacing": "-0.02em",
                                "fontWeight": "800"
                        }
                ],
                "label-lg": [
                        "14px",
                        {
                                "lineHeight": "20px",
                                "letterSpacing": "0.05em",
                                "fontWeight": "600"
                        }
                ],
                "headline-md": [
                        "24px",
                        {
                                "lineHeight": "32px",
                                "fontWeight": "700"
                        }
                ],
                "body-lg": [
                        "18px",
                        {
                                "lineHeight": "28px",
                                "fontWeight": "400"
                        }
                ],
                "label-sm": [
                        "12px",
                        {
                                "lineHeight": "16px",
                                "fontWeight": "600"
                        }
                ],
                "body-md": [
                        "16px",
                        {
                                "lineHeight": "24px",
                                "fontWeight": "400"
                        }
                ],
                "label-bold": ["14px", {"lineHeight": "20px", "fontWeight": "700"}],
                "headline-lg-mobile": ["32px", {"lineHeight": "38px", "fontWeight": "800"}]
        }
},
    },
  }
</script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .podium-gold {
            background: linear-gradient(135deg, #ffe16d 0%, #fcd400 50%, #e9c400 100%);
        }
        .podium-silver {
            background: linear-gradient(135deg, #fffbff 0%, #e5bdbd 50%, #906f6f 100%);
        }
        .podium-bronze {
            background: linear-gradient(135deg, #ffdad9 0%, #ba0030 50%, #40000a 100%);
        }
        .kinetic-float {
            animation: float 4s ease-in-out infinite;
        }
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
</head>
<body class="bg-background text-on-background font-body-md min-h-screen pb-32">
<!-- TopAppBar -->
<header class="w-full top-0 sticky z-50 bg-background dark:bg-background shadow-[0_4px_10px_rgba(0,0,0,0.3)] flex justify-between items-center px-margin-mobile py-base">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center overflow-hidden transition-all duration-300 ease-out active:scale-95 hover:scale-105 transition-transform">
<img alt="Profile" data-alt="A stylized geometric avatar featuring vibrant interlocking circles and triangles in shades of crimson red and golden yellow. The design is abstract and playful, set against a clean white background, embodying a modern festival aesthetic with clean vector lines and organic softness." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcoWLXwRMQ9kRgXIwOWBcJZFt-tOg2S_ZDu4ZJvoBQOyL_WRZFOf2QGpLwjzsRbWjD1WnKykesVpnJaYG_QUHiqBTz27C7X7PQXwNkpXE_CWuyBfOD_wdYk8BI4RFWa5z4NVqKB3NhUkCmMBucc_p6dobzE20TkKeobkOu-agCJVGMeLW3V11ah2I-Q6AeGxBWLFkKxEfcCPDKYi2Rk8UY91L1zjwSg2Zf6z7RVkHxOh9Zs7UAs-vQ-Ztmg-9u2xyyH0RUSbqqX3M"/>
</div>
</div>
<h1 class="font-headline-lg text-headline-lg text-primary italic">GeoLoop</h1>
<button class="transition-all duration-300 ease-out active:scale-95 hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-primary" data-icon="settings">settings</span>
</button>
</header>
<main class="max-w-4xl mx-auto px-margin-mobile pt-lg space-y-xl">
<!-- Podium Section -->
<section class="flex items-end justify-center gap-xs sm:gap-md pt-xl">
<!-- Rank 2 -->
<div class="flex flex-col items-center group">
<div class="relative mb-base kinetic-float" style="animation-delay: -1s;">
<div class="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-outline-variant bg-surface-container overflow-hidden p-1 shadow-lg">
<img alt="User 2" data-alt="A vibrant geometric pattern composed of layered cobalt blue and turquoise triangles creating a kaleidoscopic effect. The aesthetic is sharp yet playful, using clean vector shapes to form a unique, high-energy festival avatar that feels kinetic and modern." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_D1Zm5mf_Y-PZrJqDQC9C3bOQaN16IpNP3B-Yb0hWF-6BdXxvJidDUNeZCL11RFon91PUOjalFUhDO4yp-TXI_660GS-BliFr_YZpnGLDMdefUeA5rpw8kTd1PHW6p1UW1Q-aERqtDgtR-bCzSYLzZd5L8wLcPYklUe9vm9qFSOK0k74O2-SNb2hFxTbe58ySJsWbjBcL-1oQT79kmOuFhaqBzJHLbvPp-rNhx-iyzVt6TTw78D4Hx7D8sKEoMhlvqrKYveXzoig"/>
</div>
<div class="absolute -bottom-2 -right-2 bg-surface-variant text-on-surface-variant font-bold rounded-full w-8 h-8 flex items-center justify-center border-2 border-background">2</div>
</div>
<div class="podium-silver w-24 sm:w-28 h-32 rounded-t-lg shadow-[0_10px_30px_rgba(0,0,0,0.3)] flex flex-col items-center justify-start pt-base">
<span class="font-headline-md text-on-primary-container">Neo</span>
<span class="font-label-bold text-on-primary-container opacity-80">14.2k</span>
</div>
</div>
<!-- Rank 1 -->
<div class="flex flex-col items-center group">
<div class="relative mb-base kinetic-float">
<div class="w-20 h-20 sm:w-28 sm:h-28 rounded-full border-4 border-secondary-container bg-surface-container overflow-hidden p-1 shadow-2xl">
<img alt="User 1" data-alt="A celebratory geometric pattern suggesting an explosion of colorful confetti. The design features small squares, circles, and zig-zags in a palette of bright magenta, vivid teal, and sunshine yellow. The composition is dynamic and dense, evoking the high-energy atmosphere of a festive outdoor esports event." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMjj5fby4qa-SILuDck-q019-0ydmsaqosYBNjYni3ecX9hNhOHxoqzRH8QRtnRLehbPc9jRYH9vapJMweOGl0zHdYxkaHwuPw4aeQzAQDROfyHN5J69Ucu2x8OnzfG1_Qx9labvspVjjZifA_ZaXRi9vbTzQ4NS4HgOosc1TM-bMTfQgzHTBMBZa7be_Krut7KNwlwgR65OT3fdP1kDLO3ghzVNGgf30ywXLijJ1x8ZgMN5i7S0mKNzpjbzYSf-kf7PTA5gDY--0"/>
</div>
<div class="absolute -bottom-2 -right-2 bg-secondary-container text-on-secondary-fixed font-bold rounded-full w-10 h-10 flex items-center justify-center border-4 border-background shadow-lg">
<span class="material-symbols-outlined text-[20px]" data-icon="military_tech" style="font-variation-settings: 'FILL' 1;">military_tech</span>
</div>
</div>
<div class="podium-gold w-32 sm:w-40 h-48 rounded-t-lg shadow-[0_15px_40px_rgba(0,0,0,0.3)] flex flex-col items-center justify-start pt-base">
<span class="font-headline-lg text-on-secondary-fixed text-center leading-tight">Vortex</span>
<span class="font-label-bold text-on-secondary-fixed opacity-80">18.5k</span>
</div>
</div>
<!-- Rank 3 -->
<div class="flex flex-col items-center group">
<div class="relative mb-base kinetic-float" style="animation-delay: -2s;">
<div class="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-primary-fixed bg-surface-container overflow-hidden p-1 shadow-lg">
<img alt="User 3" data-alt="An abstract grid of interconnected hexagons in varying shades of coral red and soft pink. The geometric structure is clean and minimalist, but the warm color palette gives it a friendly, tactile feel typical of a festive UI design system. The pattern creates a sense of depth and organization." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQkpiUzSO4wPZF_UB-aPw5U_UZ52aetc6bfjIvxc0VCEZZyECG3S0FsubSnLbikRTmoscJLwzovaIRKqM_JbKDQatU7_SfWKV0xZw12D8DgMkWtCjeR4RFagVc40fx62zYFRw4MRCRlOhj3QvHSlxaGrt5Jn0pZFN8DOtNcEQPncNSxodY4DnlibGOe3_znsUxhW6yYf4McjgF4Qi_tP4Gc-y3lf7hOQlHQMNZy1ZYAZLsHaCpfdBr0UTlViUyZ9biQ7xMJQ65GoM"/>
</div>
<div class="absolute -bottom-2 -right-2 bg-primary-container text-on-primary-container font-bold rounded-full w-8 h-8 flex items-center justify-center border-2 border-background">3</div>
</div>
<div class="podium-bronze w-24 sm:w-28 h-24 rounded-t-lg shadow-[0_10px_30px_rgba(0,0,0,0.3)] flex flex-col items-center justify-start pt-base">
<span class="font-headline-md text-on-primary-container">Pulse</span>
<span class="font-label-bold text-on-primary-container opacity-80">12.8k</span>
</div>
</div>
</section>
<!-- Your Rank Card -->
<section class="bg-primary text-on-primary p-gutter rounded-xl shadow-[0_15px_30px_rgba(0,0,0,0.3)] flex items-center justify-between hover:scale-[1.02] transition-transform duration-300">
<div class="flex items-center gap-md">
<div class="w-14 h-14 rounded-full border-2 border-primary-fixed bg-white/20 flex items-center justify-center font-headline-md">42</div>
<div>
<h3 class="font-headline-md">You're catching up!</h3>
<p class="text-primary-fixed text-sm">Rank 42 • Top 5% this week</p>
</div>
</div>
<button class="bg-secondary-container text-on-secondary-fixed px-lg py-xs rounded-full font-label-bold hover:scale-105 active:scale-95 transition-all shadow-lg">
                View All
            </button>
</section>
<!-- Main List -->
<section class="space-y-sm pb-10">
<div class="flex justify-between items-center mb-base">
<h2 class="font-headline-md text-on-background">Challengers</h2>
<div class="flex gap-xs">
<span class="bg-surface-container-highest text-on-surface-variant px-sm py-xs rounded-full text-xs font-label-bold">Global</span>
<span class="bg-primary-container text-on-primary-container px-sm py-xs rounded-full text-xs font-label-bold">Regional</span>
</div>
</div>
<!-- List Item 4 -->
<div class="bg-surface-container-lowest border border-outline-variant p-sm sm:p-base rounded-lg flex items-center gap-base sm:gap-md shadow-[0_4px_12px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.3)] transition-shadow">
<span class="font-headline-md text-on-surface-variant w-8 text-center">4</span>
<div class="w-12 h-12 rounded-lg bg-surface-dim overflow-hidden">
<img alt="User 4" data-alt="A playful pattern of stylized four-pointed stars in deep magenta and soft cream. The stars are arranged in a rhythmic, slightly asymmetrical grid that gives a hand-drawn, tactile feel. The overall look is welcoming and fits perfectly within a festive, celebratory mobile app interface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAX5h0MQfu-P8Xspj_PCb4W5c6aCcj0KYRFHtqaRyH-VLvKNe-zc14DzUoX35M48fbmmsR7HildIGJyIcLR3s7rk5aCd-z-F7YTQTTYrhiaACC7QW387u197F962FT2OpC5Wv2zdKefozofLA6zBIGw77C_6sG0iiJ_0oJeLYSe5lvLh9FSw7-TK1b9rafVyhnNLGHk4oI7vj3cFxdTAZHz30DrzW8RRdpMJRR5nw6hJwvyaRR1qemnZbKNfbtHD3nEzomCYa5Rayw"/>
</div>
<div class="flex-grow">
<h4 class="font-label-bold text-on-background">Cosmic_Ray</h4>
<p class="text-on-surface-variant text-xs font-medium">9.4k points</p>
</div>
<div class="text-tertiary font-bold flex items-center gap-xs">
<span class="material-symbols-outlined text-sm">trending_up</span>
<span>+12</span>
</div>
</div>
<!-- List Item 5 -->
<div class="bg-surface-container-lowest border border-outline-variant p-sm sm:p-base rounded-lg flex items-center gap-base sm:gap-md shadow-[0_4px_12px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.3)] transition-shadow">
<span class="font-headline-md text-on-surface-variant w-8 text-center">5</span>
<div class="w-12 h-12 rounded-lg bg-tertiary-container overflow-hidden">
<img alt="User 5" data-alt="A modern geometric pattern of concentric circles in shades of forest green and mint teal. The varying line weights create a subtle vibrating optical effect, making the avatar look dynamic and energetic. The aesthetic is clean, sophisticated, and aligns with an organic, festival-inspired visual language." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnr5U9TlpaLhH0u4emJzFxjzFSD1TSlzRGrh8k4K4b0p-lF2ixwVUvYPWJlAwnsf1tfMZifGXfiONapZDs5RWbSuxOX6wYcgDvG2_gpjIwxKt-3t8hgroHC9hy9rSVhRU8lpQPLBVCfIcOp4e3nz4sJNyKKOGr_ehvj267VydztUT_TGERdvp1Fr8GEEC3K6y-QP7T8nxokfdxkxC05fehnNVwRX9f5q2cGrUMKCt1Pp9hy0RJyNE_KvzCHfqSQnpovOIpeTw7cDI"/>
</div>
<div class="flex-grow">
<h4 class="font-label-bold text-on-background">GeoKnight</h4>
<p class="text-on-surface-variant text-xs font-medium">8.9k points</p>
</div>
<div class="text-error font-bold flex items-center gap-xs">
<span class="material-symbols-outlined text-sm">trending_down</span>
<span>-2</span>
</div>
</div>
<!-- List Item 6 -->
<div class="bg-surface-container-lowest border border-outline-variant p-sm sm:p-base rounded-lg flex items-center gap-base sm:gap-md shadow-[0_4px_12px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.3)] transition-shadow">
<span class="font-headline-md text-on-surface-variant w-8 text-center">6</span>
<div class="w-12 h-12 rounded-lg bg-surface-container-highest overflow-hidden">
<img alt="User 6" data-alt="An abstract series of undulating waves in sunset colors—burnt orange, warm yellow, and deep red. The lines are smooth and flowing, creating a sense of movement and rhythm. The style is graphic and bold, consistent with a high-energy esports carnival theme that values visual excitement and friendliness." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlSnfRESTLB0SY3vJfHxoqEQ6zAO9kUt1x16slggOwF4_rJ0PXk-aTYzzsBlr8UjVir30fl_9JYyNKTeW7O0PDC50qHxg4IPvs1EZhxzhDsJwncNHe4eIr8_jMLZre8nGfPn744NvDAnWTPDkHy7RbebShGsUrVf3XeyQ8OAZsxo2Yoim5QqNZBhaDurX0jVPzqo18upthcuTTmgl1s5as7LxyLdyujMdyJC67GBg4ypQxEmIDGTA9jlDuZLiRhwKjLMSIoGNejB4"/>
</div>
<div class="flex-grow">
<h4 class="font-label-bold text-on-background">LoopMaster</h4>
<p class="text-on-surface-variant text-xs font-medium">8.1k points</p>
</div>
<div class="text-on-surface-variant opacity-40 font-bold flex items-center gap-xs">
<span class="material-symbols-outlined text-sm">remove</span>
<span>0</span>
</div>
</div>
<!-- Asymmetric Bento-style achievement -->
<div class="grid grid-cols-2 gap-md mt-xl">
<div class="bg-surface-container-low p-base rounded-xl border border-outline-variant flex flex-col justify-between">
<div class="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center mb-sm shadow-md">
<span class="material-symbols-outlined text-on-secondary-container" data-icon="bolt">bolt</span>
</div>
<div>
<h5 class="font-label-bold text-on-background">Top Scorer</h5>
<p class="text-xs text-on-surface-variant">3 days in a row</p>
</div>
</div>
<div class="bg-surface-container-highest p-base rounded-xl border border-outline-variant flex flex-col justify-between">
<div class="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center mb-sm shadow-md">
<span class="material-symbols-outlined text-on-primary-container" data-icon="local_fire_department">local_fire_department</span>
</div>
<div>
<h5 class="font-label-bold text-on-background">Hot Streak</h5>
<p class="text-xs text-on-surface-variant">25 Scan Combo</p>
</div>
</div>
</div>
</section>
</main>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-margin-mobile pb-md pt-sm bg-surface-container shadow-[0_-8px_20px_rgba(0,0,0,0.3)] rounded-t-xl z-50">
<div class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90 hover:bg-surface-container-highest transition-colors cursor-pointer">
<span class="material-symbols-outlined" data-icon="military_tech">military_tech</span>
<span class="font-label-bold text-label-bold">Missions</span>
</div>
<div class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90 hover:bg-surface-container-highest transition-colors cursor-pointer">
<span class="material-symbols-outlined" data-icon="radar">radar</span>
<span class="font-label-bold text-label-bold">Scan</span>
</div>
<div class="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-lg py-xs transition-all duration-300 shadow-md">
<span class="material-symbols-outlined" data-icon="leaderboard" style="font-variation-settings: 'FILL' 1;">leaderboard</span>
<span class="font-label-bold text-label-bold">Rank</span>
</div>
<div class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 transition-all duration-300 hover:-translate-y-1 active:scale-90 hover:bg-surface-container-highest transition-colors cursor-pointer">
<span class="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
<span class="font-label-bold text-label-bold">Cargo</span>
</div>
</nav>
</body></html>`,
  },
  GeoLoopSplash: {
    light: `<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>GeoLoop - Splash Screen</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700;800&amp;family=Be+Vietnam+Pro:wght@400;500&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "background": "#fff8f7",
                    "surface-container-highest": "#fbdbdb",
                    "surface-tint": "#bf0031",
                    "inverse-primary": "#ffb3b4",
                    "primary": "#ba0030",
                    "error-container": "#ffdad6",
                    "primary-container": "#e12444",
                    "tertiary-fixed-dim": "#44ddc1",
                    "on-secondary": "#ffffff",
                    "tertiary-container": "#008471",
                    "on-secondary-fixed": "#221b00",
                    "secondary-fixed-dim": "#e9c400",
                    "on-error-container": "#93000a",
                    "error": "#ba1a1a",
                    "surface-dim": "#f2d3d2",
                    "surface-container-low": "#fff0f0",
                    "surface-bright": "#fff8f7",
                    "on-primary-fixed": "#40000a",
                    "on-tertiary": "#ffffff",
                    "on-surface-variant": "#5c3f40",
                    "on-secondary-container": "#6e5c00",
                    "primary-fixed": "#ffdad9",
                    "secondary": "#705d00",
                    "inverse-surface": "#3f2c2c",
                    "on-background": "#281717",
                    "on-error": "#ffffff",
                    "surface-container": "#ffe9e8",
                    "on-tertiary-fixed": "#00201a",
                    "on-primary-container": "#fffbff",
                    "on-primary": "#ffffff",
                    "on-surface": "#281717",
                    "outline": "#906f6f",
                    "tertiary": "#006859",
                    "secondary-container": "#fcd400",
                    "on-secondary-fixed-variant": "#544600",
                    "on-primary-fixed-variant": "#920024",
                    "on-tertiary-fixed-variant": "#005145",
                    "primary-fixed-dim": "#ffb3b4",
                    "surface": "#fff8f7",
                    "on-tertiary-container": "#f4fffa",
                    "surface-container-lowest": "#ffffff",
                    "surface-variant": "#fbdbdb",
                    "outline-variant": "#e5bdbd",
                    "secondary-fixed": "#ffe16d",
                    "inverse-on-surface": "#ffedec",
                    "tertiary-fixed": "#68fadd",
                    "surface-container-high": "#ffe1e1"
            },
            "borderRadius": {
                    "DEFAULT": "1rem",
                    "lg": "2rem",
                    "xl": "3rem",
                    "full": "9999px"
            },
            "spacing": {
                    "base": "8px",
                    "xs": "4px",
                    "gutter": "16px",
                    "sm": "12px",
                    "lg": "32px",
                    "margin-desktop": "64px",
                    "md": "20px",
                    "margin-mobile": "20px",
                    "xl": "48px"
            },
            "fontFamily": {
                    "headline-lg": ["Plus Jakarta Sans"],
                    "label-bold": ["Plus Jakarta Sans"],
                    "body-md": ["Be Vietnam Pro"],
                    "body-lg": ["Be Vietnam Pro"],
                    "headline-md": ["Plus Jakarta Sans"],
                    "headline-lg-mobile": ["Plus Jakarta Sans"]
            },
            "fontSize": {
                    "headline-lg": ["40px", {"lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "800"}],
                    "label-bold": ["14px", {"lineHeight": "20px", "fontWeight": "700"}],
                    "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                    "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                    "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "700"}],
                    "headline-lg-mobile": ["32px", {"lineHeight": "38px", "fontWeight": "800"}]
            }
          },
        },
      }
    </script>
<style>
        .carnival-pattern {
            background-color: #fff8f7;
            background-image: radial-gradient(#fcd400 1.5px, transparent 1.5px), radial-gradient(#ba0030 1.5px, #fff8f7 1.5px);
            background-size: 40px 40px;
            background-position: 0 0, 20px 20px;
            opacity: 0.4;
        }

        .bouncy-loader {
            display: flex;
            gap: 12px;
        }

        .dot {
            width: 16px;
            height: 16px;
            border-radius: 50%;
            animation: bounce 0.6s infinite alternate;
        }

        .dot:nth-child(1) { background-color: #ba0030; animation-delay: 0s; }
        .dot:nth-child(2) { background-color: #fcd400; animation-delay: 0.2s; }
        .dot:nth-child(3) { background-color: #008471; animation-delay: 0.4s; }

        @keyframes bounce {
            from { transform: translateY(0); }
            to { transform: translateY(-20px); }
        }

        .logo-float {
            animation: floating 3s ease-in-out infinite;
        }

        @keyframes floating {
            0% { transform: translateY(0px) rotate(-1deg); }
            50% { transform: translateY(-15px) rotate(1deg); }
            100% { transform: translateY(0px) rotate(-1deg); }
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background text-on-background min-h-screen flex flex-col items-center justify-center overflow-hidden">
<!-- Festive Background Layer -->
<div class="fixed inset-0 carnival-pattern pointer-events-none"></div>
<!-- Decorative Elements -->
<div class="fixed top-[-50px] left-[-50px] w-64 h-64 bg-secondary-container opacity-20 rounded-full blur-3xl"></div>
<div class="fixed bottom-[-100px] right-[-100px] w-96 h-96 bg-primary opacity-10 rounded-full blur-3xl"></div>
<!-- Main Content Container -->
<main class="relative z-10 flex flex-col items-center text-center px-margin-mobile">
<!-- Logo Section -->
<div class="logo-float mb-xl flex flex-col items-center">
<div class="w-32 h-32 mb-lg bg-primary rounded-xl flex items-center justify-center shadow-[0_8px_30px_rgba(186,0,48,0.3)]">
<span class="material-symbols-outlined text-[80px] text-white" style="font-variation-settings: 'FILL' 1;">
                    radar
                </span>
</div>
<h1 class="font-headline-lg text-headline-lg text-primary tracking-tighter italic">
                GeoLoop
            </h1>
<p class="font-body-lg text-body-lg text-on-surface-variant mt-sm max-w-xs">
                Your journey into the <span class="text-secondary font-bold">unknown</span> begins now.
            </p>
</div>
<!-- Progress/Loading Section -->
<div class="mt-xl flex flex-col items-center">
<div class="bouncy-loader mb-lg">
<div class="dot"></div>
<div class="dot"></div>
<div class="dot"></div>
</div>
<div class="space-y-xs">
<span class="font-label-bold text-label-bold text-outline uppercase tracking-widest block">
                    Syncing Satellites
                </span>
<div class="w-48 h-3 bg-surface-container rounded-full overflow-hidden">
<div class="h-full bg-gradient-to-r from-primary to-secondary-container w-2/3 rounded-full relative overflow-hidden">
<div class="absolute inset-0 bg-white/20 animate-pulse"></div>
</div>
</div>
</div>
</div>
<!-- Festive Abstract Graphics (Bento-style decoration) -->
<div class="mt-xl grid grid-cols-3 gap-base opacity-40">
<div class="w-12 h-12 bg-tertiary-fixed-dim rounded-lg transform rotate-12"></div>
<div class="w-12 h-12 bg-secondary-fixed rounded-full transform -rotate-6"></div>
<div class="w-12 h-12 bg-primary-fixed-dim rounded-xl transform rotate-45"></div>
</div>
</main>
<!-- Branding Footer -->
<footer class="fixed bottom-lg left-0 w-full text-center z-10">
<p class="font-label-bold text-label-bold text-on-surface-variant opacity-60">
            © 2024 GEOLOOP EXPEDITIONS
        </p>
</footer>
<!-- Abstract Shape Accents -->
<div class="fixed top-20 right-10 opacity-30 select-none pointer-events-none">
<svg class="fill-secondary animate-[spin_10s_linear_infinite]" height="120" viewbox="0 0 100 100" width="120">
<path d="M50 0 L61.8 38.2 L100 50 L61.8 61.8 L50 100 L38.2 61.8 L0 50 L38.2 38.2 Z"></path>
</svg>
</div>
<div class="fixed bottom-40 left-10 opacity-30 select-none pointer-events-none">
<svg class="fill-primary animate-[spin_15s_linear_infinite_reverse]" height="80" viewbox="0 0 100 100" width="80">
<rect height="50" rx="10" transform="rotate(15 50 50)" width="50" x="25" y="25"></rect>
</svg>
</div>
</body></html>`,
    dark: `<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>GeoLoop - Splash Screen</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700;800&amp;family=Be+Vietnam+Pro:wght@400;500&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
  tailwind.config = {
    darkMode: "class",
    theme: {
      extend: {
        "colors": {
                "surface-dim": "#161308",
                "primary-fixed-dim": "#e9c400",
                "on-tertiary-container": "#006c5c",
                "on-secondary": "#67001b",
                "on-background": "#eae2cf",
                "error": "#ffb4ab",
                "on-surface": "#eae2cf",
                "surface-container-low": "#1f1b10",
                "surface-container-highest": "#393528",
                "on-tertiary-fixed-variant": "#005144",
                "on-primary-fixed": "#221b00",
                "secondary-fixed-dim": "#ffb2b7",
                "on-surface-variant": "#d0c6ab",
                "outline-variant": "#4d4732",
                "outline": "#999077",
                "surface-variant": "#393528",
                "on-secondary-container": "#5b0017",
                "on-primary": "#3a3000",
                "secondary-container": "#ff506b",
                "surface-tint": "#e9c400",
                "tertiary": "#d7fff3",
                "surface-bright": "#3d392c",
                "primary": "#fff6df",
                "on-tertiary": "#00382f",
                "tertiary-fixed": "#26fedc",
                "tertiary-container": "#00f5d4",
                "on-tertiary-fixed": "#00201a",
                "error-container": "#93000a",
                "on-secondary-fixed": "#40000e",
                "secondary": "#ffb2b7",
                "secondary-fixed": "#ffdadb",
                "on-primary-fixed-variant": "#544600",
                "background": "#161308",
                "tertiary-fixed-dim": "#00dfc1",
                "surface-container": "#231f14",
                "surface": "#161308",
                "primary-fixed": "#ffe16d",
                "inverse-primary": "#705d00",
                "surface-container-lowest": "#110e05",
                "surface-container-high": "#2e2a1e",
                "primary-container": "#ffd700",
                "inverse-on-surface": "#343024",
                "on-primary-container": "#705e00",
                "inverse-surface": "#eae2cf",
                "on-error-container": "#ffdad6",
                "on-error": "#690005",
                "on-secondary-fixed-variant": "#92002a"
        },
        "borderRadius": {
                "DEFAULT": "1rem",
                "lg": "2rem",
                "xl": "3rem",
                "full": "9999px"
        },
        "spacing": {
                "base": "8px",
                "xs": "4px",
                "gutter": "16px",
                "sm": "12px",
                "lg": "32px",
                "margin-desktop": "64px",
                "md": "20px",
                "margin-mobile": "20px",
                "xl": "48px"
        },
        "fontFamily": {
                "headline-lg": ["Plus Jakarta Sans"],
                "label-bold": ["Plus Jakarta Sans"],
                "body-md": ["Be Vietnam Pro"],
                "body-lg": ["Be Vietnam Pro"],
                "headline-md": ["Plus Jakarta Sans"],
                "headline-lg-mobile": ["Plus Jakarta Sans"]
        },
        "fontSize": {
                "headline-lg": ["40px", {"lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "800"}],
                "label-bold": ["14px", {"lineHeight": "20px", "fontWeight": "700"}],
                "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "700"}],
                "headline-lg-mobile": ["32px", {"lineHeight": "38px", "fontWeight": "800"}]
        }
      },
    },
  }
</script>
<style>
        .carnival-pattern {
            background-color: #161308;
            background-image: radial-gradient(#ffd700 1.5px, transparent 1.5px), radial-gradient(#ff506b 1.5px, #161308 1.5px);
            background-size: 40px 40px;
            background-position: 0 0, 20px 20px;
            opacity: 0.2;
        }

        .bouncy-loader {
            display: flex;
            gap: 12px;
        }

        .dot {
            width: 16px;
            height: 16px;
            border-radius: 50%;
            animation: bounce 0.6s infinite alternate;
        }

        .dot:nth-child(1) { background-color: #ffd700; animation-delay: 0s; }
        .dot:nth-child(2) { background-color: #ff506b; animation-delay: 0.2s; }
        .dot:nth-child(3) { background-color: #00f5d4; animation-delay: 0.4s; }

        @keyframes bounce {
            from { transform: translateY(0); }
            to { transform: translateY(-20px); }
        }

        .logo-float {
            animation: floating 3s ease-in-out infinite;
        }

        @keyframes floating {
            0% { transform: translateY(0px) rotate(-1deg); }
            50% { transform: translateY(-15px) rotate(1deg); }
            100% { transform: translateY(0px) rotate(-1deg); }
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
</head>
<body class="bg-background text-on-background min-h-screen flex flex-col items-center justify-center overflow-hidden">
<!-- Festive Background Layer -->
<div class="fixed inset-0 carnival-pattern pointer-events-none"></div>
<!-- Decorative Elements -->
<div class="fixed top-[-50px] left-[-50px] w-64 h-64 bg-secondary-container opacity-20 rounded-full blur-3xl"></div>
<div class="fixed bottom-[-100px] right-[-100px] w-96 h-96 bg-primary-container opacity-10 rounded-full blur-3xl"></div>
<!-- Main Content Container -->
<main class="relative z-10 flex flex-col items-center text-center px-margin-mobile">
<!-- Logo Section -->
<div class="logo-float mb-xl flex flex-col items-center">
<div class="w-32 h-32 mb-lg bg-primary-container rounded-xl flex items-center justify-center shadow-[0_8px_30px_rgba(255,215,0,0.3)]">
<span class="material-symbols-outlined text-[80px] text-on-primary-container" style="font-variation-settings: 'FILL' 1;">
                    radar
                </span>
</div>
<h1 class="font-headline-lg text-headline-lg text-primary-container tracking-tighter italic">
                GeoLoop
            </h1>
<p class="font-body-lg text-body-lg text-on-surface-variant mt-sm max-w-xs">
                Your journey into the <span class="text-secondary font-bold">unknown</span> begins now.
            </p>
</div>
<!-- Progress/Loading Section -->
<div class="mt-xl flex flex-col items-center">
<div class="bouncy-loader mb-lg">
<div class="dot"></div>
<div class="dot"></div>
<div class="dot"></div>
</div>
<div class="space-y-xs">
<span class="font-label-bold text-label-bold text-outline uppercase tracking-widest block">
                    Syncing Satellites
                </span>
<div class="w-48 h-3 bg-surface-container-highest rounded-full overflow-hidden">
<div class="h-full bg-gradient-to-r from-primary-container to-secondary-container w-2/3 rounded-full relative overflow-hidden">
<div class="absolute inset-0 bg-white/20 animate-pulse"></div>
</div>
</div>
</div>
</div>
<!-- Festive Abstract Graphics (Bento-style decoration) -->
<div class="mt-xl grid grid-cols-3 gap-base opacity-40">
<div class="w-12 h-12 bg-tertiary-container rounded-lg transform rotate-12"></div>
<div class="w-12 h-12 bg-secondary-fixed rounded-full transform -rotate-6"></div>
<div class="w-12 h-12 bg-primary-fixed-dim rounded-xl transform rotate-45"></div>
</div>
</main>
<!-- Branding Footer -->
<footer class="fixed bottom-lg left-0 w-full text-center z-10">
<p class="font-label-bold text-label-bold text-on-surface-variant opacity-60">
            © 2024 GEOLOOP EXPEDITIONS
        </p>
</footer>
<!-- Abstract Shape Accents -->
<div class="fixed top-20 right-10 opacity-30 select-none pointer-events-none">
<svg class="fill-secondary animate-[spin_10s_linear_infinite]" height="120" viewbox="0 0 100 100" width="120">
<path d="M50 0 L61.8 38.2 L100 50 L61.8 61.8 L50 100 L38.2 61.8 L0 50 L38.2 38.2 Z"></path>
</svg>
</div>
<div class="fixed bottom-40 left-10 opacity-30 select-none pointer-events-none">
<svg class="fill-primary-container animate-[spin_15s_linear_infinite_reverse]" height="80" viewbox="0 0 100 100" width="80">
<rect height="50" rx="10" transform="rotate(15 50 50)" width="50" x="25" y="25"></rect>
</svg>
</div>
</body></html>`,
  },
  AccessPortal: {
    light: `<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>GeoLoop - Access Portal</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&amp;family=Be+Vietnam+Pro:wght@400;500&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "background": "#fff8f7",
                    "surface-container-highest": "#fbdbdb",
                    "surface-tint": "#bf0031",
                    "inverse-primary": "#ffb3b4",
                    "primary": "#ba0030",
                    "error-container": "#ffdad6",
                    "primary-container": "#e12444",
                    "tertiary-fixed-dim": "#44ddc1",
                    "on-secondary": "#ffffff",
                    "tertiary-container": "#008471",
                    "on-secondary-fixed": "#221b00",
                    "secondary-fixed-dim": "#e9c400",
                    "on-error-container": "#93000a",
                    "error": "#ba1a1a",
                    "surface-dim": "#f2d3d2",
                    "surface-container-low": "#fff0f0",
                    "surface-bright": "#fff8f7",
                    "on-primary-fixed": "#40000a",
                    "on-tertiary": "#ffffff",
                    "on-surface-variant": "#5c3f40",
                    "on-secondary-container": "#6e5c00",
                    "primary-fixed": "#ffdad9",
                    "secondary": "#705d00",
                    "inverse-surface": "#3f2c2c",
                    "on-background": "#281717",
                    "on-error": "#ffffff",
                    "surface-container": "#ffe9e8",
                    "on-tertiary-fixed": "#00201a",
                    "on-primary-container": "#fffbff",
                    "on-primary": "#ffffff",
                    "on-surface": "#281717",
                    "outline": "#906f6f",
                    "tertiary": "#006859",
                    "secondary-container": "#fcd400",
                    "on-secondary-fixed-variant": "#544600",
                    "on-primary-fixed-variant": "#920024",
                    "on-tertiary-fixed-variant": "#005145",
                    "primary-fixed-dim": "#ffb3b4",
                    "surface": "#fff8f7",
                    "on-tertiary-container": "#f4fffa",
                    "surface-container-lowest": "#ffffff",
                    "surface-variant": "#fbdbdb",
                    "outline-variant": "#e5bdbd",
                    "secondary-fixed": "#ffe16d",
                    "inverse-on-surface": "#ffedec",
                    "tertiary-fixed": "#68fadd",
                    "surface-container-high": "#ffe1e1"
            },
            "borderRadius": {
                    "DEFAULT": "1rem",
                    "lg": "2rem",
                    "xl": "3rem",
                    "full": "9999px"
            },
            "spacing": {
                    "base": "8px",
                    "xs": "4px",
                    "gutter": "16px",
                    "sm": "12px",
                    "lg": "32px",
                    "margin-desktop": "64px",
                    "md": "20px",
                    "margin-mobile": "20px",
                    "xl": "48px"
            },
            "fontFamily": {
                    "headline-lg": ["Plus Jakarta Sans"],
                    "label-bold": ["Plus Jakarta Sans"],
                    "body-md": ["Be Vietnam Pro"],
                    "body-lg": ["Be Vietnam Pro"],
                    "headline-md": ["Plus Jakarta Sans"],
                    "headline-lg-mobile": ["Plus Jakarta Sans"]
            },
            "fontSize": {
                    "headline-lg": ["40px", {"lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "800"}],
                    "label-bold": ["14px", {"lineHeight": "20px", "fontWeight": "700"}],
                    "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                    "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                    "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "700"}],
                    "headline-lg-mobile": ["32px", {"lineHeight": "38px", "fontWeight": "800"}]
            }
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .bouncy-hover:hover {
            transform: scale(1.02);
            transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .bouncy-active:active {
            transform: scale(0.95);
        }
        .bg-confetti-pattern {
            background-color: #fff8f7;
            background-image: radial-gradient(#fbdbdb 1.5px, transparent 1.5px);
            background-size: 24px 24px;
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background text-on-background font-body-md min-h-screen flex flex-col items-center justify-center overflow-hidden relative selection:bg-primary-container selection:text-white">
<!-- Floating Background Elements -->
<div class="absolute inset-0 overflow-hidden pointer-events-none z-0">
<div class="absolute top-[10%] left-[5%] w-32 h-32 bg-secondary-container opacity-20 rounded-xl rotate-12 blur-sm animate-pulse"></div>
<div class="absolute bottom-[15%] right-[10%] w-48 h-48 bg-tertiary-fixed-dim opacity-20 rounded-full blur-md"></div>
<div class="absolute top-[60%] left-[-5%] w-40 h-24 bg-primary-fixed opacity-30 rounded-xl -rotate-45"></div>
<div class="absolute top-[-10%] right-[15%] w-64 h-64 bg-surface-container-highest opacity-25 rounded-full blur-2xl"></div>
</div>
<!-- Main Content Shell -->
<main class="w-full max-w-[440px] px-margin-mobile relative z-10">
<!-- Brand Header Section -->
<div class="text-center mb-xl">
<div class="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-xl shadow-[0_8px_20px_rgba(186,0,48,0.2)] mb-lg bouncy-hover">
<span class="material-symbols-outlined text-white text-[40px]" data-icon="language" style="font-variation-settings: 'FILL' 1;">language</span>
</div>
<h1 class="font-headline-lg text-headline-lg text-primary italic mb-xs">GeoLoop</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant">Access Portal</p>
</div>
<!-- Login Card -->
<div class="bg-white/70 backdrop-blur-md rounded-xl p-lg shadow-[0_20px_50px_rgba(186,0,48,0.08)] border border-outline-variant relative overflow-hidden">
<!-- Decorative Accent -->
<div class="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary via-primary-container to-secondary-container"></div>
<form class="space-y-lg pt-base">
<!-- Username Field -->
<div class="space-y-xs">
<label class="font-label-bold text-label-bold text-on-surface ml-base" for="username">Username</label>
<div class="relative group">
<span class="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-outline group-focus-within:text-tertiary transition-colors" data-icon="alternate_email">alternate_email</span>
<input class="w-full pl-[52px] pr-lg py-md bg-surface-container-low border-2 border-transparent rounded-full font-body-md text-on-surface focus:border-tertiary focus:ring-0 focus:bg-white transition-all outline-none" id="username" placeholder="Explorer name" type="text"/>
</div>
</div>
<!-- Password Field -->
<div class="space-y-xs">
<div class="flex justify-between items-center px-base">
<label class="font-label-bold text-label-bold text-on-surface" for="password">Password</label>
<a class="text-label-bold text-primary hover:underline transition-all" href="#">Forgot?</a>
</div>
<div class="relative group">
<span class="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-outline group-focus-within:text-tertiary transition-colors" data-icon="lock_open">lock_open</span>
<input class="w-full pl-[52px] pr-[64px] py-md bg-surface-container-low border-2 border-transparent rounded-full font-body-md text-on-surface focus:border-tertiary focus:ring-0 focus:bg-white transition-all outline-none" id="password" placeholder="••••••••" type="password"/>
<button class="absolute right-md top-1/2 -translate-y-1/2 text-outline hover:text-on-surface-variant" type="button">
<span class="material-symbols-outlined" data-icon="visibility">visibility</span>
</button>
</div>
</div>
<!-- Action Button -->
<button class="w-full py-lg rounded-full bg-gradient-to-br from-primary-container via-primary to-surface-tint text-white font-headline-md text-headline-md shadow-[0_12px_24px_rgba(186,0,48,0.25)] bouncy-hover bouncy-active flex items-center justify-center gap-base transition-all" type="submit">
<span>Initialize Uplink</span>
<span class="material-symbols-outlined" data-icon="rocket_launch" style="font-variation-settings: 'FILL' 1;">rocket_launch</span>
</button>
</form>
<div class="mt-xl text-center space-y-md">
<div class="relative flex items-center py-base">
<div class="flex-grow border-t border-outline-variant"></div>
<span class="flex-shrink mx-gutter text-on-surface-variant font-label-bold opacity-60">Ready to play?</span>
<div class="flex-grow border-t border-outline-variant"></div>
</div>
<p class="font-body-md text-on-surface-variant">
                    New to the loop? 
                    <a class="text-primary font-label-bold hover:underline ml-xs" href="#">Create an Operative</a>
</p>
</div>
</div>
<!-- System Footer -->
<div class="mt-xl text-center space-y-base">
<div class="flex justify-center gap-lg">
<a class="text-label-bold text-outline hover:text-primary transition-colors" href="#">Privacy</a>
<a class="text-label-bold text-outline hover:text-primary transition-colors" href="#">Terms</a>
<a class="text-label-bold text-outline hover:text-primary transition-colors" href="#">Support</a>
</div>
<p class="text-[12px] text-outline font-medium tracking-widest uppercase">System v2.4.0 • Local Uplink Stable</p>
</div>
</main>
<!-- Visual Accents (Confetti/Geometric Elements) -->
<div class="fixed bottom-margin-mobile left-margin-mobile hidden md:block">
<div class="w-16 h-16 bg-surface-container rounded-lg rotate-12 flex items-center justify-center shadow-sm">
<span class="material-symbols-outlined text-primary" data-icon="celebration" style="font-variation-settings: 'FILL' 0;">celebration</span>
</div>
</div>
<div class="fixed top-margin-mobile right-margin-mobile hidden md:block">
<div class="w-16 h-16 bg-surface-container rounded-full -rotate-12 flex items-center justify-center shadow-sm">
<span class="material-symbols-outlined text-tertiary" data-icon="auto_awesome" style="font-variation-settings: 'FILL' 1;">auto_awesome</span>
</div>
</div>
</body></html>`,
    dark: `<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>GeoLoop - Access Portal</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&amp;family=Be+Vietnam+Pro:wght@400;500&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
  tailwind.config = {
    darkMode: "class",
    theme: {
      extend: {
        "colors": {
                "error": "#ffb4ab",
                "secondary-fixed": "#ffdadb",
                "on-tertiary-container": "#006c5c",
                "tertiary-fixed-dim": "#00dfc1",
                "on-surface": "#eae2cf",
                "on-background": "#eae2cf",
                "surface-container": "#231f14",
                "on-secondary": "#67001b",
                "on-primary": "#3a3000",
                "outline-variant": "#4d4732",
                "surface-container-highest": "#393528",
                "surface-bright": "#3d392c",
                "outline": "#999077",
                "primary-container": "#ffd700",
                "error-container": "#93000a",
                "tertiary": "#d7fff3",
                "tertiary-container": "#00f5d4",
                "surface-dim": "#161308",
                "surface-container-lowest": "#110e05",
                "surface": "#161308",
                "surface-variant": "#393528",
                "on-tertiary-fixed-variant": "#005144",
                "on-tertiary": "#00382f",
                "on-secondary-fixed": "#40000e",
                "secondary-fixed-dim": "#ffb2b7",
                "secondary-container": "#ff506b",
                "on-error": "#690005",
                "on-surface-variant": "#d0c6ab",
                "background": "#161308",
                "tertiary-fixed": "#26fedc",
                "on-primary-fixed-variant": "#544600",
                "on-secondary-container": "#5b0017",
                "on-primary-fixed": "#221b00",
                "on-error-container": "#ffdad6",
                "surface-container-low": "#1f1b10",
                "secondary": "#ffb2b7",
                "on-primary-container": "#705e00",
                "primary-fixed": "#ffe16d",
                "on-tertiary-fixed": "#00201a",
                "primary": "#fff6df",
                "inverse-on-surface": "#343024",
                "surface-container-high": "#2e2a1e",
                "inverse-surface": "#eae2cf",
                "surface-tint": "#e9c400",
                "on-secondary-fixed-variant": "#92002a",
                "inverse-primary": "#705d00",
                "primary-fixed-dim": "#e9c400"
        },
        "borderRadius": {
                "DEFAULT": "1rem",
                "lg": "2rem",
                "xl": "3rem",
                "full": "9999px"
        },
        "spacing": {
                "base": "8px",
                "xs": "4px",
                "gutter": "16px",
                "sm": "12px",
                "lg": "32px",
                "margin-desktop": "64px",
                "md": "20px",
                "margin-mobile": "20px",
                "xl": "48px"
        },
        "fontFamily": {
                "headline-lg": ["Plus Jakarta Sans"],
                "label-bold": ["Plus Jakarta Sans"],
                "body-md": ["Plus Jakarta Sans"],
                "body-lg": ["Plus Jakarta Sans"],
                "headline-md": ["Plus Jakarta Sans"],
                "headline-lg-mobile": ["Plus Jakarta Sans"]
        },
        "fontSize": {
                "headline-lg": ["40px", {"lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "800"}],
                "label-bold": ["14px", {"lineHeight": "20px", "fontWeight": "700"}],
                "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "700"}],
                "headline-lg-mobile": ["32px", {"lineHeight": "38px", "fontWeight": "800"}]
        }
      },
    },
  }
</script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .bouncy-hover:hover {
            transform: scale(1.02);
            transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .bouncy-active:active {
            transform: scale(0.95);
        }
        .bg-confetti-pattern {
            background-color: #161308;
            background-image: radial-gradient(#393528 1.5px, transparent 1.5px);
            background-size: 24px 24px;
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
</head>
<body class="bg-background text-on-background font-body-md min-h-screen flex flex-col items-center justify-center overflow-hidden relative selection:bg-primary-container selection:text-on-primary-container">
<!-- Floating Background Elements -->
<div class="absolute inset-0 overflow-hidden pointer-events-none z-0">
<div class="absolute top-[10%] left-[5%] w-32 h-32 bg-secondary-container opacity-20 rounded-xl rotate-12 blur-sm animate-pulse"></div>
<div class="absolute bottom-[15%] right-[10%] w-48 h-48 bg-tertiary-fixed-dim opacity-20 rounded-full blur-md"></div>
<div class="absolute top-[60%] left-[-5%] w-40 h-24 bg-primary-fixed opacity-30 rounded-xl -rotate-45"></div>
<div class="absolute top-[-10%] right-[15%] w-64 h-64 bg-surface-container-highest opacity-25 rounded-full blur-2xl"></div>
</div>
<!-- Main Content Shell -->
<main class="w-full max-w-[440px] px-margin-mobile relative z-10">
<!-- Brand Header Section -->
<div class="text-center mb-xl">
<div class="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-xl shadow-[0_8px_20px_rgba(255,246,223,0.1)] mb-lg bouncy-hover">
<span class="material-symbols-outlined text-on-primary text-[40px]" data-icon="language" style="font-variation-settings: 'FILL' 1;">language</span>
</div>
<h1 class="font-headline-lg text-headline-lg text-primary italic mb-xs">GeoLoop</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant">Access Portal</p>
</div>
<!-- Login Card -->
<div class="bg-surface-container/70 backdrop-blur-md rounded-xl p-lg shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-outline-variant relative overflow-hidden">
<!-- Decorative Accent -->
<div class="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary via-primary-container to-secondary-container"></div>
<form class="space-y-lg pt-base">
<!-- Username Field -->
<div class="space-y-xs">
<label class="font-label-bold text-label-bold text-on-surface ml-base" for="username">Username</label>
<div class="relative group">
<span class="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-outline group-focus-within:text-tertiary transition-colors" data-icon="alternate_email">alternate_email</span>
<input class="w-full pl-[52px] pr-lg py-md bg-surface-container-low border-2 border-transparent rounded-full font-body-md text-on-surface focus:border-tertiary focus:ring-0 focus:bg-surface transition-all outline-none" id="username" placeholder="Explorer name" type="text"/>
</div>
</div>
<!-- Password Field -->
<div class="space-y-xs">
<div class="flex justify-between items-center px-base">
<label class="font-label-bold text-label-bold text-on-surface" for="password">Password</label>
<a class="text-label-bold text-primary hover:underline transition-all" href="#">Forgot?</a>
</div>
<div class="relative group">
<span class="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-outline group-focus-within:text-tertiary transition-colors" data-icon="lock_open">lock_open</span>
<input class="w-full pl-[52px] pr-[64px] py-md bg-surface-container-low border-2 border-transparent rounded-full font-body-md text-on-surface focus:border-tertiary focus:ring-0 focus:bg-surface transition-all outline-none" id="password" placeholder="••••••••" type="password"/>
<button class="absolute right-md top-1/2 -translate-y-1/2 text-outline hover:text-on-surface-variant" type="button">
<span class="material-symbols-outlined" data-icon="visibility">visibility</span>
</button>
</div>
</div>
<!-- Action Button -->
<button class="w-full py-lg rounded-full bg-gradient-to-br from-primary-container via-primary to-surface-tint text-on-primary-container font-headline-md text-headline-md shadow-[0_12px_24px_rgba(255,215,0,0.15)] bouncy-hover bouncy-active flex items-center justify-center gap-base transition-all" type="submit">
<span>Initialize Uplink</span>
<span class="material-symbols-outlined" data-icon="rocket_launch" style="font-variation-settings: 'FILL' 1;">rocket_launch</span>
</button>
</form>
<div class="mt-xl text-center space-y-md">
<div class="relative flex items-center py-base">
<div class="flex-grow border-t border-outline-variant"></div>
<span class="flex-shrink mx-gutter text-on-surface-variant font-label-bold opacity-60">Ready to play?</span>
<div class="flex-grow border-t border-outline-variant"></div>
</div>
<p class="font-body-md text-on-surface-variant">
                    New to the loop? 
                    <a class="text-primary font-label-bold hover:underline ml-xs" href="#">Create an Operative</a>
</p>
</div>
</div>
<!-- System Footer -->
<div class="mt-xl text-center space-y-base">
<div class="flex justify-center gap-lg">
<a class="text-label-bold text-outline hover:text-primary transition-colors" href="#">Privacy</a>
<a class="text-label-bold text-outline hover:text-primary transition-colors" href="#">Terms</a>
<a class="text-label-bold text-outline hover:text-primary transition-colors" href="#">Support</a>
</div>
<p class="text-[12px] text-outline font-medium tracking-widest uppercase">System v2.4.0 • Local Uplink Stable</p>
</div>
</main>
<!-- Visual Accents (Confetti/Geometric Elements) -->
<div class="fixed bottom-margin-mobile left-margin-mobile hidden md:block">
<div class="w-16 h-16 bg-surface-container rounded-lg rotate-12 flex items-center justify-center shadow-sm">
<span class="material-symbols-outlined text-primary" data-icon="celebration" style="font-variation-settings: 'FILL' 0;">celebration</span>
</div>
</div>
<div class="fixed top-margin-mobile right-margin-mobile hidden md:block">
<div class="w-16 h-16 bg-surface-container rounded-full -rotate-12 flex items-center justify-center shadow-sm">
<span class="material-symbols-outlined text-tertiary" data-icon="auto_awesome" style="font-variation-settings: 'FILL' 1;">auto_awesome</span>
</div>
</div>
</body></html>`,
  },
  Dashboard: {
    light: `<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>GeoLoop - Dashboard</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&amp;family=Be+Vietnam+Pro:wght@400;500;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "background": "#fff8f7",
                    "surface-container-highest": "#fbdbdb",
                    "surface-tint": "#bf0031",
                    "inverse-primary": "#ffb3b4",
                    "primary": "#ba0030",
                    "error-container": "#ffdad6",
                    "primary-container": "#e12444",
                    "tertiary-fixed-dim": "#44ddc1",
                    "on-secondary": "#ffffff",
                    "tertiary-container": "#008471",
                    "on-secondary-fixed": "#221b00",
                    "secondary-fixed-dim": "#e9c400",
                    "on-error-container": "#93000a",
                    "error": "#ba1a1a",
                    "surface-dim": "#f2d3d2",
                    "surface-container-low": "#fff0f0",
                    "surface-bright": "#fff8f7",
                    "on-primary-fixed": "#40000a",
                    "on-tertiary": "#ffffff",
                    "on-surface-variant": "#5c3f40",
                    "on-secondary-container": "#6e5c00",
                    "primary-fixed": "#ffdad9",
                    "secondary": "#705d00",
                    "inverse-surface": "#3f2c2c",
                    "on-background": "#281717",
                    "on-error": "#ffffff",
                    "surface-container": "#ffe9e8",
                    "on-tertiary-fixed": "#00201a",
                    "on-primary-container": "#fffbff",
                    "on-primary": "#ffffff",
                    "on-surface": "#281717",
                    "outline": "#906f6f",
                    "tertiary": "#006859",
                    "secondary-container": "#fcd400",
                    "on-secondary-fixed-variant": "#544600",
                    "on-primary-fixed-variant": "#920024",
                    "on-tertiary-fixed-variant": "#005145",
                    "primary-fixed-dim": "#ffb3b4",
                    "surface": "#fff8f7",
                    "on-tertiary-container": "#f4fffa",
                    "surface-container-lowest": "#ffffff",
                    "surface-variant": "#fbdbdb",
                    "outline-variant": "#e5bdbd",
                    "secondary-fixed": "#ffe16d",
                    "inverse-on-surface": "#ffedec",
                    "tertiary-fixed": "#68fadd",
                    "surface-container-high": "#ffe1e1"
            },
            "borderRadius": {
                    "DEFAULT": "1rem",
                    "lg": "2rem",
                    "xl": "3rem",
                    "full": "9999px"
            },
            "spacing": {
                    "base": "8px",
                    "xs": "4px",
                    "gutter": "16px",
                    "sm": "12px",
                    "lg": "32px",
                    "margin-desktop": "64px",
                    "md": "20px",
                    "margin-mobile": "20px",
                    "xl": "48px"
            },
            "fontFamily": {
                    "headline-lg": ["Plus Jakarta Sans"],
                    "label-bold": ["Plus Jakarta Sans"],
                    "body-md": ["Be Vietnam Pro"],
                    "body-lg": ["Be Vietnam Pro"],
                    "headline-md": ["Plus Jakarta Sans"],
                    "headline-lg-mobile": ["Plus Jakarta Sans"]
            },
            "fontSize": {
                    "headline-lg": ["40px", {"lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "800"}],
                    "label-bold": ["14px", {"lineHeight": "20px", "fontWeight": "700"}],
                    "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                    "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                    "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "700"}],
                    "headline-lg-mobile": ["32px", {"lineHeight": "38px", "fontWeight": "800"}]
            }
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .bouncy-shadow {
            box-shadow: 0 8px 30px rgba(186, 0, 48, 0.12), 0 4px 10px rgba(186, 0, 48, 0.05);
        }
        .xp-shimmer {
            background: linear-gradient(90deg, #68fadd 0%, #ba0030 100%);
            background-size: 200% 100%;
        }
        .festival-pattern {
            background-image: radial-gradient(#fbdbdb 1px, transparent 1px);
            background-size: 20px 20px;
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background font-body-md text-on-background min-h-screen pb-32 festival-pattern">
<!-- TopAppBar -->
<header class="w-full top-0 sticky z-50 bg-background shadow-[0_4px_10px_rgba(186,0,48,0.1)] flex justify-between items-center px-margin-mobile py-base transition-all duration-300 ease-out">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-full bg-primary overflow-hidden flex items-center justify-center">
<img alt="Avatar" class="w-full h-full" data-alt="A stylized geometric avatar for a user profile, featuring bold abstract shapes like circles and triangles in vibrant primary red and soft cream. The aesthetic is clean and modern, representing a festive digital identity without any human facial features. The lighting is bright and cheerful." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCneXZ9947ryW3-AYmIvUrXtcNlcqG1UaoMNEqMaSTjitLV9wSOFXrvabr-8gqMiVafjTXpgNVDv6Tdobs0WRLnsR9EkXx1OtKFvDqL9-7oeujxmQ95PdHy1pDqtPVENEYZibQU60cj0OHuX8ZDVO0-evz6d7w736AUbrukn8YUBzoc2FzUarIh7aY8OzRhcHD5-pAgUrK4YA_kYeZS3-Ma5hbBcOUoI89OfNde1ICsHjLTlo9silUwR6g1effyOCpPQfJ0dueIPSo"/>
</div>
<span class="font-headline-lg text-headline-lg text-primary italic">GeoLoop</span>
</div>
<div class="flex items-center gap-md">
<button class="material-symbols-outlined text-primary hover:scale-105 transition-transform active:scale-95 text-headline-md" data-icon="settings">settings</button>
</div>
</header>
<main class="max-w-7xl mx-auto px-margin-mobile pt-lg space-y-lg">
<!-- Player Level & XP Section -->
<section class="space-y-sm">
<div class="flex justify-between items-end">
<div>
<p class="font-label-bold text-on-surface-variant uppercase tracking-wider">Level 14 Explorer</p>
<h1 class="font-headline-lg-mobile text-headline-lg-mobile text-primary">High-Energy Mode</h1>
</div>
<div class="text-right">
<span class="font-headline-md text-headline-md text-tertiary">2,450 XP</span>
</div>
</div>
<div class="h-6 w-full bg-surface-container rounded-full overflow-hidden p-1 shadow-inner">
<div class="h-full rounded-full xp-shimmer w-[65%] transition-all duration-1000 relative">
<div class="absolute inset-0 bg-white/20 animate-pulse"></div>
</div>
</div>
</section>
<!-- Bento Grid Layout -->
<div class="grid grid-cols-1 md:grid-cols-12 gap-gutter">
<!-- Daily Missions - Pill Shape / High Interest -->
<div class="md:col-span-8 bg-surface-container-lowest rounded-xl p-lg bouncy-shadow border border-outline-variant/30 relative overflow-hidden group">
<div class="flex justify-between items-start mb-lg">
<div>
<h2 class="font-headline-md text-headline-md text-primary flex items-center gap-xs">
<span class="material-symbols-outlined" data-icon="military_tech">military_tech</span>
                            Daily Missions
                        </h2>
<p class="text-on-surface-variant">3 Tasks remaining for today</p>
</div>
<span class="bg-secondary-container text-on-secondary-container px-sm py-xs rounded-full font-label-bold text-xs uppercase">New!</span>
</div>
<div class="space-y-md">
<div class="flex items-center gap-md p-md bg-surface-container-low rounded-lg hover:bg-surface-container-high transition-colors cursor-pointer group">
<div class="w-12 h-12 rounded-full bg-tertiary-container flex items-center justify-center text-white shrink-0">
<span class="material-symbols-outlined" data-icon="directions_walk">directions_walk</span>
</div>
<div class="flex-1">
<h3 class="font-label-bold text-on-surface text-lg">Morning Sprinter</h3>
<p class="text-on-surface-variant text-sm">Walk 2km before 10:00 AM</p>
</div>
<div class="text-tertiary font-bold">+150 XP</div>
</div>
<div class="flex items-center gap-md p-md bg-surface-container-low rounded-lg hover:bg-surface-container-high transition-colors cursor-pointer">
<div class="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-white shrink-0">
<span class="material-symbols-outlined" data-icon="explore">explore</span>
</div>
<div class="flex-1">
<h3 class="font-label-bold text-on-surface text-lg">Local Landmark</h3>
<p class="text-on-surface-variant text-sm">Visit the Festival Fountain</p>
</div>
<div class="text-primary font-bold">+300 XP</div>
</div>
</div>
</div>
<!-- Quick Stats - Asymmetric Pill Shape -->
<div class="md:col-span-4 bg-secondary-fixed rounded-xl p-lg bouncy-shadow border border-secondary-fixed-dim/50 flex flex-col justify-between">
<h2 class="font-headline-md text-headline-md text-on-secondary-fixed flex items-center gap-xs mb-md">
<span class="material-symbols-outlined" data-icon="query_stats">query_stats</span>
                    Quick Stats
                </h2>
<div class="grid grid-cols-2 gap-sm">
<div class="bg-white/40 p-md rounded-lg text-center">
<span class="block text-2xl font-extrabold text-on-secondary-fixed">8.4</span>
<span class="text-xs uppercase font-label-bold text-on-secondary-fixed-variant">Kilometers</span>
</div>
<div class="bg-white/40 p-md rounded-lg text-center">
<span class="block text-2xl font-extrabold text-on-secondary-fixed">1,240</span>
<span class="text-xs uppercase font-label-bold text-on-secondary-fixed-variant">Energy</span>
</div>
<div class="bg-white/40 p-md rounded-lg text-center col-span-2">
<span class="block text-2xl font-extrabold text-on-secondary-fixed">Rank #4</span>
<span class="text-xs uppercase font-label-bold text-on-secondary-fixed-variant">Global Division</span>
</div>
</div>
</div>
<!-- Recent Achievements -->
<div class="md:col-span-12 bg-tertiary-fixed/20 rounded-xl p-lg bouncy-shadow border border-tertiary-fixed-dim/20">
<div class="flex items-center justify-between mb-lg">
<h2 class="font-headline-md text-headline-md text-tertiary flex items-center gap-xs">
<span class="material-symbols-outlined" data-icon="celebration">celebration</span>
                        Recent Achievements
                    </h2>
<button class="text-tertiary font-label-bold hover:underline">View All</button>
</div>
<div class="flex gap-md overflow-x-auto pb-sm no-scrollbar">
<div class="min-w-[120px] flex flex-col items-center gap-sm">
<div class="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center border-4 border-secondary-container">
<span class="material-symbols-outlined text-secondary text-3xl" data-icon="timer">timer</span>
</div>
<span class="text-xs font-label-bold text-center">Early Bird</span>
</div>
<div class="min-w-[120px] flex flex-col items-center gap-sm">
<div class="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center border-4 border-tertiary-container">
<span class="material-symbols-outlined text-tertiary text-3xl" data-icon="social_distance">social_distance</span>
</div>
<span class="text-xs font-label-bold text-center">Solo Trekker</span>
</div>
<div class="min-w-[120px] flex flex-col items-center gap-sm opacity-50">
<div class="w-16 h-16 rounded-full bg-white/50 shadow-md flex items-center justify-center border-4 border-outline-variant border-dashed">
<span class="material-symbols-outlined text-outline text-3xl" data-icon="lock">lock</span>
</div>
<span class="text-xs font-label-bold text-center">Mountain Goat</span>
</div>
<div class="min-w-[120px] flex flex-col items-center gap-sm">
<div class="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center border-4 border-primary-container">
<span class="material-symbols-outlined text-primary text-3xl" data-icon="groups">groups</span>
</div>
<span class="text-xs font-label-bold text-center">Social Star</span>
</div>
</div>
</div>
</div>
<!-- Start Tracking Button -->
<div class="fixed bottom-32 left-1/2 -translate-x-1/2 z-40">
<button class="bg-gradient-to-r from-primary to-primary-container text-white px-xl py-lg rounded-full font-headline-md shadow-[0_12px_24px_rgba(186,0,48,0.3)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-md group">
<span class="material-symbols-outlined text-3xl" data-icon="radar">radar</span>
                START TRACKING
                <span class="material-symbols-outlined group-hover:translate-x-2 transition-transform" data-icon="arrow_forward">arrow_forward</span>
</button>
</div>
</main>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-margin-mobile pb-md pt-sm bg-surface-container shadow-[0_-8px_20px_rgba(186,0,48,0.15)] rounded-t-xl z-50">
<a class="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-lg py-xs transition-all duration-300" href="#">
<span class="material-symbols-outlined" data-icon="military_tech">military_tech</span>
<span class="font-label-bold text-label-bold">Missions</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-container-highest transition-colors px-lg py-xs rounded-full" href="#">
<span class="material-symbols-outlined" data-icon="radar">radar</span>
<span class="font-label-bold text-label-bold">Scan</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-container-highest transition-colors px-lg py-xs rounded-full" href="#">
<span class="material-symbols-outlined" data-icon="leaderboard">leaderboard</span>
<span class="font-label-bold text-label-bold">Rank</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-container-highest transition-colors px-lg py-xs rounded-full" href="#">
<span class="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
<span class="font-label-bold text-label-bold">Cargo</span>
</a>
</nav>
<!-- Floating Confetti Accents (Decorative Only) -->
<div class="fixed top-20 right-10 w-8 h-8 bg-secondary rounded-lg rotate-12 opacity-20 pointer-events-none"></div>
<div class="fixed top-60 left-4 w-6 h-6 bg-tertiary rounded-full opacity-20 pointer-events-none"></div>
<div class="fixed bottom-40 right-20 w-10 h-10 border-4 border-primary rounded-xl -rotate-45 opacity-10 pointer-events-none"></div>
</body></html>`,
    dark: `<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>GeoLoop - Dashboard</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&amp;family=Be+Vietnam+Pro:wght@400;500;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
  tailwind.config = {
    darkMode: "class",
    theme: {
      extend: {
        "colors": {
                "secondary-fixed-dim": "#ffb2b7",
                "on-tertiary-fixed": "#00201a",
                "on-secondary-fixed-variant": "#92002a",
                "surface": "#161308",
                "surface-container-low": "#1f1b10",
                "surface-variant": "#393528",
                "tertiary": "#d7fff3",
                "surface-container-highest": "#393528",
                "on-secondary-container": "#5b0017",
                "tertiary-fixed": "#26fedc",
                "tertiary-container": "#00f5d4",
                "surface-dim": "#161308",
                "secondary-fixed": "#ffdadb",
                "on-secondary-fixed": "#40000e",
                "on-primary-fixed": "#221b00",
                "inverse-primary": "#705d00",
                "outline": "#999077",
                "surface-tint": "#e9c400",
                "on-error-container": "#ffdad6",
                "inverse-surface": "#eae2cf",
                "primary-fixed": "#ffe16d",
                "outline-variant": "#4d4732",
                "on-surface": "#eae2cf",
                "on-primary-fixed-variant": "#544600",
                "tertiary-fixed-dim": "#00dfc1",
                "surface-container-high": "#2e2a1e",
                "on-tertiary": "#00382f",
                "background": "#161308",
                "on-tertiary-fixed-variant": "#005144",
                "primary-container": "#ffd700",
                "on-tertiary-container": "#006c5c",
                "inverse-on-surface": "#343024",
                "on-primary-container": "#705e00",
                "secondary-container": "#ff506b",
                "error-container": "#93000a",
                "error": "#ffb4ab",
                "primary-fixed-dim": "#e9c400",
                "surface-container": "#231f14",
                "on-surface-variant": "#d0c6ab",
                "on-secondary": "#67001b",
                "surface-container-lowest": "#110e05",
                "on-error": "#690005",
                "secondary": "#ffb2b7",
                "on-background": "#eae2cf",
                "on-primary": "#3a3000",
                "surface-bright": "#3d392c",
                "primary": "#fff6df"
        },
        "borderRadius": {
                "DEFAULT": "1rem",
                "lg": "2rem",
                "xl": "3rem",
                "full": "9999px"
        },
        "spacing": {
                "margin-desktop": "48px",
                "margin-mobile": "16px",
                "gutter": "24px",
                "unit": "4px",
                "container-max-width": "1280px",
                "base": "8px",
                "xs": "4px",
                "sm": "12px",
                "lg": "32px",
                "md": "20px",
                "xl": "48px"
        },
        "fontFamily": {
                "display-lg": [
                        "Plus Jakarta Sans"
                ],
                "label-sm": [
                        "Plus Jakarta Sans"
                ],
                "headline-md": [
                        "Plus Jakarta Sans"
                ],
                "body-md": [
                        "Plus Jakarta Sans"
                ],
                "headline-lg": [
                        "Plus Jakarta Sans"
                ],
                "body-lg": [
                        "Plus Jakarta Sans"
                ],
                "label-lg": [
                        "Plus Jakarta Sans"
                ],
                "label-bold": ["Plus Jakarta Sans"],
                "headline-lg-mobile": ["Plus Jakarta Sans"]
        },
        "fontSize": {
                "display-lg": [
                        "48px",
                        {
                                "lineHeight": "56px",
                                "letterSpacing": "-0.02em",
                                "fontWeight": "800"
                        }
                ],
                "label-sm": [
                        "12px",
                        {
                                "lineHeight": "16px",
                                "fontWeight": "600"
                        }
                ],
                "headline-md": [
                        "24px",
                        {
                                "lineHeight": "32px",
                                "fontWeight": "700"
                        }
                ],
                "body-md": [
                        "16px",
                        {
                                "lineHeight": "24px",
                                "fontWeight": "400"
                        }
                ],
                "headline-lg": [
                        "32px",
                        {
                                "lineHeight": "40px",
                                "fontWeight": "700"
                        }
                ],
                "body-lg": [
                        "18px",
                        {
                                "lineHeight": "28px",
                                "fontWeight": "400"
                        }
                ],
                "label-lg": [
                        "14px",
                        {
                                "lineHeight": "20px",
                                "letterSpacing": "0.05em",
                                "fontWeight": "600"
                        }
                ],
                "label-bold": ["14px", {"lineHeight": "20px", "fontWeight": "700"}],
                "headline-lg-mobile": ["32px", {"lineHeight": "38px", "fontWeight": "800"}]
        }
},
    },
  }
</script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .bouncy-shadow {
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4), 0 4px 10px rgba(0, 0, 0, 0.2);
        }
        .xp-shimmer {
            background: linear-gradient(90deg, #26fedc 0%, #ffd700 100%);
            background-size: 200% 100%;
        }
        .festival-pattern {
            background-image: radial-gradient(#393528 1px, transparent 1px);
            background-size: 20px 20px;
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
</head>
<body class="bg-background font-body-md text-on-background min-h-screen pb-32 festival-pattern">
<!-- TopAppBar -->
<header class="w-full top-0 sticky z-50 bg-background shadow-[0_4px_10px_rgba(0,0,0,0.3)] flex justify-between items-center px-margin-mobile py-base transition-all duration-300 ease-out">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-full bg-primary overflow-hidden flex items-center justify-center">
<img alt="Avatar" class="w-full h-full" data-alt="A stylized geometric avatar for a user profile, featuring bold abstract shapes like circles and triangles in vibrant primary red and soft cream. The aesthetic is clean and modern, representing a festive digital identity without any human facial features. The lighting is bright and cheerful." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCneXZ9947ryW3-AYmIvUrXtcNlcqG1UaoMNEqMaSTjitLV9wSOFXrvabr-8gqMiVafjTXpgNVDv6Tdobs0WRLnsR9EkXx1OtKFvDqL9-7oeujxmQ95PdHy1pDqtPVENEYZibQU60cj0OHuX8ZDVO0-evz6d7w736AUbrukn8YUBzoc2FzUarIh7aY8OzRhcHD5-pAgUrK4YA_kYeZS3-Ma5hbBcOUoI89OfNde1ICsHjLTlo9silUwR6g1effyOCpPQfJ0dueIPSo"/>
</div>
<span class="font-headline-lg text-headline-lg text-primary italic">GeoLoop</span>
</div>
<div class="flex items-center gap-md">
<button class="material-symbols-outlined text-primary hover:scale-105 transition-transform active:scale-95 text-headline-md" data-icon="settings">settings</button>
</div>
</header>
<main class="max-w-7xl mx-auto px-margin-mobile pt-lg space-y-lg">
<!-- Player Level & XP Section -->
<section class="space-y-sm">
<div class="flex justify-between items-end">
<div>
<p class="font-label-bold text-on-surface-variant uppercase tracking-wider">Level 14 Explorer</p>
<h1 class="font-headline-lg-mobile text-headline-lg-mobile text-primary">High-Energy Mode</h1>
</div>
<div class="text-right">
<span class="font-headline-md text-headline-md text-tertiary">2,450 XP</span>
</div>
</div>
<div class="h-6 w-full bg-surface-container rounded-full overflow-hidden p-1 shadow-inner">
<div class="h-full rounded-full xp-shimmer w-[65%] transition-all duration-1000 relative">
<div class="absolute inset-0 bg-white/20 animate-pulse"></div>
</div>
</div>
</section>
<!-- Bento Grid Layout -->
<div class="grid grid-cols-1 md:grid-cols-12 gap-gutter">
<!-- Daily Missions - Pill Shape / High Interest -->
<div class="md:col-span-8 bg-surface-container-lowest rounded-xl p-lg bouncy-shadow border border-outline-variant/30 relative overflow-hidden group">
<div class="flex justify-between items-start mb-lg">
<div>
<h2 class="font-headline-md text-headline-md text-primary flex items-center gap-xs">
<span class="material-symbols-outlined" data-icon="military_tech">military_tech</span>
                            Daily Missions
                        </h2>
<p class="text-on-surface-variant">3 Tasks remaining for today</p>
</div>
<span class="bg-secondary-container text-on-secondary-container px-sm py-xs rounded-full font-label-bold text-xs uppercase">New!</span>
</div>
<div class="space-y-md">
<div class="flex items-center gap-md p-md bg-surface-container-low rounded-lg hover:bg-surface-container-high transition-colors cursor-pointer group">
<div class="w-12 h-12 rounded-full bg-tertiary-container flex items-center justify-center text-on-tertiary-container shrink-0">
<span class="material-symbols-outlined" data-icon="directions_walk">directions_walk</span>
</div>
<div class="flex-1">
<h3 class="font-label-bold text-on-surface text-lg">Morning Sprinter</h3>
<p class="text-on-surface-variant text-sm">Walk 2km before 10:00 AM</p>
</div>
<div class="text-tertiary font-bold">+150 XP</div>
</div>
<div class="flex items-center gap-md p-md bg-surface-container-low rounded-lg hover:bg-surface-container-high transition-colors cursor-pointer">
<div class="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container shrink-0">
<span class="material-symbols-outlined" data-icon="explore">explore</span>
</div>
<div class="flex-1">
<h3 class="font-label-bold text-on-surface text-lg">Local Landmark</h3>
<p class="text-on-surface-variant text-sm">Visit the Festival Fountain</p>
</div>
<div class="text-primary font-bold">+300 XP</div>
</div>
</div>
</div>
<!-- Quick Stats - Asymmetric Pill Shape -->
<div class="md:col-span-4 bg-secondary-fixed rounded-xl p-lg bouncy-shadow border border-secondary-fixed-dim/50 flex flex-col justify-between">
<h2 class="font-headline-md text-headline-md text-on-secondary-fixed flex items-center gap-xs mb-md">
<span class="material-symbols-outlined" data-icon="query_stats">query_stats</span>
                    Quick Stats
                </h2>
<div class="grid grid-cols-2 gap-sm">
<div class="bg-white/10 p-md rounded-lg text-center">
<span class="block text-2xl font-extrabold text-on-secondary-fixed">8.4</span>
<span class="text-xs uppercase font-label-bold text-on-secondary-fixed-variant">Kilometers</span>
</div>
<div class="bg-white/10 p-md rounded-lg text-center">
<span class="block text-2xl font-extrabold text-on-secondary-fixed">1,240</span>
<span class="text-xs uppercase font-label-bold text-on-secondary-fixed-variant">Energy</span>
</div>
<div class="bg-white/10 p-md rounded-lg text-center col-span-2">
<span class="block text-2xl font-extrabold text-on-secondary-fixed">Rank #4</span>
<span class="text-xs uppercase font-label-bold text-on-secondary-fixed-variant">Global Division</span>
</div>
</div>
</div>
<!-- Recent Achievements -->
<div class="md:col-span-12 bg-tertiary-fixed/10 rounded-xl p-lg bouncy-shadow border border-tertiary-fixed-dim/20">
<div class="flex items-center justify-between mb-lg">
<h2 class="font-headline-md text-headline-md text-tertiary flex items-center gap-xs">
<span class="material-symbols-outlined" data-icon="celebration">celebration</span>
                        Recent Achievements
                    </h2>
<button class="text-tertiary font-label-bold hover:underline">View All</button>
</div>
<div class="flex gap-md overflow-x-auto pb-sm no-scrollbar">
<div class="min-w-[120px] flex flex-col items-center gap-sm">
<div class="w-16 h-16 rounded-full bg-surface-container shadow-md flex items-center justify-center border-4 border-secondary-container">
<span class="material-symbols-outlined text-secondary text-3xl" data-icon="timer">timer</span>
</div>
<span class="text-xs font-label-bold text-center">Early Bird</span>
</div>
<div class="min-w-[120px] flex flex-col items-center gap-sm">
<div class="w-16 h-16 rounded-full bg-surface-container shadow-md flex items-center justify-center border-4 border-tertiary-container">
<span class="material-symbols-outlined text-tertiary text-3xl" data-icon="social_distance">social_distance</span>
</div>
<span class="text-xs font-label-bold text-center">Solo Trekker</span>
</div>
<div class="min-w-[120px] flex flex-col items-center gap-sm opacity-50">
<div class="w-16 h-16 rounded-full bg-surface-container/50 shadow-md flex items-center justify-center border-4 border-outline-variant border-dashed">
<span class="material-symbols-outlined text-outline text-3xl" data-icon="lock">lock</span>
</div>
<span class="text-xs font-label-bold text-center">Mountain Goat</span>
</div>
<div class="min-w-[120px] flex flex-col items-center gap-sm">
<div class="w-16 h-16 rounded-full bg-surface-container shadow-md flex items-center justify-center border-4 border-primary-container">
<span class="material-symbols-outlined text-primary text-3xl" data-icon="groups">groups</span>
</div>
<span class="text-xs font-label-bold text-center">Social Star</span>
</div>
</div>
</div>
</div>
<!-- Start Tracking Button -->
<div class="fixed bottom-32 left-1/2 -translate-x-1/2 z-40">
<button class="bg-gradient-to-r from-primary to-primary-container text-on-primary-container px-xl py-lg rounded-full font-headline-md shadow-[0_12px_24px_rgba(0,0,0,0.5)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-md group">
<span class="material-symbols-outlined text-3xl" data-icon="radar">radar</span>
                START TRACKING
                <span class="material-symbols-outlined group-hover:translate-x-2 transition-transform" data-icon="arrow_forward">arrow_forward</span>
</button>
</div>
</main>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-margin-mobile pb-md pt-sm bg-surface-container shadow-[0_-8px_20px_rgba(0,0,0,0.4)] rounded-t-xl z-50">
<a class="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-lg py-xs transition-all duration-300" href="#">
<span class="material-symbols-outlined" data-icon="military_tech">military_tech</span>
<span class="font-label-bold text-label-bold">Missions</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-container-highest transition-colors px-lg py-xs rounded-full" href="#">
<span class="material-symbols-outlined" data-icon="radar">radar</span>
<span class="font-label-bold text-label-bold">Scan</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-container-highest transition-colors px-lg py-xs rounded-full" href="#">
<span class="material-symbols-outlined" data-icon="leaderboard">leaderboard</span>
<span class="font-label-bold text-label-bold">Rank</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-container-highest transition-colors px-lg py-xs rounded-full" href="#">
<span class="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
<span class="font-label-bold text-label-bold">Cargo</span>
</a>
</nav>
<!-- Floating Confetti Accents (Decorative Only) -->
<div class="fixed top-20 right-10 w-8 h-8 bg-secondary rounded-lg rotate-12 opacity-20 pointer-events-none"></div>
<div class="fixed top-60 left-4 w-6 h-6 bg-tertiary rounded-full opacity-20 pointer-events-none"></div>
<div class="fixed bottom-40 right-20 w-10 h-10 border-4 border-primary rounded-xl -rotate-45 opacity-10 pointer-events-none"></div>
</body></html>`,
  },
};
