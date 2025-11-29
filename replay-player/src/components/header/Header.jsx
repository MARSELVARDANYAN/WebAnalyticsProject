import { useNavigate } from "react-router-dom";

export const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-200 shadow-md border-b border-gray-200">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4 md:p-3">
        <h1 className="text-2xl md:text-3xl font-extrabold text-indigo-600 border-2 border-indigo-600 p-2 rounded-lg bg-indigo-50">
          Web Replay Player
        </h1>

        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-md"
        >
         Home
        </button>
      </div>
    </header>
  );
};

export default Header;
