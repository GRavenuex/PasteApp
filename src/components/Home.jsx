import { useSearchParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux";
import { useEffect,  useState } from "react";
import { addToPastes  ,  updateToPastes} from "../redux/pasteSlice";


const Home = () => {
    const [title , setTitle] = useState('');
    const [value , setValue] = useState('');
    const [searchParams , setSearchParams] = useSearchParams();
    const pasteId = searchParams.get("pasteId");
    const dispatch = useDispatch();
    const  allPastes  = useSelector((state)=> state.paste.pastes);
      
    //action  for update  the paste
       useEffect(()=>{
        if(pasteId){
          const paste = allPastes.find((p) => p._id === pasteId );
        if(paste){
       setTitle(paste.title);
       setValue(paste.content);
        }
      }
       },[pasteId , allPastes]);

    function createPaste(){
      const paste ={
        title: title,
        content : value,
        _id: pasteId ||
        Date.now().toString(36),
        createdAt: new Date().toISOString(),

      }
       

      if(pasteId){
        //update
        dispatch(updateToPastes(paste));

      }
      else{
        //cretae
        dispatch(addToPastes(paste));

      }
      //after creation or updation 
      setTitle('');
      setValue('');
      setSearchParams({});




    }

return (
  <div className="max-w-5xl mx-auto mt-10 px-5">

    {/* Title & Button */}
    <div className="flex flex-col md:flex-row gap-4 items-center">

      <input
        className="w-full md:w-3/4 p-4 rounded-xl border-2 border-gray-300
        focus:outline-none focus:ring-2 focus:ring-purple-500
        focus:border-purple-500 text-lg shadow-sm"
        type="text"
        placeholder="Enter Title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button
        onClick={createPaste}
        className="bg-purple-600 hover:bg-purple-700
        text-white px-8 py-4 rounded-xl
        font-semibold shadow-lg
        transition-all duration-300
        hover:scale-105"
      >
        {pasteId ? "Update Paste" : "Create Paste"}
      </button>

    </div>

    {/* Textarea */}

    <div className="mt-8">
      <textarea
        className="w-full min-h-[500px]
        rounded-xl border-2 border-gray-300
        p-5 text-lg
        focus:outline-none
        focus:ring-2
        focus:ring-purple-500
        focus:border-purple-500
        shadow-md resize-none"
        value={value}
        placeholder="Write your content here..."
        onChange={(e) => setValue(e.target.value)}
        rows={20}
      />
    </div>

  </div>
);
}

export default Home
