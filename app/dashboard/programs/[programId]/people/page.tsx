import {
  getProgram,
  getUserAuthStatus,
  isAdmin,
  isOrg,
} from "@/app/lib/data";
import NotLoggedIn from "@/app/ui/not-logged-in";
import PeopleUI from "@/app/ui/people";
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

  return (
    <PeopleUI
      program={program}
      isAdmin={admin}
    />
  );
}
