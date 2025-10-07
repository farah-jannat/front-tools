import React from "react";

const ShowTimer = (props) => {
  const { handlePause, handleResume, handleReset, isPaused, hour, min, sec } =
    props;
  return (
    <div>
      <div className="flex items-center gap-[15px]">
        <div className="w-[50px] h-[50px] p-[8px] rounded-[4px] border-2 grid place-items-center font-medium">
          {hour}
        </div>
        <span className="font-bold text-[30px]">:</span>
        <div className="w-[50px] h-[50px] p-[8px] rounded-[4px] border-2 grid place-items-center font-medium">
          {min}
        </div>
        <span className="font-bold text-[30px]">:</span>
        <div className="w-[50px] h-[50px] p-[8px] rounded-[4px] border-2 grid place-items-center font-medium">
          {sec}
        </div>
      </div>
      <div className="flex items-center gap-[20px]">
        {isPaused ? (
          <div
            className="bg-gray-500 mt-[40px] py-[8px] px-[20px] font-medium hover:text-white  text-center rounded-[4px] "
            onClick={handleResume}
          >
            resume
          </div>
        ) : (
          <div
            className="bg-gray-500 mt-[40px] py-[8px] px-[20px] font-medium hover:text-white  text-center rounded-[4px] "
            onClick={handlePause}
          >
            Pause
          </div>
        )}

        <div
          className="bg-gray-500 mt-[40px] py-[8px] px-[20px] font-medium hover:text-white  text-center rounded-[4px] "
          onClick={handleReset}
        >
          Reset
        </div>
      </div>
    </div>
  );
};

export default ShowTimer;
