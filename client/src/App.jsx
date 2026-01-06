// src/App.jsx
import { useState, useEffect } from "react";
import axios from "axios";

// Import Component ย่อย
import Header from "./components/Header";
import TodoItem from "./components/TodoItem";
import TodoInput from "./components/TodoInput";
import DeleteModal from "./components/DeleteModal";
import ViewModal from "./components/ViewModal";

// eslint-disable-next-line no-undef
const API_BASE = import.meta.env.VITE_API_BASE;

function App() {
  const [todos, setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // State สำหรับ Modal
  const [deleteModal, setDeleteModal] = useState({ show: false, id: null });
  const [viewModal, setViewModal] = useState({ show: false, text: "" });

  // โหลดข้อมูลเมื่อเปิดหน้าเว็บ
  useEffect(() => {
    getTodos();
  }, []);

  // --- API Functions ---

  const getTodos = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/todos`);
      setTodos(res.data);
    } catch (err) {
      console.error("Error fetching todos:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const addTodo = async (text) => {
    // ฟังก์ชันนี้จะรับค่า text มาจาก TodoInput.jsx
    try {
      const res = await axios.post(`${API_BASE}/todos/new`, { text });
      setTodos([...todos, res.data]);
    } catch (err) {
      console.error("Add failed:", err);
    }
  };

  const completeTodo = async (id) => {
    try {
      // Optimistic Update: อัปเดตหน้าจอก่อน เพื่อความลื่นไหล
      setTodos((prevTodos) =>
        prevTodos.map((todo) =>
          todo._id === id ? { ...todo, complete: !todo.complete } : todo
        )
      );

      const res = await axios.put(`${API_BASE}/todos/complete/${id}`);

      // Sync ข้อมูลจริงจาก Server อีกครั้ง
      setTodos((prevTodos) =>
        prevTodos.map((todo) =>
          todo._id === id ? { ...todo, complete: res.data.complete } : todo
        )
      );
    } catch (err) {
      console.error("Update failed:", err);
      getTodos(); // โหลดข้อมูลใหม่ถ้า error
    }
  };

  const confirmDelete = async () => {
    const id = deleteModal.id;
    if (!id) return;
    try {
      await axios.delete(`${API_BASE}/todos/delete/${id}`);
      setTodos((prevTodos) => prevTodos.filter((todo) => todo._id !== id));
      setDeleteModal({ show: false, id: null });
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  // --- Helper Functions ---

  const initiateDelete = (id) => setDeleteModal({ show: true, id });
  const closeDeleteModal = () => setDeleteModal({ show: false, id: null });
  const openViewModal = (text) => setViewModal({ show: true, text });
  const closeViewModal = () => setViewModal({ show: false, text: "" });

  return (
    <div className="p-8 pb-40 max-w-7xl mx-auto min-h-screen relative font-sans text-gray-100">
      {/* 1. Header */}
      <Header />

      {/* 2. Grid แสดงรายการ */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {isLoading ? (
          // Skeleton Loading
          [...Array(4)].map((_, i) => (
            <div
              key={i}
              className="bg-[#2e2e2e] h-40 rounded-2xl animate-pulse border border-white/5"
            ></div>
          ))
        ) : todos.length > 0 ? (
          todos.map((todo) => (
            <TodoItem
              key={todo._id}
              todo={todo}
              onComplete={completeTodo}
              onDelete={initiateDelete}
              onView={openViewModal}
            />
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-20 text-gray-500 opacity-60 animate-fade-in">
            <div className="text-6xl mb-4 grayscale">📝</div>
            <p className="text-xl">
              ยังไม่มีรายการงาน เริ่มต้นด้วยการเพิ่มงานได้เลย!
            </p>
          </div>
        )}
      </div>

      {/* 3. Input Bar */}
      <TodoInput onAdd={addTodo} />

      {/* 4. Modals */}
      <DeleteModal
        isOpen={deleteModal.show}
        onConfirm={confirmDelete}
        onCancel={closeDeleteModal}
      />

      <ViewModal
        isOpen={viewModal.show}
        text={viewModal.text}
        onClose={closeViewModal}
      />
    </div>
  );
}

export default App;
