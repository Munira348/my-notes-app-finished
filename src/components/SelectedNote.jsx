import { FaHeart } from "react-icons/fa";

function SelectedNote({ note, onCancel, onDelete, onFavourite }) {
  function handleButtonColor() {
    onFavourite(note.noteId);
  }
  let btnClasses = "absolute top-5 right-5 text-3xl cursor-pointer";
  if (note.isFavourite) {
    btnClasses += " text-red-700";
  } else {
    btnClasses += " text-stone-200";
  }
  return (
    <div className="h-full w-2/3 p-8 bg-yellow-100 flex flex-col">
      <menu className="flex justify-between items-center mb-6">
        <li className="list-none">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition"
          >
            ← Back Home
          </button>
        </li>
        <li className="list-none">
          <button
            onClick={() => onDelete(note.noteId)}
            className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
          >
            Delete
          </button>
        </li>
      </menu>
      <section className="bg-white rounded-2xl shadow-lg p-6 flex-1 relative">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl uppercase font-bold text-gray-800 mb-4">
            {note.title}
          </h1>
          <button onClick={handleButtonColor} className={btnClasses}>
            <FaHeart />
          </button>
        </div>
        <p className="text-gray-600 leading-relaxed mb-6">{note.description}</p>
        <div className="text-sm text-gray-400 italic border-t pt-4">
          {note.date}
        </div>
      </section>
    </div>
  );
}

export default SelectedNote;
