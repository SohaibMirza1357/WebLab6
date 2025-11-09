
export default function ItemList() {
  
  const items = ['Apple', 'Banana', 'Orange'];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
     
    
      <ul className="list-disc list-inside space-y-1">
      
        {items.map((item, index) => (
          <li key={index} className="text-lg text-gray-700">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}