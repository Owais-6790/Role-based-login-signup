import React, { useState } from "react";
import { useRef } from "react";

const Forgotpassword = () => {
  const [foundAccount, setfoundaccount] = useState("");
  const [newpassword, setnewpassword] = useState(false);
  const userEmail = useRef();
  const changedpassword = useRef();
  const Data = localStorage.getItem("userData")
    ? JSON.parse(localStorage.getItem("userData"))
    : [];

  function FindAccount() {
    var matched = false;
    Data.map((item) => {
      if (userEmail.current.value === item.email) {
        setfoundaccount(item.email);
        matched = true;
      }
    });

    if (matched) {
      alert("found your account");
    } else {
      alert("not found");
    }
  }

  function handlepasswordChange() {
    const newuser = Data.map((item) => {
      if (foundAccount === item.email) {
        return { ...item, password: changedpassword.current.value };
      }
      return item;
    });

    localStorage.setItem("userData", JSON.stringify(newuser));
  }

  return (
    <div>
      <h1>FORGOT PASSWORD</h1>
      <input ref={userEmail} type="email" placeholder="enter your email " />
      <button onClick={FindAccount}>FIND MY ACCOUNT</button>

      <div>
        {foundAccount && <h1>{foundAccount}</h1>}
        {foundAccount && (
          <button
            onClick={() => {
              setnewpassword(true);
            }}
          >
            THIS IS MY ACCOUNT
          </button>
        )}
        {newpassword && (
          <>
            <input
              ref={changedpassword}
              type="password"
              placeholder="enter your new password"
            />
            <button onClick={handlepasswordChange}>Change password</button>
          </>
        )}
      </div>
    </div>
  );
};

export default Forgotpassword;
