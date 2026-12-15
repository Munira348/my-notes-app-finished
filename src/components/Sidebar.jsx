import Button from "./Button";

function Sidebar({ onStartAdding, notes, onSelectNote }) {
  return (
    <aside className="w-1/3 max-h-screen bg-orange-300 py-4 px-8">
      <div className="h-1/4">
        <h1 className="uppercase text-center text-stone-900 font-bold my-4 text-2xl">
          Your Notes:
        </h1>
        <Button onClick={onStartAdding}>+ New Note</Button>
      </div>
      <ul className="w-full gap-2 h-3/4 flex flex-col justify-start items-start overflow-y-scroll ">
        {notes.map((note) => (
          <li className="w-full block" key={note.noteId}>
            <button 
              onClick={() => onSelectNote(note.noteId)}
              className="bg-stone-200 block w-full capitalize rounded-md py-2 cursor-pointer text-xl font-semibold hover:bg-stone-800 hover:text-stone-100">
              {note.title}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
