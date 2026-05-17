import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CoolFlow HVAC | Air Conditioning & Heating | Adelaide, South Australia",
  description: "CoolFlow HVAC — licensed air conditioning, heating and ventilation specialists in Adelaide and SA. Split system supply & install, ducted AC, evaporative cooling, gas heating. Free quotes. ARCtick certified.",
  keywords: "air conditioning Adelaide, HVAC Adelaide, split system install Adelaide, ducted air conditioning SA, evaporative cooling, gas heating Adelaide, ARCtick certified",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
