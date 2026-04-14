import React from 'react';

const Loader = () => {
  return (
    <div className="flex flex-row gap-2 h-screen w-full justify-center items-center">
      <div className="w-4 h-4 rounded-full bg-blue-700 animate-bounce [animation-delay:.5s]" />
      <div className="w-3 h-3 rounded-full bg-blue-700 animate-bounce [animation-delay:.3s]" />
      <div className="w-4 h-4 rounded-full bg-blue-700 animate-bounce [animation-delay:.5s]" />
    </div>
  );
}

export default Loader;
