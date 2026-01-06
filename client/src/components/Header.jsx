// src/components/Header.jsx
function Header() {
  return (
    <header className="mb-12 text-center">
      <h1 className="text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-transparent bg-clip-text drop-shadow-lg select-none">
        Todo List
      </h1>
      <h4 className="text-lg text-gray-400 font-light tracking-wide">
        จัดการงานของคุณให้เป็นระเบียบ ✨
      </h4>
    </header>
  );
}

export default Header;
