"use client";
import { useState, useRef, useEffect } from "react";

export default function Home() {
  const [text, setText] = useState("🚀");
  const [bg, setBg] = useState("#1a1a2e");
  const [textColor, setTextColor] = useState("#ffffff");
  const [size, setSize] = useState(64);
  const [fontSize, setFontSize] = useState(40);
  const [rounded, setRounded] = useState(12);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = size;
    canvas.height = size;

    // Background
    const r = Math.min(rounded, size / 2);
    ctx.beginPath();
    ctx.roundRect(0, 0, size, size, r);
    ctx.fillStyle = bg;
    ctx.fill();

    // Text
    ctx.fillStyle = textColor;
    ctx.font = `${fontSize}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, size / 2, size / 2);
  }, [text, bg, textColor, size, fontSize, rounded]);

  const download = (s: number) => {
    const canvas = document.createElement("canvas");
    canvas.width = s;
    canvas.height = s;
    const ctx = canvas.getContext("2d")!;
    const r = Math.min(rounded * (s / size), s / 2);
    ctx.beginPath();
    ctx.roundRect(0, 0, s, s, r);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.fillStyle = textColor;
    ctx.font = `${fontSize * (s / size)}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, s / 2, s / 2);

    const a = document.createElement("a");
    a.download = `favicon-${s}x${s}.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
  };

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">🎯 Favicon Generator</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-gray-900 rounded-xl p-5 border border-gray-800 space-y-4">
          <div>
            <label className="text-xs text-gray-400">Text / Emoji</label>
            <input value={text} onChange={(e) => setText(e.target.value.slice(0, 4))} className="w-full bg-gray-800 rounded-lg px-3 py-2 text-2xl text-center mt-1" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-400">Background</label>
              <div className="flex items-center gap-2 mt-1">
                <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="w-8 h-8 rounded" />
                <input value={bg} onChange={(e) => setBg(e.target.value)} className="flex-1 bg-gray-800 rounded px-2 py-1 text-sm font-mono" />
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-400">Text Color</label>
              <div className="flex items-center gap-2 mt-1">
                <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="w-8 h-8 rounded" />
                <input value={textColor} onChange={(e) => setTextColor(e.target.value)} className="flex-1 bg-gray-800 rounded px-2 py-1 text-sm font-mono" />
              </div>
            </div>
          </div>
          <div>
            <label className="text-xs text-gray-400">Font Size: {fontSize}px</label>
            <input type="range" min={10} max={60} value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-full" />
          </div>
          <div>
            <label className="text-xs text-gray-400">Border Radius: {rounded}px</label>
            <input type="range" min={0} max={32} value={rounded} onChange={(e) => setRounded(Number(e.target.value))} className="w-full" />
          </div>
        </div>

        <div className="bg-gray-900 rounded-xl p-5 border border-gray-800 flex flex-col items-center justify-center">
          <canvas ref={canvasRef} className="mb-4 border border-gray-700 rounded" style={{ width: 128, height: 128, imageRendering: "pixelated" }} />
          <div className="flex gap-2">
            {[16, 32, 64, 128, 192, 512].map((s) => (
              <button key={s} onClick={() => download(s)} className="bg-gray-800 hover:bg-gray-700 px-2 py-1 rounded text-xs">{s}px</button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
