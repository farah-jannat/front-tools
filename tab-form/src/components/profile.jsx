import React from "react";
import { tabForm } from "../constants";

const Profile = ({ input, setInput }) => {
  const { name, age, email } = input;

  const handleChange = (e, item) => {
    setInput((prevState) => ({ ...prevState, [item]: e.target.value }));
  };
  return (
    <div>
      <div className="flex flex-col gap-[20px]">
        <div className="flex items-center gap-[10px]">
          <label> Name: </label>
          <input
            type="text"
            placeholder={name}
            className=" rounded-[8px] border border-gray-300 p-[6px]"
            onChange={(e) => handleChange(e, "name")}
          />
        </div>
        <div className="flex items-center gap-[10px]">
          <label> Age: </label>
          <input
            type="number"
            placeholder={age}
            className="rounded-[8px] border border-gray-300 p-[6px]"
            onChange={(e) => handleChange(e, "age")}
          />
        </div>
        <div className="flex items-center gap-[10px]">
          <label> Email: </label>
          <input
            type="text"
            placeholder={email}
            className="rounded-[8px] border border-gray-300 p-[6px]"
            onChange={(e) => handleChange(e, "email")}
          />
        </div>
      </div>
    </div>
  );
};

export default Profile;
