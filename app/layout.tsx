import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Gimbal House",
  description: "Professional Camera Motion Systems",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <Navbar />
        {children}
      </body>
    </html>
  );
}