import type { ScreenshotKey } from "./marketing.ts";

export type VideoSource = { src: string; type: "video/mp4" | "video/webm" };
export type ProductMedia = {
  id: string;
  title: string;
  description: string;
  screen: ScreenshotKey;
  caption: string;
  steps: readonly [string, string, string];
  sources: VideoSource[];
  poster?: string;
  captions?: string;
};

// Add MP4/WebM sources here when real recordings are available. Empty sources
// render the genuine app screenshot, never a nonfunctional player.
export const productMedia = {
  workoutImport: {
    id: "ai-workout-import",
    title: "Import a workout plan with AI",
    description:
      "Bring your PDF or text into an editable workout. Review it, make it yours and assign it.",
    screen: "workout",
    caption:
      "The workout builder in Wings. Review every imported plan before assigning it.",
    steps: ["PDF or text", "Review & edit", "Assign to clients"],
    sources: [],
  },
  foodTracking: {
    id: "ai-food-tracking",
    title: "Track a meal with AI",
    description:
      "A meal photo becomes a starting point for calories and macros. Review estimates before logging.",
    screen: "meal",
    caption:
      "Meal details in Wings. AI nutrition values are estimates, not exact measurements.",
    steps: ["Photograph", "Review estimates", "Log the meal"],
    sources: [],
  },
  mealCreation: {
    id: "ai-meal-creation",
    title: "Create a meal with AI",
    description:
      "Start with a photo or description. Refine ingredients and quantities, then add the meal to your plan.",
    screen: "nutrition",
    caption:
      "Nutrition planning in Wings. Trainers review AI-created meals before saving.",
    steps: ["Photo or text", "Refine the meal", "Build the plan"],
    sources: [],
  },
  nutrition: {
    id: "nutrition-planning",
    title: "Build a nutrition plan",
    description:
      "Structured meal plans or flexible macro targets. Adjust portions to the person, not the other way around.",
    screen: "nutritionMode",
    caption:
      "Real Wings nutrition settings: meal plans or calorie and macro targets.",
    steps: ["Choose a mode", "Personalize", "Follow the log"],
    sources: [],
  },
  progress: {
    id: "client-progress",
    title: "Track client progress",
    description:
      "Bring check-ins, measurements and training history into your next coaching decision.",
    screen: "progress",
    caption:
      "The progress workspace in Wings, with check-ins and measurement history.",
    steps: ["Check in", "See the trend", "Adjust the plan"],
    sources: [],
  },
  business: {
    id: "coaching-business",
    title: "Manage your coaching business",
    description:
      "Keep packages, assigned clients and payment activity alongside the rest of your coaching.",
    screen: "packageList",
    caption:
      "Real coaching packages in Wings. Client package purchases are separate from trainer subscriptions.",
    steps: ["Create a package", "Assign clients", "Track payments"],
    sources: [],
  },
} satisfies Record<string, ProductMedia>;

export type ProductMediaKey = keyof typeof productMedia;
export const demoMediaKeys: ProductMediaKey[] = [
  "workoutImport",
  "foodTracking",
  "mealCreation",
  "nutrition",
  "progress",
  "business",
];
