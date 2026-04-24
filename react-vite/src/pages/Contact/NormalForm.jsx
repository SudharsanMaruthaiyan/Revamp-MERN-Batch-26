import React, { useState } from "react";

const NormalForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  console.log(name, email);

  return (
    <div className=" p-10">
      <div className=" flex flex-col gap-5">
        <h1 className=" text-[38px] text-center">Login</h1>

        <div className=" flex flex-col gap-3">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            name="name"
            id="name"
            className=" py-2 pl-2 outline-none border rounded-lg"
            placeholder="Enter your name.."
            onChange={(e) => {
              setName(e.target.value);   // re-render
            }}
          />
        </div>

        <div className=" flex flex-col gap-3">
          <label htmlFor="email">Email:</label>
          <input
            type="text"
            name="email"
            id="email"
            className="py-2 pl-2 outline-none border rounded-lg"
            placeholder="Enter your email..."
            onChange={(e) => {
              setEmail(e.target.value);  // re-render
            }}
          />
        </div>

        <button className=" py-2 px-6 rounded-lg bg-green-600 text-white">
          Submit
        </button>
      </div>
    </div>
  );
};

export default NormalForm;
