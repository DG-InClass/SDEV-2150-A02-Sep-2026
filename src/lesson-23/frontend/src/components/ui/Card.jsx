import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

export default function Card({ title, children }) {
  const { theme } = useContext(ThemeContext);

  return (
    <section className="card bg-base-100 shadow-md h-full">
      <header className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
        <h2 className="leading-relaxed font-bold text-sm text-gray-900">
          <div classname={ theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-black'}>
            {title}
          </div>
        </h2>
      </header>
      <div>
        {children}
      </div>
    </section>
  );
}