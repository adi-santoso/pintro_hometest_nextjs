
export default function Tabs() {
    return (
        <div className="flex font-bold text-sm/4 overflow-x-auto shadow-[inset_0_-1px_0_0_#9F9D9DFF]">
            <div className="px-8 py-4 text-sky-700 border-b-4 cursor-pointer hover:bg-gray-200 ">Reminder</div>
            <div className="px-8 py-4 flex gap-2 cursor-pointer hover:bg-gray-200">
                Update
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white">3</span>
            </div>
        </div>
    );
}