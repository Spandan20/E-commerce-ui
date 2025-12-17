import { Search } from "lucide-react";

const Searchbar = () => {
  return (
    <div className="hidden sm:flex items-center gap-2 rounded-md ring-1 ring-gray-200 px-2 py-1 shadow-md">
      <Search className="w-4 h-4 text-gray-500" />
      <input placeholder="Search..." className="outline-0 text-sm"></input>
    </div>
  );
};

export default Searchbar;
