import { useState } from "react";

type ItemProps = {
  index: number;
  selected: boolean;
  onClick: () => void;
};
function Item({ index, selected, onClick }: ItemProps) {
  const [isPressed, setIsPressed] = useState(false);
  const [isHover, setIsHover] = useState(false);

  const getButtonStyles = () => {
    if (selected) {
      return isHover ? "bg-[#5087F8] border-none" : "bg-[#2469F6] border-none";
    }

    if (isPressed) {
      return "border border-[#BDBDBD] ring-3 ring-[#e9f0fe] ring-offset-0";
    }

    if (isHover) {
      return "border border-[#BDBDBD]";
    }

    return "border border-[#CDCDCD]";
  };

  const getSvgColor = () => {
    if (selected) return "white";
    if (isPressed) return "#878787";
    if (isHover) return "#E3E3E3";
    return "transparent";
  };

  return (
    <li
      className="flex justify-between items-center list-none py-1 cursor-pointer select-none"
      onClick={onClick}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => {
        setIsHover(false);
        setIsPressed(false);
      }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
    >
      <span>{index === 0 ? "All pages" : `Page ${index}`}</span>

      <div
        className={`w-[23px] h-[23px] rounded-[6px] flex items-center justify-center transition-all duration-150 ${getButtonStyles()}`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill={getSvgColor()}>
          <path d="M20.285 6.709l-11.05 11.05-5.52-5.523 1.414-1.414 4.106 4.108 9.636-9.636z" />
        </svg>
      </div>
    </li>
  );
}

export default Item;
