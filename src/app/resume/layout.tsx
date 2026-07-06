import Header from "@/components/Header";
import "./../globals.css";
import { color } from "framer-motion";

export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (

      <div
        className="
          bg-white dark:bg-gray-900
          overflow-hidden
        "
      >

        <Header hideMode={true} />

        {children}
      </div>
  
  );
}