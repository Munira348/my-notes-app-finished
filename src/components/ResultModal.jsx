import { useImperativeHandle, forwardRef, useRef } from "react";
const ResultModal = forwardRef(function ResultModal({ data, onSelect }, ref) {
  const dialog = useRef();
  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });
  const hasData = data && data.length > 0;
  return (
    <dialog
      ref={dialog}
      className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] p-3 rounded-md overflow-auto bg-blue-200 shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-md"
    >
      {hasData ? (
        <ul className="flex flex-col gap-2">
        {data.map((element) => (
          <li key={element.noteId}>
            <button onClick={() => onSelect(element.noteId)} className="hover:bg-yellow-100 w-full rounded-md outline-none cursor-pointer py-2 flex items-center justify-between px-16 gap-40">
              <span className="font-semibold uppercase">{element.title}</span>
              <span className="font-semibold italic">{element.date}</span>
            </button>
          </li>
        ))}
      </ul>
      ) : (
        <h1 className="text-center font-bold text-2xl">Nothing Found!</h1>
      )}
      
      <form method="dialog" className="flex justify-end pt-10 pb-2 px-10">
        <button className="block py-2 px-10 cursor-pointer bg-blue-300 rounded-md hover:bg-blue-400 font-semibold">
          Okay
        </button>
      </form>
    </dialog>
  );
});

export default ResultModal;
