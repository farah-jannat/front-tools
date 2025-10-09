import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { calculators } from "./constants";

function App() {
  const [emi, setEMI] = useState(0);
  const [input, setInput] = useState({
    principal: "",
    interest: "",
    years: "",
  });
  const handleInputChange = (e) => {
    setInput({ ...input, [e.target.id]: e.target.value });
  };
  const calculateEMI = () => {
    let r = input.interest;
    let principale = input.principal;
    let years = input.years;

    if (principale && r && years) {
      r = r / 12 / 100; // per month
      const calcPow = Math.pow(1 + r, years * 12);
      const amount = principale * ((r * calcPow) / (calcPow - 1));
      setEMI(Math.round(amount));
    }
  };
  useEffect(() => {
    calculateEMI();
  }, [input]);
  return (
    <>
      <div className="my-[40px] mx-[100px]">
        <h3 className="font-bold text-[30px]  text-center">
          Mortage Calculator
        </h3>
        {calculators.map((item, index) => (
          <div
            key={index}
            className="max-w-[300px] flex flex-col gap-3 mt-[30px]"
          >
            <p>{item?.labelName}</p>
            <input
              id={item.id}
              type="text"
              placeholder={item?.placeholder}
              className="border border-gray-200 p-[10px]"
              onChange={handleInputChange}
            />
          </div>
        ))}
        <p>your emi is{emi}</p>
      </div>
    </>
  );
}

export default App;
