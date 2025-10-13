import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  // const [activepage, setActivePage] = useState(0);
  const pageSize = 10;

  const fetchData = async () => {
    const data = await fetch("https://dummyjson.com/products?limit=500");
    const json = await data.json();
    setProducts(json.products);
  };

  const handleClick = (n) => {
    setCurrentPage(n);
    // setActivePage(currentPage);
  };
  const handleGoPrev = () => {
    setCurrentPage((prev) => prev - 1);
  };
  const handleGoNext = () => {
    setCurrentPage((prev) => prev + 1);
  };
  useEffect(() => {
    fetchData();
  }, []);
  const totalProduct = products.length;
  const totalPages = Math.ceil(totalProduct / pageSize);
  const start = currentPage * pageSize;
  const end = start + pageSize;

  return (
    <>
      <div className="m-[100px]">
        <div>
          <div className=" flex items-center gap-[10px] ">
            <button
              disabled={currentPage === 0}
              onClick={handleGoPrev}
              className="border border-gray-900 p-[8px]"
            >
              prev
            </button>
            {[...Array(totalPages).keys()].map((n, idx) => (
              <button
                key={idx}
                onClick={() => handleClick(n)}
                // className="border border-gray-300 px-[12px] py-[8px] "
                className={`border border-gray-300 px-[12px] py-[8px] ${
                  n === currentPage ? "bg-blue-300" : ""
                }`}
              >
                {n}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages - 1}
              onClick={handleGoNext}
              className="border border-gray-900 p-[8px]"
            >
              Next
            </button>
          </div>
        </div>
        <div className=" mt-[40px] flex items-center gap-[10px] flex-wrap">
          {products.slice(start, end).map((item, idx) => (
            <div key={idx} className="border border-gray-300 p-[20px]">
              {item.title}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
