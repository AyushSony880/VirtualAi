import React, { useContext } from "react";
import { userDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Home = () => {
  console.log("first");
  const { user, serverURL, setuser,geminiResponse } = useContext(userDataContext);
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      const result = await axios.get(`${serverURL}api/auth/logout`, {
        withCredentials: true,
      });
      setuser(null);
      navigate("/signup");
    } catch (error) {
      console.log(error);
    }

  };
  return (
    <div className="bg-gradient-to-t flex flex-col justify-center items-center from-black to-blue-900 w-full h-full min-h-[100vh] relative">
      <div className="flex gap-4 absolute top-[30px] right-[20px] flex-col">
        <button
          className={` px-5 hover:bg-blue-100 transition-all ease-in-out duration-500 py-3 cursor-pointer text-black bg-white font-semibold rounded-full text-base`}
          onClick={() => handleLogout()}
        >
          Logout
        </button>
        <button
          className={`  hover:bg-blue-100 transition-all ease-in-out duration-500 py-3 cursor-pointer text-black bg-white px-5 font-semibold rounded-full text-base`}
          onClick={() => navigate("/customize")}
        >
          Customize your Assistant
        </button>
        <button
          className={`  hover:bg-blue-100 transition-all ease-in-out duration-500 py-3 cursor-pointer text-black bg-white px-5 font-semibold rounded-full text-base`}
          onClick={() => geminiResponse("what is js")}
        >
          Customize 
        </button>
      </div>
      <img
        className=" w-[250px] h-[400px]  object-cover object-center rounded-3xl"
        src={user?.assistantImage}
        alt=""
      />
      <h1 className="text-lg font-semibold text-white p-2">
        I'm <span className="text-blue-400">{`${user.assistantName}`}</span>
      </h1>
    </div>
  );
};

export default Home;
