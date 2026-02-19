import Navbar from "./components/Navbar";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="flex h-screen justify-center">
				<div className="mt-5">
          <Navbar />
          <div className="mt-5">{children}</div>
					</div>
        </div>
      </body>
    </html>
  );
}
