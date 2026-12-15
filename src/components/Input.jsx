function Input({ labelCaption, isTextArea, inputType, ref }) {
  return (
    <p className="flex flex-col gap-2 w-180">
      <label className="uppercase font-bold text-2xl text-gray-700">
        {labelCaption}
      </label>
      {isTextArea ? (
        <textarea ref={ref} className="block py-3 px-8 bg-blue-100 border-none outline-none h-44 rounded-md" />
      ) : (
        <input
          ref={ref}
          type={inputType}
          className="block py-3 px-8 bg-blue-100 border-none outline-none rounded-md"
        />
      )}
    </p>
  );
}

export default Input;
