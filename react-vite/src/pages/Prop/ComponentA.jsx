import React, { useState } from "react";
import ComponentB from "./ComponentB";

const ComponentA = () => {
  const dataA = "Batch 26";

  const [name, setName] = useState("Revamp");

  const setChange = (newData) => {
    // if (newData == "React") {
    // }
    setName(newData);
  };

  return (
    <div>
      <div>
        <h1>
          ComponentA {dataA} {name}
        </h1>

        <ComponentB dataB={dataA} setName={setChange} name={name} />
      </div>
    </div>
  );
};

export default ComponentA;
