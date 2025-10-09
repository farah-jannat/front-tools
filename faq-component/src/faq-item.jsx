import React, { useEffect, useState } from "react";

const FaqItem = ({ item, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (index === 0) {
      setIsOpen(true);
    }
  }, []);

  const handleOpen = () => {
    setIsOpen((isOpen) => !isOpen);
  };

  return (
    <div onClick={handleOpen} key={index}>
      <span> &#9660;</span>
      {item.question}
      {isOpen ? <p>{item.answer}</p> : ""}
    </div>
  );
};

export default FaqItem;
