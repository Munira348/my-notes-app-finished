import Input from "./Input.jsx";
import ErrorMessage from "./ErrorMessage.jsx";
import { useRef } from "react";

function UserInput({ onCancel, onSave }) {
  const showError = useRef();

  const titleInput = useRef();
  const descriptionInput = useRef();
  const dateInput = useRef();
  function saveHandler() {
    const title = titleInput.current.value.trim().toLowerCase();
    const description = descriptionInput.current.value.trim();
    const dueDate = dateInput.current.value.trim();
    if (title === "" || description === "" || dueDate === "") {
      showError.current.open();
      return;
    }
    onSave({
      title: title,
      description: description,
      date: dueDate,
    });
  }
  return (
    <>
      <ErrorMessage ref={showError} />
      <main className="w-2/3 h-screen py-12 px-10 bg-yellow-100">
        <menu className="flex gap-4 justify-end items-center w-180 mb-8">
          <li>
            <button
              onClick={onCancel}
              className="block py-3 px-6 text-xl font-semibold cursor-pointer text-stone-600 hover:text-stone-950 hover:font-bold"
            >
              Cancel
            </button>
          </li>
          <li>
            <button
              onClick={saveHandler}
              className="block px-16 py-3 bg-stone-700 rounded-md text-xl font-semibold text-stone-100 cursor-pointer hover:bg-stone-950"
            >
              Save
            </button>
          </li>
        </menu>
        <Input ref={titleInput} labelCaption="Title" inputType="text" />
        <Input
          ref={descriptionInput}
          isTextArea={true}
          labelCaption="Description"
        />
        <Input ref={dateInput} labelCaption="Date" inputType="date" />
      </main>
    </>
  );
}

export default UserInput;
