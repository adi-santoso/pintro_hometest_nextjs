
export const ButtonFilter = () => {
  return (
    <button className="p-2 relative border border-sky-600 rounded-lg hover:bg-sky-100 cursor-pointer text-sm font-semibold">
      Follow Up
      <span className="absolute right-[-3px] top-[-3px] flex h-2 min-w-2 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white"></span>
    </button>
  )
}