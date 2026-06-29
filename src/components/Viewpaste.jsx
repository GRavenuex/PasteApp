
import { useParams,  } from "react-router-dom"
import {  useSelector } from "react-redux";
//import { useEffect,  useState } from "react";
//import { addToPastes  ,  updateToPastes} from "../redux/pasteSlice";

const Viewpaste = () => {

  const {id} = useParams();
  const allPastes = useSelector((state)=> state.paste.pastes);
  const paste = allPastes.filter((p)=> p._id === id)[0];
  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-center text-purple-700 mb-8">
        View Paste
      </h1>

    <div>
      <input
         className="w-full p-4 rounded-xl border-2 border-gray-300 bg-gray-100 text-xl font-semibold text-gray-700 shadow-md cursor-not-allowed"
        type="text"
        placeholder="Enter title here"
        value={paste.title}
        disabled
        //onChange={(e) => setTitle(e.target.value)}
      />

     
    </div>

    <div className="mt-8">
      <textarea
        className="w-full min-h-[500px] rounded-xl border-2 border-gray-300 bg-gray-100 p-5 text-gray-700 shadow-md resize-none cursor-not-allowed"
        value={paste.content}
        placeholder="Enter content here"
        disabled
        //onChange={(e) => setValue(e.target.value)}
        rows={20}
      />
    </div>
    <div className="mt-6 border-t pt-4 text-gray-500 text-sm">
        Created At:{" "}
        <span className="font-medium">
          {new Date(paste.createdAt).toLocaleString()}
        </span>
      </div>
  </div>
  )
}

export default Viewpaste
