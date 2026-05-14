"use client";

import { useState, useEffect } from "react";
import { Booking } from "@/types/booking";

export default function BookingPage() {
  const [date, setDate] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);

  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // FETCH BOOKINGS
  async function fetchBookings(selectedDate: string) {
    setLoading(true);

    try {
      const res = await fetch(
        `/api/bookings?date=${selectedDate}`,
          {
                credentials: "include"
            }

      );

      const data = await res.json();
      setBookings(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  // EFFECT
  useEffect(() => {
    if (!date) return;

    (async () => {
      await fetchBookings(date);
    })();
  }, [date]);

  // CREATE BOOKING
  async function createBooking() {
    if (!date || !startTime || !endTime) return;

    if (endTime <= startTime) {
      alert("End time must be after start time");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          startTime: `${date}T${startTime}:00`,
          endTime: `${date}T${endTime}:00`
        })
      });

      const data = await res.json();

      if (data.status === "confirmed") {
        await fetchBookings(date);

        setStartTime("");
        setEndTime("");
      } else {
        alert(
          `Conflict. Try ${new Date(
            data.suggestion.start
          ).toLocaleTimeString()}`
        );
      }
    } catch (error) {
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  }

  // CANCEL BOOKING
  async function cancelBooking(id: string) {
    try {
      await fetch(`/api/bookings/${id}`, {
        method: "DELETE"
      });

      await fetchBookings(date);
    } catch (error) {
      console.error(error);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", {
      method: "POST"
    });

    window.location.href = "/login";
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* HEADER */}
      <div className="border-b border-slate-800 bg-slate-900/70 backdrop-blur">
        <div className="max-w-5xl mx-auto px-6 py-5 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">
              Room Booking
            </h1>

            <p className="text-slate-400 text-sm">
              Smart scheduling system
            </p>
          </div>

          <button onClick={handleLogout} className="bg-red-500/20 text-red-400 px-4 py-2 rounded-lg hover:bg-red-500/30 transition">
            Logout
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-5xl mx-auto px-6 py-8 grid md:grid-cols-3 gap-6">

        {/* LEFT PANEL */}
        <div className="md:col-span-1">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">

            <div>
              <h2 className="text-lg font-semibold">
                Create Booking
              </h2>

              <p className="text-slate-400 text-sm">
                Select a date and reserve a slot
              </p>
            </div>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 outline-none focus:border-indigo-500"
            />

            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 outline-none focus:border-indigo-500"
            />

            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 outline-none focus:border-indigo-500"
            />

            <button
              onClick={createBooking}
              disabled={submitting}
              className="w-full bg-indigo-500 hover:bg-indigo-400 transition rounded-xl p-3 font-medium disabled:opacity-50"
            >
              {submitting
                ? "Booking..."
                : "Book Room"}
            </button>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="md:col-span-2">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">

            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold">
                  Bookings
                </h2>

                <p className="text-slate-400 text-sm">
                  {date || "Select a date"}
                </p>
              </div>

              <div className="text-xs px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300">
                {bookings?.length} bookings
              </div>
            </div>

            {loading && (
              <p className="text-slate-400">
                Loading bookings...
              </p>
            )}

            {!loading &&
              bookings.length === 0 && (
                <div className="border border-dashed border-slate-700 rounded-xl p-10 text-center text-slate-500">
                  No bookings found
                </div>
              )}

            <div className="space-y-3">
              {bookings?.map((b) => (
                <div
                  key={b.id}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-center justify-between hover:border-indigo-500/40 transition"
                >
                  <div>
                    <p className="font-medium">
                      {new Date(
                        b.startTime
                      ).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                      {" - "}
                      {new Date(
                        b.endTime
                      ).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                    </p>

                    <p className="text-slate-500 text-sm">
                      Reserved Room Slot
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      cancelBooking(b.id)
                    }
                    className="bg-red-500/10 hover:bg-red-500/20 text-red-400 px-4 py-2 rounded-lg transition"
                  >
                    Cancel
                  </button>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}