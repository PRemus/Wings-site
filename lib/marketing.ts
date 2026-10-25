export const appLinks = {
  ios: "https://apps.apple.com/app/wings-fly-to-your-goals/id6763399605",
  android:
    "https://play.google.com/store/apps/details?id=com.wings.flytoyourgoals",
};

export const screenshots = {
  dashboard: {
    src: "/product/dashboard.webp",
    alt: "Wings trainer dashboard with client activity, workouts and today's schedule",
  },
  clients: {
    src: "/product/clients.webp",
    alt: "Wings client list organized by face-to-face and online coaching",
  },
  clientProfile: {
    src: "/product/client-profile.webp",
    alt: "An individual client's coaching profile in Wings",
  },
  workout: {
    src: "/product/workout.webp",
    alt: "A Wings workout template with training days, exercises, set types, reps and rest periods",
  },
  exercises: {
    src: "/product/exercises.webp",
    alt: "Wings exercise library with body part, equipment and category filters",
  },
  setTypes: {
    src: "/product/set-types.webp",
    alt: "Custom exercise set types in the Wings workout builder",
  },
  templates: {
    src: "/product/templates.webp",
    alt: "Reusable workout templates saved in Wings",
  },
  nutrition: {
    src: "/product/nutrition.webp",
    alt: "Wings nutrition template with meal slots, dishes and macronutrient totals",
  },
  meal: {
    src: "/product/meal.webp",
    alt: "A real Wings meal detail with a food photo, ingredients and macronutrients",
  },
  portions: {
    src: "/product/portions.webp",
    alt: "Personalizing ingredient quantities and client-facing meal names in Wings",
  },
  nutritionMode: {
    src: "/product/nutrition-mode.webp",
    alt: "Choosing a meal plan or macro targets for a Wings client",
  },
  progress: {
    src: "/product/progress.webp",
    alt: "Wings progress dashboard with check-ins, weight history and a weight evolution chart",
  },
  measurements: {
    src: "/product/measurements.webp",
    alt: "A client's arm and leg measurement history in Wings",
  },
  photos: {
    src: "/product/photos.webp",
    alt: "Progress photo tracking with separate front, side and back photo slots",
  },
  chat: {
    src: "/product/chat.webp",
    alt: "A real trainer-client conversation with voice messages in Wings",
  },
  conversations: {
    src: "/product/conversations.webp",
    alt: "Individual and group conversations organized in the Wings inbox",
  },
  packageList: {
    src: "/product/package-list.webp",
    alt: "Wings workout and online coaching packages showing prices, included features and assigned client counts",
  },
  packages: {
    src: "/product/packages.webp",
    alt: "Wings coaching package management with active packages and payment overview",
  },
  paymentHistory: {
    src: "/product/payment-history.webp",
    alt: "An individual client's active package and payment history in Wings",
  },
  languages: {
    src: "/product/languages-italian.webp",
    alt: "Wings client language settings with Italiano selected, matching the translated Italian meal details",
  },
  translatedMeal: {
    src: "/product/translated-meal.webp",
    alt: "The same Wings meal and ingredient details displayed in Italian",
  },
} as const;

export type ScreenshotKey = keyof typeof screenshots;

export type ProductDemo = {
  id: string;
  title: string;
  description: string;
  screenshot: ScreenshotKey;
  poster: string;
  // Set src to a /videos/...mp4 path or an HTTPS video URL to enable native playback.
  src: string | null;
  captions?: string;
};

export const productDemos: ProductDemo[] = [
  {
    id: "workout",
    title: "Build a Workout Plan",
    description:
      "From your exercise library to a program built around your client.",
    screenshot: "workout",
    poster: "/product/demo-workout.webp",
    src: null,
  },
  {
    id: "nutrition",
    title: "Create a Nutrition Plan",
    description: "Bring meals, portions and daily targets into one clear plan.",
    screenshot: "nutrition",
    poster: "/product/demo-nutrition.webp",
    src: null,
  },
  {
    id: "progress",
    title: "Track Client Progress",
    description:
      "Turn check-ins, measurements and training history into your next coaching decision.",
    screenshot: "progress",
    poster: "/product/demo-progress.webp",
    src: null,
  },
];
