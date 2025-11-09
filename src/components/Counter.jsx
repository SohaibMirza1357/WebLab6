import {useState}  from 'react';


export default function Counter() {
  
  const [count, setCount] = useState(0);

  
  const handleIncrement = () => {
    setCount(count + 1);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      
      <p className="text-lg mb-4">
        Current Count: <span className="font-bold text-3xl ml-2">{count}</span>
      </p>
      
      <button
        onClick={handleIncrement}
        className="px-4 py-2 bg-blue-500 text-white font-medium rounded-lg shadow-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 transition duration-200"
      >
        Click to Increment
      </button>
    </div>
  );
}