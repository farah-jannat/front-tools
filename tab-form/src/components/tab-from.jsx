import React, { useState } from "react";
import { tabForm } from "../constants.js";

const TabForm = () => {
  const [input, setInput] = useState({
    name: "your name",
    age: "your age",
    email: "your email",
    interest: [],
    theme: ["Light"],
  });
  const [activetab, setActivetab] = useState(0);
  const ActivetabComp = tabForm[activetab].component;
  const handleNextClick = () => {
    setActivetab((activetab) => activetab + 1);
  };
  const handlePrevClick = () => {
    setActivetab((activetab) => activetab - 1);
  };
  console.log("input", input);
  return (
    <div className=" rounded-[12px] m-[100px] max-w-[400px] border border-gray-300 p-[20px]">
      <div className="flex items-center gap-[10px] ">
        {tabForm.map((item, index) => (
          <div
            key={index}
            className=" rounded-[8px] border border-gray-300 p-[6px] cursor-pointer hover:bg-gray-100 "
            onClick={() => setActivetab(index)}
          >
            <p className="">{item.name}</p>
          </div>
        ))}
      </div>
      <div className="mt-[20px]">
        <ActivetabComp input={input} setInput={setInput} />
      </div>
      <div className="mt-[20px] flex gap-[8px] justify-end">
        {activetab > 0 && (
          <button
            onClick={handlePrevClick}
            className=" rounded-[8px] border border-gray-300 p-[6px] cursor-pointer hover:bg-gray-100 "
          >
            Prev
          </button>
        )}
        {activetab < tabForm.length - 1 && (
          <button
            onClick={handleNextClick}
            className=" rounded-[8px] border border-gray-300 p-[6px] cursor-pointer hover:bg-gray-100 "
          >
            Next
          </button>
        )}
        {activetab === tabForm.length - 1 && (
          <button className=" rounded-[8px] border border-gray-300 p-[6px] cursor-pointer hover:bg-gray-100 ">
            Submit
          </button>
        )}
      </div>
    </div>
  );
};

export default TabForm;
