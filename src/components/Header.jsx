import Button from "./Button.jsx";
import Search from "./Search.jsx";

function Header({ onStartAdding, notes, onSelect }) {
  return (
    <div className="flex flex-col w-2/3 h-screen">
      <Search onSelect={onSelect} notes={notes} />
      <header className="flex gap-2 flex-col items-center justify-start pt-18 w-full h-4/5 bg-yellow-100">
        <h1 className="uppercase text-2xl font-bold text-gray-700">
          Welcome to my notes application
        </h1>
        <p className="uppercase text-lg text-gray-500 font-semibold">
          Click the button below to create a new note
        </p>
        <Button onClick={onStartAdding}>+ Create New Note</Button>
      </header>
    </div>
  );
}

export default Header;
