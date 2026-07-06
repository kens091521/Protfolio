"use client";

import { motion } from "framer-motion";

/* ============================
   MAIN
============================ */

export default function MessageToRecordsPreview() {
  return (
    <div className="w-full max-w-lg mx-auto bg-[#0b0f16] rounded-xl p-10 shadow-lg">
      <div className="text-xs text-gray-400 mb-6">
        Prototype Preview
      </div>

      <div className="flex justify-center">
        <Pipeline />
      </div>
    </div>
  );
}

/* ============================
   PIPELINE
============================ */

function Pipeline() {
  return (
    <div className="relative w-[360px] h-[520px]">

      <MessageNode y={15} />
      <SQLNode y={120} />
      <TableNode y={240} />
      <RecordNode y={380} />

      {/* Lines */}
      <VLine y1={90} y2={120} />
      <VLine y1={213} y2={240} />
      <VLine y1={340} y2={380} />

      {/* Flow dots */}
      <FlowDot from={90} to={120} delay={0} />
      <FlowDot from={216} to={240} delay={0.8} />
      <FlowDot from={340} to={380} delay={1.6} />
    </div>
  );
}

/* ============================
   MESSAGE NODE
============================ */

function MessageNode({ y }: { y: number }) {
  return (
    <Card y={y} title="Message">
      <p className="text-blue-400">
        What are the total sales by category last month?
      </p>
    </Card>
  );
}

/* ============================
   SQL NODE
============================ */

function SQLNode({ y }: { y: number }) {
  return (
    <Card y={y} title="SQL">
      <pre className="text-green-400 text-[10px] leading-tight">
{`SELECT category, SUM(sales)
FROM orders
WHERE order_date >= '2025-01-01'
GROUP BY category;`}
      </pre>
    </Card>
  );
}

/* ============================
   TABLE NODE
============================ */

function TableNode({ y }: { y: number }) {
  return (
    <Card y={y} title="Table">
      <table className="w-full text-[10px] border border-gray-600">
        <thead>
          <tr className="bg-[#1b2236]">
            <th className="border px-1">Category</th>
            <th className="border px-1">Total Sales</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border px-1">Electronics</td>
            <td className="border px-1">$125,400</td>
          </tr>
          <tr>
            <td className="border px-1">Clothing</td>
            <td className="border px-1">$83,210</td>
          </tr>
          <tr>
            <td className="border px-1">Home</td>
            <td className="border px-1">$61,880</td>
          </tr>
        </tbody>
      </table>
    </Card>
  );
}

/* ============================
   RECORD NODE (KNOWLEDGE)
============================ */

function RecordNode({ y }: { y: number }) {
  return (
    <Card y={y} title="Records">
      <ul className="list-disc pl-4 text-yellow-400">
        <li>Electronics is top-selling category</li>
        <li>Sales increased 18% MoM</li>
        <li>Suggest stock optimization</li>
      </ul>
    </Card>
  );
}

/* ============================
   GENERIC CARD
============================ */

function Card({
  y,
  title,
  children,
}: {
  y: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="
        absolute left-1/2 -translate-x-1/2
        w-72
        rounded-lg
        bg-[#1b2236]
        border border-purple-400
        p-3
        text-white text-xs
        shadow-md
      "
      style={{ top: y }}
    >
      <div className="text-[10px] text-gray-400 mb-1">{title}</div>
      {children}
    </motion.div>
  );
}

/* ============================
   VERTICAL LINE
============================ */

function VLine({ y1, y2 }: { y1: number; y2: number }) {
  return (
    <div
      className="absolute left-1/2 -translate-x-1/2 w-[2px] bg-purple-400/60"
      style={{ top: y1, height: y2 - y1 }}
    />
  );
}

/* ============================
   FLOW DOT
============================ */

function FlowDot({
  from,
  to,
  delay,
}: {
  from: number;
  to: number;
  delay: number;
}) {
  return (
    <motion.div
      className="
        absolute left-1/2 -translate-x-1/2
        w-2 h-2 rounded-full bg-white
        shadow-[0_0_8px_rgba(255,255,255,0.9)]
      "
      initial={{ top: from, opacity: 0 }}
      animate={{ top: to, opacity: [0, 1, 0] }}
      transition={{
        duration: 1,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
}