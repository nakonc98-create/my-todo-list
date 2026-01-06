// src/components/TodoItem.jsx
function TodoItem({ todo, onComplete, onDelete, onView }) {
  return (
    <div
      className={`relative p-6 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl min-h-[160px] group animate-fade-in border border-white/5
      ${todo.complete ? "bg-[#1f1f1f] opacity-60" : "bg-[#2e2e2e]"}`}
    >
      {/* ปุ่มลบ */}
      <button
        className="absolute top-3 right-3 w-8 h-8 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-full flex items-center justify-center text-sm transition-all cursor-pointer opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 z-20 outline-none"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(todo._id);
        }}
      >
        ✕
      </button>

      <div className="flex items-start h-full">
        {/* วงกลม Checkbox */}
        <div
          className={`flex-shrink-0 w-6 h-6 mr-4 rounded-full border-2 cursor-pointer transition-all duration-300 flex items-center justify-center mt-1 z-20
          ${
            todo.complete
              ? "bg-gradient-to-br from-[#d816ce] to-[#7c1274] border-transparent scale-110"
              : "border-gray-500 hover:border-[#d816ce]"
          }`}
          onClick={(e) => {
            e.stopPropagation();
            onComplete(todo._id);
          }}
        >
          {todo.complete && <span className="text-xs text-white">✓</span>}
        </div>

        {/* ข้อความ */}
        <div
          className={`text-lg w-full break-words pr-2 overflow-y-auto max-h-[120px] leading-relaxed cursor-pointer hover:text-white/80 transition-colors
          ${
            todo.complete
              ? "line-through text-gray-500 decoration-gray-600"
              : "text-gray-100"
          }`}
          onClick={() => onView(todo.text)}
        >
          {todo.text}
        </div>
      </div>

      {/* Progress Bar */}
      <div
        className={`h-1 w-full rounded-full mt-4 ${
          todo.complete ? "bg-green-500/20" : "bg-pink-500/20"
        }`}
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            todo.complete ? "bg-green-500 w-full" : "bg-pink-500 w-1/3"
          }`}
        ></div>
      </div>
    </div>
  );
}

export default TodoItem;
