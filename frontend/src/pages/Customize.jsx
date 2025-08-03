import React, { useContext, useRef, useState } from "react";
import Card from "../components/Card";
import { BsUpload } from "react-icons/bs";
import {
  authBg,
  image1,
  image2,
  image4,
  image5,
  image6,
  image7,
} from "../assets/allImage";
import { userDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { IoMdArrowRoundBack } from "react-icons/io";

const Customize = () => {
  const {
    frontendImage,
    setFrontendImage,
    setBackendImage,
    backendImage,
    selectImage,
    setSelectImage,
    user
  } = useContext(userDataContext);
  const inputImage = useRef();
  const handleImage = (e) => {
    const file = e.target.files[0];
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
    console.log("Selected file:", file.name);
  };
  const navigate = useNavigate();
  return (
    <div className=" bg-gradient-to-t flex flex-col justify-center items-center from-black to-blue-900 w-full h-full min-h-[100vh] relative">
      <IoMdArrowRoundBack
        className="absolute top-7 left-7 text-2xl text-white cursor-pointer  transform hover:-translate-x-1  duration-300 ease-in-out"
        onClick={() => {
          navigate("/");
          console.log("user.assistantImage",user.data );
          
        }}
      />
      <h1 className="text-2xl mt-8  font-semibold text-white  p-5">
        Select your <span className="text-blue-400">Assistant image </span>
      </h1>
      <div className=" max-w-[1000px] h-full flex-wrap flex justify-center items-center gap-8 ">
        <Card image={image1} />
        <Card image={image2} />
        <Card image={authBg} />
        <Card image={image4} />
        <Card image={image5} />
        <Card image={image6} />
        <Card image={image7} />
        <div
          className={`w-40 bg-blue-950 rounded-xl flex justify-center items-center text-white overflow-hidden border-4 border-blue-800 ease-in-out duration-500 cursor-pointer  hover:border-white h-56 ${
            selectImage === "input" ? "border-white" : ""
          }`}
          onClick={() => {
            inputImage.current.click();
            setSelectImage("input");
            console.log("selectImage := ", selectImage);
          }}
        >
          {frontendImage ? (
            <img
              src={frontendImage}
              className="w-full object-cover object-center"
              alt=""
            />
          ) : (
            <BsUpload className="text-xl pointer-events-none" />
          )}
        </div>
        <input
          type="file"
          accept="image/*"
          ref={inputImage}
          hidden
          onChange={handleImage}
        />
      </div>
      <button
        className={`${
          selectImage ? "cursor-pointer" : "pointer-events-none"
        } min-w-[150px] mb-10 mt-8  hover:bg-blue-100 transition-all ease-in-out duration-500 h-14 text-black bg-white font-semibold rounded-full text-xl`}
        onClick={() => navigate("/customize2")}
      >
        Next
      </button>
    </div>
  );
};

export default Customize;
