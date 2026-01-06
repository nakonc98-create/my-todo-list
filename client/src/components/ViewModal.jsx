// src/components/ViewModal.jsx
function ViewModal({ isOpen, text, onClose }) {
  // ถ้า isOpen เป็น false ไม่ต้อง render อะไรเลย
  if (!isOpen) return null;

  return (
    <div
      // ส่วน Backdrop (พื้นหลังสีดำจางๆ)
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[70] animate-fade-in p-4"
      onClick={onClose} // คลิกพื้นหลังเพื่อปิด
    >
      <div
        // ส่วนกล่อง Modal
        className="bg-[#2e2e2e] p-8 rounded-2xl shadow-2xl max-w-2xl w-full border border-white/10 relative max-h-[80vh] flex flex-col animate-pop-in"
        onClick={(e) => e.stopPropagation()} // หยุด event ไม่ให้ทะลุไปถึง Backdrop (คลิกในกล่องแล้วไม่ปิด)
      >
        {/* ปุ่มกากบาทมุมขวาบน */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* หัวข้อ */}
        <h3 className="text-xl font-bold text-gray-200 mb-6 flex items-center gap-3 pb-4 border-b border-white/10">
          <span className="text-2xl">📝</span> รายละเอียดงาน
        </h3>

        {/* เนื้อหาข้อความ (มี Scrollbar ถ้าข้อความยาว) */}
        <div className="overflow-y-auto custom-scrollbar pr-2 flex-grow">
          <p className="text-lg text-gray-100 leading-loose whitespace-pre-wrap break-words font-light">
            {text}
          </p>
        </div>

        {/* ปุ่มปิดด้านล่าง */}
        <div className="mt-8 pt-4 border-t border-white/5 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl bg-[#3e3e3e] hover:bg-[#4e4e4e] text-white transition-colors font-medium"
          >
            ปิดหน้าต่าง
          </button>
        </div>
      </div>
    </div>
  );
}

export default ViewModal;
