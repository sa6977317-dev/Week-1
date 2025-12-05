import { useEffect, useState } from "react";
import "./index.css";

const Index = () => {
  // ========= LOCAL STATE FOR DATA COMING FROM API ==========
  const [records, setRecords] = useState([]);

  // ========= FETCH DATA WHEN PAGE LOADS ==========
  useEffect(() => {
    const loadUsers = async () => {
      try {
        const req = await fetch(`${import.meta.env.VITE_BACKEND_URL}health`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        if (!req.ok) {
          console.error("Request failed:", req.status);
          return;
        }

        const out = await req.json();
        setRecords(out.message);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };

    loadUsers();
  }, []);

  return (
    <main className="min-h-screen bg-white">
      {/* ================= TOP BAR ================= */}
      <header className="h-[70px] bg-blue-500 flex items-center justify-center px-5">
        <h2 className="text-[1.4rem] font-semibold text-white">
          Built By Saif Ali
        </h2>
      </header>

      {/* ================= FORM + DATA WRAPPER ================= */}
      <section className="w-full max-w-4xl min-h-[495px] mx-auto mt-5 ">
        {/* ========== USERS LIST ========== */}
        <div>
          <h3 className="text-2xl font-bold mb-4 text-gray-800">All Users</h3>

          <div className="space-y-4">
            {records.map((entry, index) => (
              <div
                key={index}
                className="border border-gray-200 bg-white shadow-md rounded-xl px-4 py-3 hover:shadow-lg transition-all"
              >
                <h4 className="text-lg font-semibold text-blue-400">
                  {entry.name}
                </h4>
                <p className="text-gray-600 mt-1">{entry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="h-[70px] bg-blue-500 text-white flex items-center px-5 mt-6">
        <p className="text-[1.4rem] font-semibold">Built By Saif Ali</p>
      </footer>
    </main>
  );
};

export default Index;
