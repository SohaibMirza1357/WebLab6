import {useState}  from 'react';

export default function UserForm() {

  const [name, setName] = useState('');

  const handleNameChange = (event) => {
    setName(event.target.value);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      
      <input
        type="text"
        value={name}
        onChange={handleNameChange}
        placeholder="Type your name..."
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      
      <p className="text-lg mt-4">
        Your name: <span className="font-semibold text-blue-600">{name}</span>
      </p>
    </div>
  );
}