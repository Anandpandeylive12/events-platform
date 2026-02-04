"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import { useEffect, useState } from "react";


export default function Admin() {
  const { data: session } = useSession();

  const [events, setEvents] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [fetching, setFetching] = useState(false);

  

  const loadEvents = async () => {
    const res = await fetch("/api/admin/events");
    const data = await res.json();
    setEvents(data);
  };

  const loadStats = async () => {
    const res = await fetch("/api/admin/stats");
    const data = await res.json();
    setStats(data);
  };

  const refreshAll = async () => {
  try {
    await loadEvents();
    await loadStats();
    setLoading(false);
  } catch (err) {
    alert("Something went wrong. Check server logs.");
  }
};


  useEffect(() => {
    if (session) {
      refreshAll();
    }
  }, [session]);

  if (!session) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Admin Login</h1>
        <button
          onClick={() => signIn("google")}
          className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer"
        >
          Login with Google
        </button>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-600">
            Welcome, {session.user.email}
          </p>
        </div>
        <button onClick={() => signOut()} className="text-sm underline cursor-pointer">
          Logout
        </button>
      </div>

      
      <button
  onClick={async () => {
    setFetching(true);
    await fetch("/api/scrape/sydney");
    await refreshAll();
    setFetching(false);
  }}
  className="bg-black text-white px-4 py-2 rounded cursor-pointer mb-6"
>
  {fetching ? "Fetching..." : "Fetch from Sydney.com"}
</button>


   
      <div className="flex gap-3 mb-4 ">
        {["all", "new", "approved", "inactive"].map(s => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1 rounded text-sm cursor-pointer ${
              filter === s
                ? "bg-black text-white"
                : "bg-gray-200"
            }`}
          >
            {s.toUpperCase()}
          </button>
        ))}
      </div>

      {stats && (
        <div className="grid grid-cols-5 gap-4 mb-6">
          <Stat title="Total" value={stats.total} />
          <Stat title="Approved" value={stats.approved} />
          <Stat title="New" value={stats.new} />
          <Stat title="Inactive" value={stats.inactive} />
          <Stat title="Leads" value={stats.leads} />
        </div>
      )}

      {loading ? (
  <div className="grid grid-cols-3 gap-4">
    {[1, 2, 3].map(i => (
      <div
        key={i}
        className="h-48 bg-gray-200 animate-pulse rounded"
      />
    ))}
  </div>
) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border">Title</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Source</th>
              <th className="p-2 border">Publish</th>
              <th className="p-2 border">Visibility</th>
            </tr>
          </thead>
          <tbody>
            {events
              .filter(e => filter === "all" || e.status === filter)
              .map(e => (
                <tr key={e._id}>
                  <td className="p-2 border">{e.title}</td>
                  <td className="p-2 border">{e.status}</td>
                  <td className="p-2 border">{e.sourceName}</td>

                 
                  <td className="p-2 border">
                    {e.status === "approved" ? (
                      <button
                        onClick={async () => {
                          await fetch("/api/admin/approve", {
                            method: "POST",
                            body: JSON.stringify({
                              id: e._id,
                              status: "new"
                            })
                          });
                          refreshAll();
                        }}
                        className="text-red-600 hover:underline cursor-pointer"
                      >
                        Unapprove
                      </button>
                    ) : (
                      <button
                        onClick={async () => {
                          await fetch("/api/admin/approve", {
                            method: "POST",
                            body: JSON.stringify({
                              id: e._id,
                              status: "approved"
                            })
                          });
                          refreshAll();
                        }}
                        className="text-green-600 hover:underline cursor-pointer"
                      >
                        Approve
                      </button>
                    )}
                  </td>

                  
                  <td className="p-2 border">
                    {e.status === "inactive" ? (
                      <button
                        onClick={async () => {
                          await fetch("/api/admin/approve", {
                            method: "POST",
                            body: JSON.stringify({
                              id: e._id,
                              status: "new"
                            })
                          });
                          refreshAll();
                        }}
                        className="text-blue-600 hover:underline cursor-pointer"
                      >
                        Reactivate
                      </button>
                    ) : (
                      <button
                        onClick={async () => {
                          await fetch("/api/admin/approve", {
                            method: "POST",
                            body: JSON.stringify({
                              id: e._id,
                              status: "inactive"
                            })
                          });
                          refreshAll();
                        }}
                        className="text-gray-600 hover:underline cursor-pointer"
                      >
                        Inactivate
                      </button>
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function Stat({ title, value }) {
  return (
    <div className="p-4 border rounded">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}
