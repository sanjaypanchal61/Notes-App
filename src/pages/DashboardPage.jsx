import useNotes from "../hooks/useNotes";
import { useNavigate } from "react-router-dom";

const DashboardPage = () => {
  const { notes } = useNotes();
  const navigate = useNavigate();

  // calculations
  const totalNotes = notes.length;
  const pinnedNotes = notes.filter(n => n.pinned).length;
  const studyNotes = notes.filter(n => n.tag === "Study").length;
  const workNotes = notes.filter(n => n.tag === "Work").length;
  const personalNotes = notes.filter(n => n.tag === "Personal").length;


  // sort by latest
  const sortedByTime = [...notes].sort((a, b) => {
    return b.createdAt?.seconds - a.createdAt?.seconds;
  });

  // last activity
  const lastActivity = sortedByTime[0];

  // time formatter
  const formatTime = (timestamp) => {
    if (!timestamp) return "No time";

    const date = new Date(timestamp.seconds * 1000);
    return date.toLocaleString();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">📊 Dashboard</h1>

        <button
          onClick={() => navigate("/notes")}
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
        >
          ← Back to Notes
        </button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="bg-red-500 text-white p-5 rounded-xl shadow-lg">
          <h2>Personal Notes</h2>
          <p className="text-3xl font-bold">{workNotes}</p>
        </div>

        <div className="bg-purple-500 text-white p-5 rounded-xl shadow-lg">
          <h2>Work Notes</h2>
          <p className="text-3xl font-bold">{workNotes}</p>
        </div>

        <div className="bg-green-500 text-white p-5 rounded-xl shadow-lg">
          <h2>Study Notes</h2>
          <p className="text-3xl font-bold">{studyNotes}</p>
        </div>

          <div className="bg-blue-500 text-white p-5 rounded-xl shadow-lg">
            <h2>Total Notes</h2>
            <p className="text-3xl font-bold">{totalNotes}</p>
          </div>

          <div className="bg-yellow-500 text-white p-5 rounded-xl shadow-lg">
            <h2>Pinned Notes</h2>
            <p className="text-3xl font-bold">{pinnedNotes}</p>
          </div>

      </div>

      {/* 🆕 Last Activity */}
      <div className="mt-8 bg-white p-5 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-3">⚡ Last Activity</h2>

        {lastActivity ? (
          <div>
            <p><b>Note:</b> {lastActivity.text}</p>
            <p className="text-sm text-gray-500">
              {formatTime(lastActivity.createdAt)}
            </p>
          </div>
        ) : (
          <p>No activity yet</p>
        )}
      </div>

      {/* 🆕 Recent Notes */}
      <div className="mt-8 bg-white p-5 rounded-xl shadow">

        <h2 className="text-xl font-semibold mb-4">📝 Recent Notes</h2>

        {sortedByTime.slice(0, 5).map(n => (
          <div key={n.id} className="border-b py-2 flex justify-between">

            <div>
              <p>{n.text.slice(0, 40)}...</p>
              <p className="text-xs text-gray-500">
                {formatTime(n.createdAt)}
              </p>
            </div>

            <span className="text-sm text-gray-500">{n.tag}</span>
          </div>
        ))}

      </div>

    </div>
  );
};

export default DashboardPage;