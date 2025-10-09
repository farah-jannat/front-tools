import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { faqQuestions } from "../constant";
import FaqItem from "./faq-item";

function App() {
  return (
    <>
      <div className="mx-[100px] my-[50px] flex flex-col gap-[20px]">
        {faqQuestions.map((item, index) => (
          <FaqItem index={index} item={item} />
        ))}
      </div>
    </>
  );
}

export default App;
