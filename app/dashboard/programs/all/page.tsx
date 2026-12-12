import { getUserAuthStatus } from "@/app/lib/data";
import NotLoggedIn from "@/app/ui/not-logged-in";
import ProgramUI from "@/app/ui/program-home";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "All programs",
  description: "View tickets and stats across all programs on Unified Help.",
};

export default async function AllProgramsPage() {
  const authStatus = await getUserAuthStatus();
  if (authStatus.status === "unauthenticated") return <NotLoggedIn />;
  return <ProgramUI programId="all" />;
}
