import React from "react";

const InputTimer = ({ handleInput, handleStart }) => {
  return (
    <>
      <div className="flex items-center gap-[15px]">
        <input
          className="w-[50px] h-[50px] p-[8px] rounded-[4px] border-2 grid place-items-center font-medium"
          placeholder="HH"
          id="hour"
          onChange={handleInput}
        />

        <span className="font-bold text-[30px]">:</span>
        <input
          className="w-[50px] h-[50px] p-[8px] rounded-[4px] border-2 grid place-items-center font-medium"
          type="text"
          id="min"
          placeholder="MM"
          onChange={handleInput}
        />

        <span className="font-bold text-[30px]">:</span>
        <input
          className="w-[50px] h-[50px] p-[8px] rounded-[4px] border-2 grid place-items-center font-medium"
          placeholder="SS"
          id="sec"
          onChange={handleInput}
        />
      </div>{" "}
      <div
        onClick={handleStart}
        className="bg-gray-500 mt-[40px] py-[8px] px-[20px] font-medium hover:text-white  text-center rounded-[4px]"
      >
        Start
      </div>
    </>
  );
};

export default InputTimer;
