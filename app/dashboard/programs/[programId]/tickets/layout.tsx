import { getUserAuthStatus } from "@/app/lib/data";
import NotLoggedIn from "@/app/ui/not-logged-in";
import TicketsLayout from "@/app/ui/tickets-layout";

export default async function ProgramTicketsLayout({
  params,
  children,
}: Readonly<{
  params: Promise<{ programId: string }>;
  children: React.ReactNode;
}>) {
  const authStatus = await getUserAuthStatus();
  if (authStatus.status === "unauthenticated") return <NotLoggedIn />;
  const { programId } = await params;
  return <TicketsLayout programId={programId}>{children}</TicketsLayout>;
}
