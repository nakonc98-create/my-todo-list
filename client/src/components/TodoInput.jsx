// src/components/TodoInput.jsx
import { useState } from "react";

function TodoInput({ onAdd }) {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (!text.trim()) return;
    onAdd(text);
    setText(""); // เคลียร์ค่าในช่องพิมพ์
  };

  return (
    <div className="fixed bottom-0 left-0 w-full p-6 z-40 flex justify-center pointer-events-none">
      <div className="pointer-events-auto w-full max-w-3xl bg-[#252525]/90 backdrop-blur-xl border border-white/10 p-2 pl-6 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex items-center transform transition-transform hover:scale-[1.01] ring-1 ring-white/5">
        <input
          type="text"
          className="bg-transparent border-none outline-none text-white text-lg w-full mr-4 placeholder-gray-500 font-light"
          onChange={(e) => setText(e.target.value)}
          value={text}
          placeholder="เพิ่มงานใหม่ที่นี่..."
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
        <button
          className="w-12 h-12 flex-shrink-0 rounded-full bg-gradient-to-tr from-[#d816ce] to-[#7c1274] flex items-center justify-center text-2xl font-bold cursor-pointer hover:shadow-[0_0_20px_rgba(216,22,206,0.6)] active:scale-95 transition-all text-white border border-white/10"
          onClick={handleSubmit}
        >
          +
        </button>
      </div>
    </div>
  );
}

export default TodoInput;
