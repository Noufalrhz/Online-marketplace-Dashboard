import "./globals.css";
import { ReactNode } from "react";
import { Metadata } from "next";
import { Search, ShoppingCart, User } from "lucide-react";
import Image from "next/image";
export const metadata: Metadata = {
  title: "Procure • Product List",
  description: "E-commerce product listing with filters (mock data)",
};
import logo from "public/images/logo copy.png";
function Header() {
  return (
    <header className="border-b bg-white">
      <div className="container-max flex items-center gap-4 py-3">
        <div className="">
          <Image src={logo} alt="" style={{ width: "10%" }} />
        </div>
        <div className="flex-1">
          <form
            action="/"
            method="GET"
            className="flex items-center gap-2 border rounded-xl px-3 py-2"
          >
            <Search className="w-5 h-5 text-gray-400" />
            <input
              className="w-full outline-none"
              name="search"
              placeholder="Search products..."
            />
          </form>
        </div>
        <nav className="flex items-center gap-3">
          <button className="btn-outline">
            <User className="w-4 h-4" /> Login
          </button>
          <button className="btn-primary">
            <ShoppingCart className="w-4 h-4" /> Cart
          </button>
        </nav>
      </div>
    </header>
  );
}
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Header />
        {children}
      </body>
    </html>
  );
}
