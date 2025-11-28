import React from "react";

const EventModal = ({ event, onClose }) => {
  if (!event) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2>{event.title}</h2>
        <p><strong>Date:</strong> {event.date}</p>
        <p><strong>Description:</strong> {event.description}</p>
        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default EventModal;
