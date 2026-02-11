import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [userData, setData] = useState(() => {
    const storedUsers = localStorage.getItem("userData");
    return storedUsers ? JSON.parse(storedUsers) : [];
  });
  const navigate = useNavigate();
  const userEmail = useRef();
  const userPassword = useRef();
  const userIdentity = useRef();

  function handleSignup() {
    const newData = {
      email: userEmail.current.value,
      password: userPassword.current.value,
      isAdmin: userIdentity.current.value === "Admin" ? true : false,
    };

    const updatedUser = [...userData, newData];

    setData(updatedUser);

    localStorage.setItem("userData", JSON.stringify(updatedUser));

    navigate("/login");
  }

  return (
    <div>
      <h1>Sign UP</h1>
      <input ref={userEmail} type="text" placeholder="Enter your Email" />
      <br />
      <input
        ref={userPassword}
        type="password"
        placeholder="Enter your Password"
      />
      <br />
      <select ref={userIdentity}>
        <option value="User">User</option>
        <option value="Admin">Admin</option>
      </select>
      <br />
      <button onClick={handleSignup}>SIGN UP</button>
      <button
        onClick={() => {
          navigate("/login");
        }}
      >
        Login{" "}
      </button>
    </div>
  );
};

export default Signup;
