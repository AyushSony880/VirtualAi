import React, { useContext, useState } from "react";
import bg from "../assets/authBg.png";
import { LuEye } from "react-icons/lu";
import { LuEyeClosed } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../context/UserContext";
import axios from "axios";
import { SyncLoader } from "react-spinners";

const SignUp = () => {
  const [ShowPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, seterr] = useState("");
  const navigate = useNavigate();
  const { serverURL,user,setuser } = useContext(userDataContext);
  const [loading, setloading] = useState(false);
  const handleSignup = async (e) => {
    try {
      e.preventDefault();
      setloading(true);
      seterr("");
      const result = await axios.post(
        `${serverURL}api/auth/signup`,
        { name, email, password },
        { withCredentials: true }
      );
      setuser(result.data)
      setloading(false);
      await navigate("/customize")
      console.log(result);
    } catch (error) {
      setloading(false);
      seterr(error.response.data.message);
      console.log("Error Message:", error.response.data.message)
    }
  };
  return (
    <div
      className=" w-full h-[100vh] bg-cover flex justify-center items-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <form
        className="w-[90%] h-[550px] max-w-[500px] bg-[#00000072]
backdrop-blur shadow-lg shadow-black flex flex-col items-center
justify-center gap-5 px-5 rounded-2xl"
        onSubmit={handleSignup}
      >
        <h1 className=" text-white text-3xl font-semibold mb-3">
          Register to <span className="text-blue-400">Virtual Assistant</span>
        </h1>
        <p className="text-red-500 text-lg min-h-[25px]">{err}</p>
        <input
          type="text"
          placeholder="Enter your name "
          className="w-full h-14 outline-none border-2 text-[18px] border-white bg-transparent text-white placeholder-gray-400 rounded-full px-5 py-2.5"
          required
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full h-14 outline-none border-2  text-[18px] border-white bg-transparent text-white placeholder-gray-400 rounded-full px-5 py-2.5"
          required
          onChange={(e) => setEmail(e.target.value)}
        />
        <div className=" relative w-full h-14 outline-none text-[18px] text-white border-2 border-white bg-transparent rounded-full ">
          <input
            type={ShowPassword ? "text" : "password"}
            placeholder="Password"
            className="w-[80%] h-full outline-none  bg-transparent text-white placeholder-gray-400 rounded-full px-5 py-2.5"
            required
            onChange={(e) => setPassword(e.target.value)}
          />
          {ShowPassword ? (
            <LuEye
              className="absolute top-4 cursor-pointer text-2xl right-5"
              onClick={() => setShowPassword(false)}
            />
          ) : (
            <LuEyeClosed
              className="absolute top-4 cursor-pointer text-2xl right-5"
              onClick={() => setShowPassword(true)}
            />
          )}
        </div>
        <button className="min-w-[200px] mt-8 cursor-pointer hover:bg-blue-100 transition-all ease-in-out duration-500 h-14 text-black bg-white font-semibold rounded-full text-xl">
          {loading ? <SyncLoader /> : "Sign Up"}
        </button>
        <p className="text-lg text-white">
          Already have an account ?{" "}
          <span
            className="text-blue-400 cursor-pointer"
            onClick={() => navigate("/signIn")}
          >
            {" "}
            Sign In
          </span>
        </p>
      </form>
    </div>
  );
};

export default SignUp;
