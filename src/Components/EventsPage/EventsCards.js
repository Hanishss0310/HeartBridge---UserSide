import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { FaPlus } from "react-icons/fa6";

function EventsCards() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001/events") // Adjust if your backend is hosted elsewhere
      .then((response) => {
        setEvents(response.data);
      })
      .catch((error) => {
        console.error("Error fetching events:", error);
      });
  }, []);

  return (
    <div className="mt-16 pl-28 font-serif flex gap-24 flex-wrap">
      {events.length > 0 ? (
        events.map((event) => (
          <div key={event._id} className="w-[350px]">
            <img src={`http://localhost:3001${event.imageUrl}`} alt="event" className="h-[250px] w-[350px]" />
            <p className="text-[30px] font-light pt-3">{event.title}</p>
            <p className="text-gray-500 opacity-75 pt-5">{event.description}</p>
            <hr className="opacity-30 border-black mt-5" />
            <p className="text-[18px] pt-5">Date, Time and Location</p>
            <p className="text-gray-500 opacity-75 pt-5">{event.dateTime}</p>
            <p className="text-gray-500 opacity-75 pt-5">{event.address}</p>

            <div className="flex items-center pt-5">
              <p className="text-gray-500 opacity-75">View Location</p>
              <Link to={event.locationUrl} className="ml-6">
                <FaPlus />
              </Link>
            </div>
          </div>
        ))
      ) : (
        <p className="text-gray-500">No events available</p>
      )}
    </div>
  );
}

export default EventsCards;
