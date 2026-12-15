function Button({ children, ...proxyprops }) {
  return (
    <button {...proxyprops} className="hover:bg-stone-900 hover:text-stone-50 block outline-none border-none py-4 px-8 mx-auto font-semibold text-xl rounded-sm cursor-pointer bg-stone-800 text-stone-300">
      {children}
    </button>
  );
}

export default Button;
