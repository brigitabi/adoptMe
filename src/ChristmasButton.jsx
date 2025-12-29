import { useState } from 'react';

export default function ChristmasButton() {
  const [showMessage, setShowMessage] = useState(false);
  const [isEnlarged, setIsEnlarged] = useState(false);

  const handleClick = () => {
    setShowMessage(!showMessage);
    setIsEnlarged(!isEnlarged);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <button
        onClick={handleClick}
        className={`px-6 py-3 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white font-bold rounded-lg transition-transform duration-300 ${
          isEnlarged ? 'scale-150' : 'scale-100'
        }`}
      >
        Click Me!
      </button>
      {showMessage && (
        <div className="text-red-600 font-semibold text-lg">
          Merry Christmas and Happy New Year
        </div>
      )}
    </div>
  );
}
