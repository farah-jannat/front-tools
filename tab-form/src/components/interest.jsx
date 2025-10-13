import React from "react";

const Interest = ({ input, setInput }) => {
  const { interest } = input;
  const handleChange = (e, name) => {
    console.log("e.target.checked", e.target.checked);
    setInput((prevState) => ({
      ...prevState,
      interest: e.target.checked
        ? [...prevState.interest, e.target.name]
        : prevState.interest.filter((i) => i !== e.target.name),
    }));
  };
  return (
    <div className="flex flex-col gap-[20px]">
      {/* {interest.map((item) => {
        <label className="flex items-center gap-[8px]">
          <input type="checkbox" />
          <span>{item}</span>
        </label>;
      })} */}

      <label className="flex items-center gap-[8px]">
        <input
          name="Travel"
          type="checkbox"
          checked={interest.includes("Travel")}
          onChange={handleChange}
        />
        Travel
      </label>
      <label className="flex items-center gap-[8px]">
        <input
          name="Cooking"
          type="checkbox"
          checked={interest.includes("Cooking")}
          onChange={handleChange}
        />
        Cooking
      </label>
      <label className="flex items-center gap-[8px]">
        <input
          name="Music"
          type="checkbox"
          checked={interest.includes("Music")}
          onChange={handleChange}
        />
        Music
      </label>
      <label className="flex items-center gap-[8px]">
        <input
          name="Shoping"
          type="checkbox"
          onChange={handleChange}
          checked={interest.includes("Shoping")}
        />
        Shoping
      </label>
      <label className="flex items-center gap-[8px]">
        <input
          name="Reading"
          type="checkbox"
          checked={interest.includes("Reading")}
          onChange={handleChange}
        />
        Reading
      </label>
    </div>
  );
};

export default Interest;
