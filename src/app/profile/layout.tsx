import { AppShell } from '@/components/layout/AppShell';

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell><div>{children}</div></AppShell>;
}
