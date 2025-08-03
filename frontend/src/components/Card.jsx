import React, { useContext } from "react";
import { userDataContext } from "../context/UserContext";

const Card = ({ image }) => {
  const {
    frontendImage,
    setFrontendImage,
    setBackendImage,
    backendImage,
    selectImage,
    setSelectImage,
  } = useContext(userDataContext);
  return (
    <div
      className={`w-40 rounded-xl border-blue-800 overflow-hidden border-4 ease-in-out duration-300 cursor-pointer   hover:border-white h-56 ${
        selectImage === image ? "border-white" : ""
      }`}
      onClick={() => {
        setSelectImage(image);

        setBackendImage(null);
        setFrontendImage(null);
        console.log("first", selectImage);
      }}
    >
      <img
        className="w-full h-full object-center object-cover"
        src={image}
        alt=""
      />
    </div>
  );
};

export default Card;
