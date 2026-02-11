import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const userEmail = useRef();
  const userPassword = useRef();
  // const Data = localStorage.getItem("userData")
  //   ? JSON.parse(localStorage.getItem("userData"))
  //   : [];

  function handlelogin() {
    let matched = false;
    Data.map((item) => {
      if (
        userEmail.current.value === item.email &&
        userPassword.current.value === item.password
      ) {
        matched = true;
        if (item.isAdmin) {
          navigate("/Admin");
        } else {
          navigate("/User");
        }
      }
    });

    if (matched) {
      alert("login succesfull");
    } else {
      alert("user not found");
    }
  }

  return (
    <div>
      <h1>LOGIN</h1>
      <input ref={userEmail} type="text" placeholder="Enter your Email" />
      <br />
      <input
        ref={userPassword}
        type="password"
        placeholder="Enter your password"
      />
      <br />
      <br />
      <button onClick={handlelogin}>LOGIN</button>
      <button
        onClick={() => {
          navigate("/Signup");
        }}
      >
        SIGN UP
      </button>
      <h3
        style={{ cursor: "pointer" }}
        onClick={() => {
          navigate("/password");
        }}
      >
        forgot password ?
      </h3>
    </div>
  );
};

export default Login;
