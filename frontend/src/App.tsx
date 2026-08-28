import { useEffect, useState } from "react";
import './App.css'

interface EventLog {
	id: string;
	ip: string;
	path: string;
	method: string;
	userAgent: string;
	timestamp: number;
}

interface EventsResponse {
	events: EventLog[];
	nextCursor: string | null;
}


function App() {
  
  const [events, setEvents] = useState<EventLog[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
	fetch("/api/events")
		.then((response) => response.json())
		.then((data: EventsResponse) => {
			setEvents(data.events);
			setLoading(false);
		});
}, []);

if (loading) {
	return <p>Loading events...</p>;
}

  return (
	<div>
		<h1>EdgeShield Dashboard</h1>

		<table>
	<thead>
		<tr>
			<th>Method</th>
			<th>Path</th>
			<th>IP Address</th>
			<th>User Agent</th>
			<th>Timestamp</th>
		</tr>
	</thead>

	<tbody>
		{events.map((event) => (
			<tr key={event.id}>
				<td>{event.method}</td>
				<td>{event.path}</td>
				<td>{event.ip}</td>
				<td>{event.userAgent}</td>
				<td>
					{new Date(event.timestamp * 1000).toLocaleString()}
				</td>
			</tr>
		))}
	</tbody>
</table>
	</div>
);
}

export default App
