import { useState ,useEffect } from "react"

type EventData = {
  id?: number; // create karte time nahi hota, response mein aata hai
  title: string;
  description: string;
  date: string; // ISO string
  location: string;
  priceCents: number;
  status: "DRAFT" | "PUBLISHED";
};

const ShowEvents = () => {
    const [events, setEvents] = useState<EventData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch("http://localhost:8000/events/getAllEvents", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (!response.ok) throw new Error(`Status ${response.status}`);

                const data = await response.json();
                setEvents(data.events);
            } catch (err) {
                console.error(err);
                setError("Events load nahi ho paaye");
            } finally {
                setLoading(false);
            }
        };
        fetchEvents();
    }, []);

    return (
        <main className="min-h-screen bg-white px-4 py-10">
            <div className="mx-auto max-w-2xl">
                <h1 className="mb-6 text-xl font-semibold text-gray-900">Events</h1>

                {loading && <p className="text-sm text-gray-500">Loading...</p>}
                {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                {!loading && !error && events.length === 0 && (
                    <p className="text-sm text-gray-500">No events yet</p>
                )}

                <ul className="divide-y divide-gray-100">
                    {events.map((event) => (
                        <li key={event.id} className="flex justify-between gap-4 py-5">
                            <div>
                                <h2 className="font-medium text-gray-900">{event.title}</h2>
                                <p className="mt-1 text-sm text-gray-600">{event.description}</p>
                                <p className="mt-2 text-xs text-gray-400">
                                    {new Date(event.date).toLocaleDateString("en-IN", {
                                        day: "numeric",
                                        month: "short",
                                        year: "numeric",
                                    })}
                                    {" · "}
                                    {event.location}
                                </p>
                            </div>
                            <p className="shrink-0 text-sm font-medium text-gray-900">
                                ₹{(event.priceCents / 100).toLocaleString("en-IN")}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    );
};

export default ShowEvents;