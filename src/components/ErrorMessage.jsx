import { forwardRef, useImperativeHandle, useRef } from "react";

const ErrorMessage = forwardRef(function ErrorMessage({}, ref) {
  const dialog = useRef();
  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });
  return (
    <dialog
      ref={dialog}
      className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md p-0  rounded-2xl overflow-hidden bg-white shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-md"
    >
      <div className="bg-red-500 px-6 py-4">
        <h2 className="text-white text-lg font-semibold">
          Opps...! Something went wrong!
        </h2>
      </div>
      <div className="px-6 py-5">
        <p className="text-gray-600 text-sm leading-relaxed">
          Please, ensure that you entered a valid data for every input field!
        </p>
      </div>
      <form method="dialog" className="px-6 pb-5 flex justify-end">
        <button
          className="
        px-5 py-2 rounded-lg
        bg-red-500 text-white font-medium
        hover:bg-red-600 active:scale-95
        transition-all duration-200
      "
        >
          Okay
        </button>
      </form>
    </dialog>
  );
});

export default ErrorMessage;
