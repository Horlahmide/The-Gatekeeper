import "./globals.css";

export const metadata = {
  title: "The Gatekeeper",
  description: "Secure your access.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
