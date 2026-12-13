import "./globals.css";
import Navbar from "./components/Navbar";
import { Suspense } from "react";

export const metadata = {
  title: "AuctionSim - IPL Auction Simulator",
  description: "Build your dream IPL squad",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={<div>Loading navbar...</div>}>
          <Navbar />
        </Suspense>

        {children}
      </body>
    </html>
  );
}