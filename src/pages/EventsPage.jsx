import React, { useState } from "react";
import EventCard from "../components/EventCard";
import EventModal from "../components/EventModal";
import { isAdmin } from "../auth";

const EventsPage = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const events = [
    { id: 1, title: "Tech Conference 2025", date: "12 Jan 2025", description: "A conference about modern technology and AI innovations." },
    { id: 2, title: "React Workshop", date: "20 Jan 2025", description: "Hands-on workshop on React + Vite development." },
  ];

  const handleCardClick = (event) => setSelectedEvent(event);
  const handleClose = () => setSelectedEvent(null);

  return (
    <div className="events-page">
      <h1>Upcoming Events</h1>
      <div className="events-grid">
        {events.map((event) => (
          <EventCard key={event.id} event={event} onClick={handleCardClick} />
        ))}
      </div>

      <EventModal event={selectedEvent} onClose={handleClose} />

      {isAdmin() && (
        <button className="admin-btn">Add New Event</button>
      )}
    </div>
  );
};

export default EventsPage;
