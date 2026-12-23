import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: "InvestoXpert | Trusted Real Estate Consultants in India",
  description:
    "Trusted by 10,000+ property buyers. InvestoXpert helps you find the right property, compare projects and invest with confidence across India.",
  icons: { icon: "/images/logo.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="min-h-screen bg-white text-[#111]">{children}</body>
    </html>
  );
}
