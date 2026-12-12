import { getUserAuthStatus } from "@/app/lib/data";
import NotLoggedIn from "@/app/ui/not-logged-in";
import TicketsLayout from "@/app/ui/tickets-layout";
import { Suspense } from "react";

export default async function AllTicketsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const authStatus = await getUserAuthStatus();
  if (authStatus.status === "unauthenticated") return <NotLoggedIn />;
  return (
    <Suspense>
      <TicketsLayout programId="all">{children}</TicketsLayout>
    </Suspense>
  );
}
