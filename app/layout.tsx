import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-900 text-slate-200 min-h-screen" cz-shortcut-listen="true">
        {children}
      </body>
    </html>
  );
}