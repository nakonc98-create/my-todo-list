// src/components/DeleteModal.jsx
function DeleteModal({ isOpen, onConfirm, onCancel }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[60] animate-fade-in px-4">
      <div className="bg-[#2e2e2e] p-8 rounded-2xl shadow-2xl max-w-sm w-full border border-white/10 transform scale-100 animate-pop-in">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
            🗑️
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">ยืนยันการลบ?</h3>
          <p className="text-gray-400 text-sm">
            คุณแน่ใจหรือไม่ที่จะลบงานนี้? <br />
            การกระทำนี้ไม่สามารถย้อนกลับได้
          </p>
        </div>
        <div className="flex gap-4 justify-center">
          <button
            onClick={onCancel}
            className="px-6 py-2.5 rounded-xl bg-transparent border border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white transition font-medium w-full"
          >
            ยกเลิก
          </button>
          <button
            onClick={onConfirm}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-500 hover:to-red-600 hover:shadow-lg transition font-bold w-full"
          >
            ลบเลย
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;
