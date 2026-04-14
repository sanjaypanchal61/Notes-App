const DashboardCard = ({ notes }) => {

    // total notes
    const totalNotes = notes.length;

    // pinned notes
    const pinnedNotes = notes.filter(n => n.pinned).length;

    return (
        <div className="flex gap-2 mt-2">
            {/* Total Notes */}
            <div className="bg-blue-500 text-white p-2 rounded-lg shadow w-[10vw] h-10">
               <p className="">Total Notes:<span className="text-xl font-bold">{totalNotes}</span></p> 
            </div>

            {/* Pinned Notes */}
            <div className="bg-yellow-500 text-white p-1 rounded-lg shadow w-[10vw] h-10">
            <p className="">Pin Notes:<span className="text-xl font-bold">{pinnedNotes}</span></p> 
            </div>
        </div>
    );
};

export default DashboardCard;