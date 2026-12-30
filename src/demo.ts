// the pretend API answers in npm run dev, and in a build made
// with VITE_DEMO_API=true: the live demo shop
export const DEMO_API =
  import.meta.env.DEV || import.meta.env.VITE_DEMO_API === 'true';
