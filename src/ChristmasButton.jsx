import { useState } from 'react';

const ChristmasButton = () => {
  const [showMessage, setShowMessage] = useState(false);
  const [isEnlarged, setIsEnlarged] = useState(false);

  const handleClick = () => {
    setShowMessage(!showMessage);
    setIsEnlarged(!isEnlarged);
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <button
        onClick={handleClick}
        className={`bg-green-500 hover:bg-green-600 active:bg-green-700 text-white font-bold py-2 px-4 rounded transition duration-200 ${
          isEnlarged ? 'scale-150' : 'scale-100'
        }`}
      >
        Click Me!
      </button>
      {showMessage && (
        <p className="text-red-500 font-bold text-xl mt-4">
          Merry Christmas and Happy New Year
        </p>
      )}
    </div>
  );
};

export default ChristmasButton;
