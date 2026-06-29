import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">

      {/* Search Bar */}
      <input
        className="w-full md:w-[650px] p-3 rounded-xl border-2 border-gray-300 shadow-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-lg"
        type="search"
        placeholder="Search your paste..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Paste Cards */}
      <div className="flex flex-col gap-6 mt-8">
        {filteredData.length > 0 ? (
          filteredData.map((paste) => {
            return (
              <div
                className="border border-gray-300 rounded-xl p-5 shadow-md hover:shadow-xl transition-all duration-300 bg-white"
                key={paste._id}
              >
                {/* Title */}
                <div className="text-2xl font-bold text-purple-700">
                  {paste.title}
                </div>

                {/* Content */}
                <div className="mt-3 text-gray-700 whitespace-pre-wrap break-words">
                  {paste.content}
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap gap-3 mt-6">

                  <button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg font-medium transition duration-300">
                    <a href={`/?pasteId=${paste._id}`}>Edit</a>
                  </button>

                  <button className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg font-medium transition duration-300">
                    <a href={`/pastes/${paste._id}`}>View</a>
                  </button>

                  <button
                    onClick={() => handleDelete(paste._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-medium transition duration-300"
                  >
                    Delete
                  </button>

                  <button
                    onClick={async () => {
                      await navigator.clipboard.writeText(paste.content);
                      toast.success("Copied to Clipboard");
                    }}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-lg font-medium transition duration-300"
                  >
                    Copy
                  </button>

                  <button className="bg-purple-500 hover:bg-purple-600 text-white px-5 py-2 rounded-lg font-medium transition duration-300">
                    Share
                  </button>

                </div>

                {/* Date */}
                <div className="mt-5 pt-3 border-t text-sm text-gray-500">
                  Created: {new Date(paste.createdAt).toLocaleString()}
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center text-gray-500 text-xl mt-10">
            No Paste Found
          </div>
        )}
      </div>
    </div>
  );
};

export default Paste;