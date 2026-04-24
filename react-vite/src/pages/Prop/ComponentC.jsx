import React, { useContext } from "react";
import UserStore from "../../store/UserStore";

const ComponentC = ({ dataA }) => {
  const data = useContext(UserStore);

  console.log("Store Data:", data);

  return (
    <div>
      ComponentC {data.Batch} {data.Title}
    </div>
  );
};

export default ComponentC;
