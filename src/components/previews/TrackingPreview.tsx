"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Box = {
  id: string;
  conf: number;
  path: { x: number; y: number; w: number; h: number }[];
  duration: number;
};

const boxes: Box[] = [
  {
    id: "Face #01",
    conf: 0.94,
    duration: 3,
    path: [
      { x: 0.25, y: 0.08, w: 0.26, h: 0.25 },
    ],
  },
  {
    id: "Face #02",
    conf: 0.91,
    duration: 3.5,
    path: [{ x: 0.55, y: 0.16, w: 0.21, h: 0.24 }],
  },
];

export default function ProjectPreviewCard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const [layout, setLayout] = useState({
    imgW: 0,
    imgH: 0,
    offsetX: 0,
    offsetY: 0,
  });

  /** 🔧 計算實際 image 顯示區域（解決 resize 漂移） */
  useEffect(() => {
    function computeLayout() {
      const container = containerRef.current;
      const img = imgRef.current;
      if (!container || !img || !img.naturalWidth) return;

      const cw = container.clientWidth;
      const ch = container.clientHeight;

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const containerRatio = cw / ch;

      let imgW: number, imgH: number, offsetX: number, offsetY: number;

      if (containerRatio > imgRatio) {
        // container 較闊 → 上下黑邊
        imgH = ch;
        imgW = imgH * imgRatio;
        offsetX = (cw - imgW) / 2;
        offsetY = 0;
      } else {
        // container 較窄 → 左右黑邊
        imgW = cw;
        imgH = imgW / imgRatio;
        offsetX = 0;
        offsetY = (ch - imgH) / 2;
      }

      setLayout({ imgW, imgH, offsetX, offsetY });
    }

    computeLayout();
    window.addEventListener("resize", computeLayout);
    return () => window.removeEventListener("resize", computeLayout);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-video bg-black rounded-xl overflow-hidden shadow-lg"
    >
      {/* 🎥 Reference frame（不可裁切） */}
      <img
        ref={imgRef}
        src="/preview/tracking-frame.png"
        alt="tracking frame"
        className="absolute inset-0 w-full h-full object-contain"
      />

      {/* Overlay layer（同 image 幾何座標一致） */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-3 left-3 text-xs text-gray-200 z-10">
          Current Frame Preview
        </div>

        {boxes.map((box) => (
          <motion.div
            key={box.id}
            animate={{
              left: box.path.map(
                (p) => layout.offsetX + p.x * layout.imgW
              ),
              top: box.path.map(
                (p) => layout.offsetY + p.y * layout.imgH
              ),
            }}
            transition={{
              duration: box.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              left: layout.offsetX + box.path[0].x * layout.imgW,
              top: layout.offsetY + box.path[0].y * layout.imgH,
              width: box.path[0].w * layout.imgW,
              height: box.path[0].h * layout.imgH,
            }}
            className="absolute border-2 border-dashed border-orange-400 rounded-md z-10"
          >
            {/* 小標籤 */}
            <div className="absolute -top-6 left-0 bg-orange-400 text-black text-[10px] font-mono px-2 py-[2px] rounded shadow whitespace-nowrap">
              {box.id} · {box.conf.toFixed(2)}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}