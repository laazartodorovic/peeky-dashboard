import type { Metadata } from "next";
import { SettingsPage } from "@/screens/settings";
import { PROFILE } from "@/lib/profile";

export const metadata: Metadata = { title: "Settings" };

export default function Page() {
  return <SettingsPage name={PROFILE.name} avatarUrl={PROFILE.avatarUrl} />;
}
