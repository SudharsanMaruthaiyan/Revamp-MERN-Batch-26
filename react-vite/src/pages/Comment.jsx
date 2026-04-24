import React, { useState } from "react";

const Comment = () => {
  var [name, setName] = useState("");
  var [comment, setComment] = useState("");

  const [userData, setUserData] = useState({
    name: "",
    comment: "",
  });

  const [data, setData] = useState([]);

  console.log("Data", data);

  return (
    <div className=" py-10">
      <div className=" flex flex-col gap-5 md:w-[50%] w-[90%] mx-auto">
        <h1 className=" text-[44px] font-bold text-center">Comments:</h1>

        <div className="flex flex-col gap-3">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            name="name"
            id="name"
            className=" py-2 pl-2 rounded-lg outline-none border"
            placeholder="Enter your name..."
            onChange={(e) => {
              //   console.log(e.target.value);
              //   setName(e.target.value);

              // direct Value
              //   setUserData({ name: e.target.value });

              // callback function
              setUserData((prev) => {
                return { ...prev, name: e.target.value };
              });
            }}
          />
        </div>

        <div className="flex flex-col gap-3">
          <label htmlFor="comment">Comment:</label>
          <input
            type="text"
            name="comment"
            id="comment"
            className=" py-2 pl-2 rounded-lg outline-none border"
            placeholder="Enter your comments..."
            onChange={(e) => {
              //   console.log(e.target.value);
              //   setComment(e.target.value);

              //   setUserData({ comment: e.target.value });

              setUserData((prev) => {
                return { ...prev, comment: e.target.value };
              });
            }}
          />
        </div>

        <div className=" flex justify-center">
          <button
            className=" py-2 px-6 rounded-lg bg-green-600 text-white"
            onClick={() => {
              // direct value
              //   setData([userData]);

              // callback function // data = [ {},{},{} ]
              setData((prev) => {
                return [...prev, userData];
              });
            }}
          >
            Post
          </button>
        </div>
      </div>

      <div className=" flex gap-10">
        {data.map((item, index) => {
          return (
            <div key={index}>
              <h1>{item.name}</h1>
              <p>{item.comment}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Comment;
