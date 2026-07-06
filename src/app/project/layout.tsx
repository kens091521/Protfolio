import Header from "@/components/Header";
import "./../globals.css";
import { color } from "framer-motion";

export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{display: 'flex'}}>
      <Header hideMode={false} />

      {children}
    </div>
  );
}
