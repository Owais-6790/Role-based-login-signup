import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  function handlesignupbtn() {
    navigate("/Signup");
  }

  function handleloginbtn() {
    navigate("/Login");
  }

  return (
    <div>
      This is Home <br />
      <button onClick={handlesignupbtn}>SIGN UP</button>
      <button onClick={handleloginbtn}>LOGIN</button>
    </div>
  );
};

export default Home;
