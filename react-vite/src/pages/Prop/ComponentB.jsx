import React from "react";
import ComponentC from "./ComponentC";

const ComponentB = ({ dataB, setName, name }) => {
  return (
    <div>
      <div>
        <h1>ComponentB {name}</h1>

        <button
          onClick={() => {
            setName("React");
          }}
        >
          Change
        </button>

        <ComponentC dataA={dataB} />
      </div>
    </div>
  );
};

export default ComponentB;
