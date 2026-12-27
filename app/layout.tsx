import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"CloudWise | Cloud Service & Cost Advisor",description:"ABES CloudWise hackathon project"};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
