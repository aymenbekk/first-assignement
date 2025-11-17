import { useState } from "react";
// import "./App.css";
import Item from "./item";

function App() {
  const init = () => {
    const list: number[] = [];
    for (let i = 1; i < 8; i++) {
      list.push(i);
    }
    return list;
  };
  const [pages, setPages] = useState<number[]>(() => {
    return init();
  });
  const [selectedPages, setSelectedPages] = useState<boolean[]>(() => {
    return Array(8).fill(false);
  });

  const handleClick = (index: number) => {
    if (index === 0) {
      const allSelected = selectedPages.every((x) => x === true);

      setSelectedPages(Array(8).fill(!allSelected));
      return;
    }

    const copy = [...selectedPages];
    copy[index] = !copy[index];
    setSelectedPages(copy);
  };
  return (
    <div className="flex min-h-screen min-w-screen items-center justify-center font-montserrat text-[14px] leading-[130%] font-normal text-[#1F2128]">
      <div className="flex-col gap-[10px] p-[10px]  rounded-[6px] border border-[#CDCDCD] shadow-[0px_8px_15px_0px_#1414141F] ">
        <div className="pl-[5px] pr-[5px]">
          <Item
            index={0}
            selected={selectedPages[0]}
            onClick={() => handleClick(0)}
          />
        </div>

        <hr className="border-t-[0.7px] my-[10px] border-[#bbb]" />
        <ol
          className="flex flex-col pl-[5px] pr-[5px] gap-[10px] list-none max-h-[164px] overflow-y-auto  scrollbar-width-none [-ms-overflow-style:none] [scrollbar-width:none] 
           [&::-webkit-scrollbar]:hidden"
        >
          {pages.map((x, i) => (
            <Item
              key={i}
              index={x}
              selected={selectedPages[x]}
              onClick={() => handleClick(x)}
            />
          ))}
        </ol>
        <hr className="border-t-[0.7px] my-[10px] border-[#bbb]" />
        <div className="flex justify-center ">
          <button className="w-[340px] h-[40px] bg-[#FFCE22] hover:bg-[#FFD84D] active:bg-[#FFCE22] rounded-[4px] font-medium transition-colors">
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
