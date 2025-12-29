import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "BhetGhat - Nepali Dating App",
  description: "Find your perfect match in the Nepali community with BhetGhat",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-pink-50 to-red-50 text-gray-800 min-h-screen">
        <header className="bg-white shadow-lg p-4">
          <nav className="container mx-auto flex justify-between items-center">
            <div className="text-2xl font-bold text-pink-600">BhetGhat</div>
            <div className="flex gap-6">
              <Link href="/" className="font-semibold hover:text-pink-600 transition-colors">Home</Link>
              <Link href="/about" className="font-semibold hover:text-pink-600 transition-colors">About Us</Link>
              <Link href="/login" className="font-semibold hover:text-pink-600 transition-colors">Login</Link>
              <Link href="/register" className="font-semibold hover:text-pink-600 transition-colors">Register</Link>
            </div>
          </nav>
        </header>

        <main className="container mx-auto mt-10 px-4">{children}</main>
      </body>
    </html>
  );
}
