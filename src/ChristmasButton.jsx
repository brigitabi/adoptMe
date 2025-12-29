import { useState } from 'react';

const ChristmasButton = () => {
  const [showMessage, setShowMessage] = useState(false);
  const [isEnlarged, setIsEnlarged] = useState(false);

  const handleClick = () => {
    setShowMessage(!showMessage);
    setIsEnlarged(!isEnlarged);
  };

  return (
    <div className="flex flex-col items-center gap-4 my-4">
      <button
        onClick={handleClick}
        className={`bg-green-500 hover:bg-green-600 active:bg-green-700 px-6 py-2 rounded font-semibold transition-transform ${
          isEnlarged ? 'scale-150' : 'scale-100'
        }`}
      >
        Click Me!
      </button>
      {showMessage && (
        <p className="text-red-600 text-lg font-semibold">
          Merry Christmas and Happy New Year
        </p>
      )}
    </div>
  );
};

export default ChristmasButton;
