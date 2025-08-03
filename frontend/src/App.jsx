import React, { useContext } from "react";
import { Routes, Route, useNavigate, Navigate } from "react-router-dom";
import { userDataContext } from "./context/UserContext";
import Home from "./pages/Home";
import Customize from "./pages/Customize";
import SignUp from "./pages/signUp";
import SignIn from "./pages/signIn";
import Customize2 from "./pages/Customize2";

const App = () => {
  const { user, setuser, selectImage, setSelectImage } =
    useContext(userDataContext);
  console.log("????",user)
  console.log("????",user?.data)
  return (
    <Routes>
      <Route
        path="/"
        element={
          user?.assistantImage && user?.assistantName ? (
            <Home />
          ) : (
            <Navigate to={"/customize"} />
          )
        }
      />
      <Route
        path="/signup"
        element={!user ? <SignUp /> : <Navigate to={"/customize"} />}
      />
      <Route
        path="/signin"
        element={!user ? <SignIn /> : <Navigate to={"/"} />}
      />
      <Route
        path="/customize"
        element={user ? <Customize /> : <Navigate to={"/signup"} />}
      />
      <Route
        path="/customize2"
        element={selectImage ? <Customize2 /> : <Navigate to={"/signup"} />}
      />
    </Routes>
  );
};

export default App;
