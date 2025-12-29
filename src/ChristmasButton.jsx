import { useState } from 'react';

export default function ChristmasButton() {
  const [showMessage, setShowMessage] = useState(false);
  const [isEnlarged, setIsEnlarged] = useState(false);

  const handleClick = () => {
    setShowMessage(!showMessage);
    setIsEnlarged(!isEnlarged);
  };

  return (
    <div className="flex flex-col items-center gap-4 my-6">
      <button
        onClick={handleClick}
        style={{
          transform: isEnlarged ? 'scale(1.5)' : 'scale(1)',
          transition: 'transform 0.3s ease-in-out',
        }}
        className="bg-green-500 hover:bg-green-600 active:bg-green-700 text-white font-bold py-2 px-4 rounded transition-colors duration-200"
      >
        Festive Greeting
      </button>
      {showMessage && (
        <div className="text-red-600 text-xl font-semibold">
          Merry Christmas and Happy New Year
        </div>
      )}
    </div>
  );
}
