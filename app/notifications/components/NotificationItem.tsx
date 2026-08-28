
export const NotificationItem = () => {
  return (
    <div className="flex gap-4 py-2  hover:bg-gray-100 cursor-pointer p-4">
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-800 text-xs font-semibold text-white">
        FT
      </span>
      <div className="flex flex-col gap-1">
        <span className="text-sm text-zinc-800 font-bold">Fernandez Thoriq</span>
        <span className="text-sm font-medium text-zinc-800">Enroll to Primary School for Year 1 - No Payment Yet</span>
        <span className="text-xs font-normal mt-2">Follow Up on <b>13 Apr 2025 (2 days ago)</b></span>
      </div>
    </div>
  )
}