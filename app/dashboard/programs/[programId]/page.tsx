import { getProgram, getUserAuthStatus } from "@/app/lib/data";
import NotLoggedIn from "@/app/ui/not-logged-in";
import ProgramUI from "@/app/ui/program-home";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ programId: string }>;
}): Promise<Metadata> {
  const { programId } = await params;
  let program;
  try {
    program = await getProgram(programId);
  } catch {
    console.error("unauthenticated");
    return {
      title: "View program",
    };
  }
  return {
    title: `${program ? program.name : "View program"}`,
    description: `View all Unified Help tickets for ${program ? program.name : "this program"}.`,
  };
}

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ programId: string }>;
}) {
  const authStatus = await getUserAuthStatus();
  if (authStatus.status === "unauthenticated") return <NotLoggedIn />;
  const { programId } = await params;
  return <ProgramUI programId={programId} />;
}
