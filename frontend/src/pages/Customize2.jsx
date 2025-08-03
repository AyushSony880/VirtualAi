import React, { useContext, useState } from "react";
import { userDataContext } from "../context/UserContext";
import axios from "axios";
import { SyncLoader } from "react-spinners";
import { IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";

const Customize2 = () => {
  const {
    assistantName,
    setAssistantName,
    backendImage,
    selectImage,
    serverURL,
    setuser,
  } = useContext(userDataContext);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleUpdateAssistant = async () => {
    try {
      setLoading(true);
      let formData = new FormData();
      formData.append("assistantName", assistantName);
      console.log("assistantName:", assistantName);
      console.log("backendImage:", backendImage?.name);
      console.log("selectImage:", selectImage);

      if (backendImage) {
        formData.append("assistantImage", backendImage);
      } else if (selectImage) {
        formData.append("imageUrl", selectImage);
      } else {
        alert("Please select an image.");
        return;
      }
      const result = await axios.post(`${serverURL}api/user/update`, formData, {
        withCredentials: true,
      });
      console.log("from",result.data);
      setuser(result.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };
  return (
    <div className=" bg-gradient-to-t flex flex-col justify-center items-center from-black to-blue-900 w-full h-full min-h-[100vh] relative">
      <IoMdArrowRoundBack
        className="absolute top-7 left-7 text-2xl text-white cursor-pointer  transform hover:-translate-x-1  duration-300 ease-in-out"
        onClick={() => navigate("/customize")}
      />

      <h1 className="text-2xl mt-8  font-semibold text-white  p-5">
        Enter your <span className="text-blue-400">Assistant name </span>
      </h1>
      <input
        type="text"
        placeholder="eg. Ayush"
        className="w-[80%] h-full outline-none  border-4 bg-blue-   text-white placeholder-gray-400 rounded-full px-5 py-2.5"
        required
        onChange={(e) => setAssistantName(e.target.value)}
        value={assistantName}
      />
      <button
        className={`${
          assistantName ? "cursor-pointer" : "pointer-events-none"
        } min-w-[300px] mb-10 mt-8  hover:bg-blue-100 transition-all ease-in-out duration-500 h-14 text-black bg-white font-semibold rounded-full text-xl`}
        disabled={loading}
        onClick={() => {
          handleUpdateAssistant();
          navigate("/")
        }}
      >
        {loading ? <SyncLoader /> : "Finally Assistant Created"}
      </button>
    </div>
  );
};

export default Customize2;
