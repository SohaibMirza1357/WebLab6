import HelloWorld from './components/Hello';
import Counter from './components/Counter';
import ItemList from './components/ItemList';
import UserForm from './components/UserForm';

function App() {
  return (
    <div className="p-8 font-sans bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold text-center mb-6">Exercises</h1>
      <hr className="my-4" />

      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <div>
          <h2 className="text-2xl font-semibold mt-4 mb-2">Task 1</h2>
          <HelloWorld />
        </div>

        <div>
          <h2 className="text-2xl font-semibold mt-4 mb-2">Task 2</h2>
          <Counter />
        </div>

        <div>
          <h2 className="text-2xl font-semibold mt-4 mb-2">Task 3</h2>
          <ItemList />
        </div>

        <div>
          <h2 className="text-2xl font-semibold mt-4 mb-2">Task 4</h2>
          <UserForm />
        </div>
      </div>
    </div>
  );
}

export default App