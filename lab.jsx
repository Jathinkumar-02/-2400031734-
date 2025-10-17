// App.js
import React, { useState } from "react";

const CalendarWithEvents = () => {
  // Predefined events
  const events = [
    { date: "2025-10-05", title: "Team Meeting", description: "Monthly team sync-up meeting." },
    { date: "2025-10-10", title: "Project Deadline", description: "Final submission for project phase 1." },
    { date: "2025-10-17", title: "Workshop", description: "React JS hands-on workshop." },
  ];

  // State for selected date
  const [selectedDate, setSelectedDate] = useState(null);

  // Get current month and year
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  // Get number of days in the current month
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Format date (YYYY-MM-DD)
  const formatDate = (day) =>
    `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  // Filter events for selected date
  const filteredEvents = events.filter((event) => event.date === selectedDate);

  return (
    <div style={{ fontFamily: "Arial", textAlign: "center", marginTop: "20px" }}>
      <h2>
        {today.toLocaleString("default", { month: "long" })} {year}
      </h2>

      {/* Calendar Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "8px",
          maxWidth: "400px",
          margin: "auto",
        }}
      >
        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1;
          const dateStr = formatDate(day);
          const isSelected = selectedDate === dateStr;
          const hasEvent = events.some((e) => e.date === dateStr);

          return (
            <div
              key={day}
              onClick={() => setSelectedDate(dateStr)}
              style={{
                padding: "10px",
                borderRadius: "8px",
                cursor: "pointer",
                border: "1px solid #ccc",
                backgroundColor: isSelected
                  ? "#4caf50"
                  : hasEvent
                  ? "#e0f7fa"
                  : "#f5f5f5",
                color: isSelected ? "white" : "black",
              }}
            >
              {day}
            </div>
          );
        })}
      </div>

      {/* Event Details */}
      <div style={{ marginTop: "20px" }}>
        <h3>Events on {selectedDate || "Select a Date"}</h3>
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#f0f0f0",
                margin: "10px auto",
                padding: "10px",
                borderRadius: "8px",
                maxWidth: "400px",
                textAlign: "left",
              }}
            >
              <strong>{event.title}</strong>
              <p>{event.description}</p>
            </div>
          ))
        ) : selectedDate ? (
          <p>No events for this date.</p>
        ) : null}
      </div>
    </div>
  );
};

export default CalendarWithEvents;
