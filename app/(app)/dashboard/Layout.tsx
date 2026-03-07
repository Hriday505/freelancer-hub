export const metadata = {
  title: "Freelancerhub",
  description: "Notes page",
};
import AppShell from "@/app/components/layout/AppShell";
import Providers from "@/app/Providers";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
