import { useEffect, useState, useRef } from "react";
import { fetchSessions, fetchSessionDetails } from "../../api/api";
import { Link } from "react-router-dom";

const SessionList = () => {
  const [sessions, setSessions] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalSessions, setTotalSessions] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  const searchRef = useRef(null);
  const sessionsPerPage = 20;

  // --- Load sessions for pagination ---
  const loadSessions = async (page) => {
    const offset = (page - 1) * sessionsPerPage;
    try {
      const data = await fetchSessions(sessionsPerPage, offset);
      setSessions(data.sessions);
      setTotalSessions(data.total);
    } catch (err) {
      console.error("Failed to fetch sessions:", err);
      setSessions([]);
      setTotalSessions(0);
    }
  };

  useEffect(() => {
    if (!isSearching) {
      loadSessions(currentPage);
    }
  }, [currentPage, isSearching]);

  // --- Search handler with debounce ---
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setCurrentPage(1);

    if (searchRef.current) clearTimeout(searchRef.current);

    searchRef.current = setTimeout(async () => {
      setSearch(value);

      if (value.trim() === "") {
        setIsSearching(false);
        loadSessions(1);
      } else {
        setIsSearching(true);
        try {
          const data = await fetchSessionDetails(value);
          setSessions(data.session ? [data.session] : []);
          setTotalSessions(data.session ? 1 : 0);
        } catch (err) {
          console.error("Search error:", err);
          setSessions([]);
          setTotalSessions(0);
        }
      }
    }, 400); // debounce 400ms
  };

  const totalPages = Math.ceil(totalSessions / sessionsPerPage);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-semibold mb-8 text-gray-800 border-b pb-2">
        Welcome to the Replay Player
      </h1>

      <input
        type="text"
        placeholder="Search by Session ID..."
        className="mb-6 p-3 border border-gray-300 rounded-lg w-full md:w-1/3 
             focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
        onChange={handleSearchChange}
        value={search}
      />

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 shadow-sm">
          <thead className="bg-gray-100 text-gray-700 border-b">
            <tr>
              <th className="px-5 py-2 text-left">Session ID</th>
              <th className="px-5 py-2 text-left">Start Time</th>
              <th className="px-5 py-2 text-left">Event Count</th>
              <th className="px-5 py-2 text-left">Device</th>
              <th className="px-5 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sessions.length > 0 ? (
              sessions.map((s) => (
                <tr
                  key={s._id}
                  className="bg-white border-b hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-2 text-gray-800 font-medium">
                    {s._id}
                  </td>
                  <td className="px-4 py-2 text-gray-600">
                    {new Date(s.start_time).toLocaleString()}
                  </td>
                  <td className="px-4 py-2 text-gray-700">{s.event_count}</td>
                  <td className="px-4 py-2 text-gray-700">
                    {s?.device_info?.platform || "N/A"}
                  </td>
                  <td className="px-4 py-2">
                    <Link
                      to={`/replay/${s._id}`}
                      className="px-3 py-1 bg-green-600 hover:bg-blue-700 text-white text-sm rounded-md transition"
                    >
                      Replay
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center p-4 text-gray-500">
                  No sessions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination only when not searching */}
      {!isSearching && totalPages > 1 && (
        <div className="flex justify-center mt-4 space-x-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            className="
  px-4 py-2 rounded-lg 
  bg-white border border-gray-300 
  text-gray-700 hover:bg-gray-100 
  disabled:opacity-40 shadow-sm
"
          >
            Prev
          </button>

          <span className="px-3 py-1 rounded bg-blue-300 text-gray-900 font-semibold border border-gray-300">
            {currentPage} / {totalPages}
          </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className="
  px-4 py-2 rounded-lg 
  bg-white border border-gray-300 
  text-gray-700 hover:bg-gray-100 
  disabled:opacity-40 shadow-sm
"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default SessionList;
