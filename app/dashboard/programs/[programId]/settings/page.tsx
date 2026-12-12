import {
  getAllProgramChannelIds,
  getProgram,
  getUserAuthStatus,
  isAdmin,
  isOrg,
} from "@/app/lib/data";
import NotLoggedIn from "@/app/ui/not-logged-in";
import ProgramSettings from "@/app/ui/program-settings";
import Unauthorized from "@/app/ui/unauthorized";
import { notFound } from "next/navigation";

export default async function SettingsPage({
  params,
}: {
  params: Promise<{ programId: string }>;
}) {
  const authStatus = await getUserAuthStatus();
  if (authStatus.status === "unauthenticated") return <NotLoggedIn />;
  const { programId } = await params;

  const org = await isOrg(programId);
  if (!org) return <Unauthorized />;

  const program = await getProgram(programId);

  if (!program) notFound();

  const admin = await isAdmin();
  const existingChannelIds = await getAllProgramChannelIds();

  return (
    <ProgramSettings
      program={program}
      isAdmin={admin}
      existingChannelIds={existingChannelIds}
    />
  );
}
