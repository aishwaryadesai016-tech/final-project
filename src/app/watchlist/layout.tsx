import { AppShell } from '@/components/layout/AppShell';

export default function WatchlistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell><div>{children}</div></AppShell>;
}
