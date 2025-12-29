import { useState } from 'react';

const ChristmasButton = () => {
  const [showMessage, setShowMessage] = useState(false);

  const handleClick = () => {
    setShowMessage(!showMessage);
  };

  return (
    <div className="text-center py-8">
      <button
        onClick={handleClick}
        className="bg-green-500 hover:bg-green-600 active:bg-green-700 text-white font-bold py-2 px-4 rounded"
      >
        Christmas Button
      </button>
      {showMessage && (
        <p className="text-red-600 font-bold text-2xl mt-4">
          Merry Christmas and Happy New Year
        </p>
      )}
    </div>
  );
};

export default ChristmasButton;
