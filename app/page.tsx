// app/page.tsx
import { redirect } from "next/navigation";

export default function HomePage() {
  // Redirect to /landing immediately
  redirect("/landing");

  // Optional fallback UI (won't usually show)
  return null;
}
