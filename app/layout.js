import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "AuctionSim - IPL Auction Simulator",
  description: "Build your dream IPL squad with friends in real time.",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
