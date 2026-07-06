import { useState } from "react";
import { ImSearch } from "react-icons/im";
import { useSearchParams } from "react-router";

function SearchProduto() {
    const [search, setSearch] = useState("");
    const [, setSearchParams] = useSearchParams();

    const handleClickSearch = () => {
        if (search.trim()) {
            setSearchParams({search : search});
        } else {
            setSearchParams({});
        }
    }

    return (
        <div className="flex items-center gap-2">
            <input
                type="text"
                placeholder="Pesquise por um produto"
                className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={(e) => setSearch(e.target.value)}
            />
            <button
                onClick={handleClickSearch}
                className="flex h-10 w-10 items-center justify-center rounded-md bg-green-600 text-white transition hover:bg-green-700 duration-500"
                aria-label="Buscar produto"
            >
                <ImSearch size={20} />
            </button>
        </div>
    );
}

export default SearchProduto;