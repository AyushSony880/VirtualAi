import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const userDataContext = createContext("");
const UserDataContextProvider = (props) => {
  const serverURL = "http://localhost:8000/";

  const [user, setuser] = useState(null);

  const [frontendImage, setFrontendImage] = useState(null);
  const [backendImage, setBackendImage] = useState(null);
  const [selectImage, setSelectImage] = useState(null);
  const [assistantName, setAssistantName] = useState(user?.assistantName || "");
  const handleCurrentUser = async () => {
    try {
      const response = await axios.get(`${serverURL}api/user/current`, {
        withCredentials: true,
      });
      console.log(response);
      setuser(response);
    } catch (error) {
      console.log("Error Message:", error.response.data.message);
    }
  };
  useEffect(() => {
    handleCurrentUser();
  }, []);
 

  const value = {
    serverURL,
    user,
    setuser,
    frontendImage,
    setFrontendImage,
    backendImage,
    setBackendImage,
    selectImage,
    setSelectImage,
    assistantName,
    setAssistantName,
  };

  return (
    <userDataContext.Provider value={value}>
      {props.children}
    </userDataContext.Provider>
  );
};

export default UserDataContextProvider;
