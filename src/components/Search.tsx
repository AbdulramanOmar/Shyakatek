import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";

interface SearchProps {
  style: string;
}

const Search = ({ style }: SearchProps) => {
  const [term, setTerm] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = term.trim();
    if (q) {
      navigate(`/shop?search=${encodeURIComponent(q)}`);
    } else {
      navigate("/shop");
    }
  };

  return (
    <div className={style}>
      <form onSubmit={handleSubmit} className="w-full relative">
        <input
          type="search"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          className="bg-primary pr-10 pl-3 py-2 rounded-lg w-full text-sm focus:outline-none"
          placeholder="عن ماذا تبحث..."
        />
        <button
          type="submit"
          aria-label="بحث"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black cursor-pointer"
        >
          <FiSearch />
        </button>
      </form>
    </div>
  );
};

export default Search;
