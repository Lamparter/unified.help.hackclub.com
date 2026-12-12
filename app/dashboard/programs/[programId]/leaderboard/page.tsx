import { getProgram, getUserAuthStatus } from "@/app/lib/data";
import NotLoggedIn from "@/app/ui/not-logged-in";
import ProgramLeaderboard from "@/app/ui/program-leaderboard";
import { notFound } from "next/navigation";

export default async function Leaderboard({
  params,
}: {
  params: Promise<{ programId: string }>;
}) {
  const authStatus = await getUserAuthStatus();
  if (authStatus.status === "unauthenticated") return <NotLoggedIn />;
  const { programId } = await params;

  const program = await getProgram(programId);

  if (!program) notFound();
  return <ProgramLeaderboard programId={programId} />
}
