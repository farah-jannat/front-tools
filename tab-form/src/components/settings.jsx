import React from "react";

const Settings = ({ input, setInput }) => {
  const { theme } = input;
  const handleChange = (e) => {
    setInput((prevState) => ({ ...prevState, theme: e.target.name }));
  };
  return (
    <div>
      <div className="flex flex-col gap-[12px]">
        <label className="flex items-center gap-[8px]">
          <input
            type="radio"
            name="Dark"
            checked={theme === "Dark"}
            onChange={handleChange}
          />
          Dark
        </label>
        <label className="flex items-center gap-[8px]">
          <input
            type="radio"
            name="Light"
            checked={theme === "Light"}
            onChange={handleChange}
          />
          Light
        </label>
      </div>
    </div>
  );
};

export default Settings;
