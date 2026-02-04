"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [email, setEmail] = useState("");

  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 6;

 
  useEffect(() => {
    const load = async () => {
      const res = await fetch("/api/events");
      const data = await res.json();
      setEvents(data);
      setLoading(false);
    };

    load();
    const interval = setInterval(load, 3000);
    return () => clearInterval(interval);
  }, []);

  
  useEffect(() => {
    setPage(1);
  }, [query]);

  const filteredEvents = events.filter(e =>
    (e.title || "").toLowerCase().includes(query.toLowerCase())
  );

  const paginatedEvents = filteredEvents.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  if (loading) {
    return (
      <div className="p-8 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">
          Sydney Events
        </h1>
        <p className="text-gray-500">Loading events...</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">
        Sydney Events
      </h1>

    
      <input
        type="text"
        placeholder="Search events..."
        value={query}
        onChange={e => setQuery(e.target.value)}
        className="border p-2 rounded w-full mb-6"
      />

    
      {filteredEvents.length === 0 && (
        <p className="text-gray-500">
          No approved events available yet.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {paginatedEvents.map(event => (
          <div
            key={event._id}
            className="rounded-2xl border bg-white shadow-sm hover:shadow-md transition overflow-hidden"
          >
            {event.imageUrl && (
              <div className="relative">
                <img
                  src={event.imageUrl}
                  className="h-48 w-full object-cover"
                  alt={event.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            )}

            <div className="p-5 space-y-2">
             
              <span
                className={
                  event.status === "new"
                    ? "inline-block text-xs px-2 py-1 rounded bg-green-100 text-green-700"
                    : event.status === "updated"
                    ? "inline-block text-xs px-2 py-1 rounded bg-yellow-100 text-yellow-700"
                    : event.status === "inactive"
                    ? "inline-block text-xs px-2 py-1 rounded bg-gray-200 text-gray-600"
                    : "inline-block text-xs px-2 py-1 rounded bg-blue-100 text-blue-700"
                }
              >
                {event.status}
              </span>

              <h2 className="text-lg font-semibold leading-snug">
                {event.title}
              </h2>

              <p className="text-sm text-gray-500">
                {event.datetime || "TBA"} ·{" "}
                {event.venueName || "Sydney"}
              </p>

              <p className="text-sm text-gray-700 line-clamp-3">
                {event.aiSummary || "No description available"}
              </p>

              <div className="flex items-center justify-between pt-3">
                <span className="text-xs text-gray-400">
                  Source: {event.sourceName}
                </span>

                <button
                  onClick={() => setSelectedEvent(event)}
                  className="text-sm font-medium text-blue-600 hover:underline cursor-pointer"
                >
                  GET TICKETS →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

   
      {filteredEvents.length > pageSize && (
        <div className="flex justify-center gap-4 mt-6">
          <button
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
            className="px-3 py-1 border rounded cursor-pointer disabled:opacity-40"
          >
            Prev
          </button>

          <span>Page {page}</span>

          <button
            disabled={page * pageSize >= filteredEvents.length}
            onClick={() => setPage(p => p + 1)}
            className="px-3 py-1 border rounded cursor-pointer disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}

   
      {selectedEvent && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 w-96">
            <h2 className="font-semibold mb-2">
              Get tickets for:
            </h2>
            <p className="text-sm mb-4">
              {selectedEvent.title}
            </p>

            <input
              type="email"
              placeholder="Your email"
              className="border w-full p-2 rounded mb-4"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setSelectedEvent(null)}
                className="text-sm"
              >
                Cancel
              </button>

              <button
                onClick={async () => {
                  await fetch("/api/leads", {
                    method: "POST",
                    body: JSON.stringify({
                      email,
                      eventId: selectedEvent._id
                    })
                  });

                  window.open(selectedEvent.originalUrl);
                  setSelectedEvent(null);
                  setEmail("");
                }}
                className="bg-blue-600 text-white px-4 py-2 rounded text-sm"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
