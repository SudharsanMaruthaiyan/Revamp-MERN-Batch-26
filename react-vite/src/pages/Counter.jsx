import React, { useState } from "react";

const Counter = () => {
  //   var value = 5;

  var [val, setVal] = useState(5);

  var [name, setName] = useState("Raj");

  var [valid, setValid] = useState(false); // valid = false; // setValid(true)

  return (
    <>
      {/* Number  */}
      <div className=" p-5">
        <div className=" flex flex-col gap-5">
          <h1 className=" font-bold text-[32px]">Counter</h1>

          <div>
            <h1 className=" text-[44px] font-bold">{val}</h1>
          </div>

          <div className=" flex items-center gap-5">
            <button
              className=" py-2 px-6 rounded-lg border outline-none bg-red-600 text-white"
              onClick={() => {
                setVal(val - 1);
              }}
            >
              -
            </button>
            <button
              className=" py-2 px-6 rounded-lg border outline-none bg-green-600 text-white"
              onClick={() => {
                console.log("clicked");
                //   value = value + 1;
                setVal(val + 1); // re-render
              }}
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* String  */}
      <div className="p-5">
        <div className=" flex flex-col gap-5">
          <h1 className=" font-bold text-[32px]">String</h1>

          <div>
            <h1 className=" text-[44px] font-bold">{name}</h1>
          </div>

          <div className=" flex items-center gap-5">
            <button
              onClick={() => {
                setName("Ram");
              }}
              className=" py-2 px-6 rounded-lg border outline-none bg-green-600 text-white"
            >
              Update
            </button>
          </div>
        </div>
      </div>

      {/* Boolean  */}
      <div className=" p-5">
        <div className=" flex flex-col gap-5">
          <h1 className=" font-bold text-[32px]">Boolean</h1>

          <div>
            <h1 className=" text-[44px] font-bold">{valid ? "ON" : "OFF"}</h1>
          </div>

          <div className=" flex items-center gap-5">
            <button
              onClick={() => {
                setValid(!valid); // true
              }}
              className={`py-2 px-6 rounded-lg border outline-none text-white ${valid ? "bg-green-600" : "bg-red-600"}`}
            >
              {valid ? "True" : "False"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Counter;
