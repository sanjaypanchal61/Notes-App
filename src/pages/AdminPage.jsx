import { useEffect, useState } from "react";
import useNotes from "../hooks/useNotes";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase/firebaseConfig";
import { collection, getDocs } from "firebase/firestore";

const AdminPage = () => {
  const { notes } = useNotes();
  const navigate = useNavigate();

  const [usersData, setUsersData] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const data = await getDocs(collection(db, "users"));
      const result = data.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setUsersData(result);
    };
    fetchUsers();
  }, []);

  const formatDateTime = (timestamp) => {
    if (!timestamp) return "No data";
    const date = new Date(timestamp.seconds * 1000);
    return date.toLocaleString();
  };

  const timeAgo = (timestamp) => {
    if (!timestamp) return "";
    const now = new Date();
    const past = new Date(timestamp.seconds * 1000);
    const diff = Math.floor((now - past) / 1000);

    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hr ago`;
    return `${Math.floor(diff / 86400)} day ago`;
  };

  const getUserName = (uid) => {
    const user = usersData.find(u => u.id === uid);
    return user ? user.name : "Unknown";
  };

  const notesPerUser = usersData.map(u => ({
    name: u.name,
    count: notes.filter(n => n.userId === u.id).length
  }));

  const maxNotes = Math.max(...notesPerUser.map(u => u.count), 1);

  const tagData = [
    { name: "Study", count: notes.filter(n => n.tag === "Study").length },
    { name: "Work", count: notes.filter(n => n.tag === "Work").length },
    { name: "Personal", count: notes.filter(n => n.tag === "Personal").length },
    { name: "Default", count: notes.filter(n => !n.tag || n.tag === "Default").length },
  ];

  const totalNotes = notes.length || 1;

  const sortedNotes = [...notes].sort(
    (a, b) => b.createdAt?.seconds - a.createdAt?.seconds
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">📊 Admin Dashboard</h1>
        <button
          onClick={() => navigate("/notes")}
          className="bg-gray-800 text-white px-4 py-2 rounded"
        >
          ← Back
        </button>
      </div>

      {/* Total Users */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <h2 className="text-lg font-semibold">
          👥 Total Users: {usersData.length}
        </h2>
      </div>

      {/* Users List */}
      <div className="bg-white p-5 rounded shadow mb-8">
        <h2 className="text-lg font-semibold mb-4">👥 Users Details</h2>

        {usersData.map((u) => (
          <div key={u.id} className="flex justify-between border p-3 rounded mb-2">
            <div>
              <p className="font-semibold">{u.name}</p>
              <p className="text-sm text-gray-600">{u.email}</p>
            </div>

            <div className="text-sm text-gray-500 text-right">
              <p>📅 {formatDateTime(u.createdAt)}</p>
              <p>⏱ {timeAgo(u.createdAt)}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Bar Chart */}
      <div className="bg-white p-5 rounded shadow mb-8">
        <h2 className="font-semibold mb-6 text-lg">📊 Notes per User</h2>

        <div className="flex items-end gap-6 h-52 px-4">
          {notesPerUser.map((u, i) => {
            const colors = ["bg-blue-500","bg-green-500","bg-purple-500","bg-orange-500","bg-pink-500"];

            return (
              <div key={i} className="flex flex-col items-center w-full">
                <span className="text-sm font-semibold mb-1">{u.count}</span>

                <div className="h-40 w-10 bg-gray-200 rounded flex items-end">
                  <div
                    className={`w-full ${colors[i % colors.length]} rounded`}
                    style={{ height: `${(u.count / maxNotes) * 100}%` }}
                  />
                </div>

                <p className="text-xs mt-2">{u.name}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tag Distribution */}
      <div className="bg-white p-5 rounded shadow mb-8">
        <h2 className="font-semibold mb-4">🥧 Notes by Tag</h2>

        {tagData.map((tag, i) => {
          const percent = Math.round((tag.count / totalNotes) * 100);

          return (
            <div key={i} className="mb-3">
              <div className="flex justify-between text-sm">
                <span>{tag.name}</span>
                <span>{percent}%</span>
              </div>

              <div className="w-full bg-gray-200 h-3 rounded">
                <div className="bg-gray-700 h-3 rounded" style={{ width: `${percent}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* 🔥 ALL NOTES */}
      <div className="bg-white p-5 rounded shadow">
        <h2 className="text-lg font-semibold mb-4">📝 All Notes</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sortedNotes.map(n => (
            <div key={n.id} className="border p-4 rounded">

              <p className="mb-2">{n.text}</p>

              <div className="text-sm text-gray-500 flex justify-between">
                <span>👤 {getUserName(n.userId)}</span>
                <span>⏱ {timeAgo(n.createdAt)}</span>
              </div>

              <p className="text-xs text-gray-400 mt-1">
                📅 {formatDateTime(n.createdAt)}
              </p>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default AdminPage;