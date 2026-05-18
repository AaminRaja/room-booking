"use client";

import { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import { Booking } from "@/types/booking";

export default function BookingPage() {
  const [date, setDate] = useState<string>("");
  const [startTime, setStartTime] = useState<string>("");
  const [endTime, setEndTime] = useState<string>("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [currentUserId, setCurrentUserId] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // FETCH BOOKINGS
  async function fetchBookings() {
    if (!date) return;

    setLoading(true);

    try {
      const res = await fetch(`/api/bookings?date=${date}`);

      const data = await res.json();

      setBookings(Array.isArray(data.bookings) ? data.bookings : []);

      setCurrentUserId(data.currentUserId || "");
    } catch (error) {
      console.error(error);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }

  // LOAD BOOKINGS
  useEffect(() => {
    fetchBookings();
  }, [date]);

  // CREATE BOOKING
  async function createBooking() {
    if (!date || !startTime || !endTime) {
      alert("Please select date and time");

      return;
    }

    const now = new Date();

    const startDateTime = new Date(`${date}T${startTime}:00`);

    const endDateTime = new Date(`${date}T${endTime}:00`);

    // PAST TIME CHECK
    if (startDateTime <= now) {
      alert("Start time must be in future");

      return;
    }

    if (endDateTime <= now) {
      alert("End time already passed");

      return;
    }

    // END BEFORE START
    if (endDateTime <= startDateTime) {
      alert("End time must be after start time");

      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          startTime: startDateTime.toISOString(),

          endTime: endDateTime.toISOString(),
        }),
      });

      const data = await res.json();

      if (data.status === "confirmed") {
        await fetchBookings();

        setStartTime("");
        setEndTime("");
      } else {
        alert(
          `Conflict. Try ${new Date(
            data.suggestion.start,
          ).toLocaleTimeString()}`,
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
        method: "DELETE",
      });

      await fetchBookings();
    } catch (error) {
      console.error(error);
    }
  }

  console.log("bboo", bookings);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* HEADER */}
      <div className="border-b border-slate-800 bg-slate-900/70 backdrop-blur">
        <div className="max-w-5xl mx-auto px-6 py-5 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Room Booking</h1>

            <p className="text-slate-400 text-sm">Smart scheduling system</p>
          </div>

          <button
            className="bg-red-500/20 text-red-400 px-4 py-2 rounded-lg hover:bg-red-500/30 transition"
            onClick={async () => {
              await fetch("/api/auth/logout", {
                method: "POST",
              });

              window.location.href = "/login";
            }}
          >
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
              <h2 className="text-lg font-semibold">Create Booking</h2>

              <p className="text-slate-400 text-sm">
                Select a date and reserve a slot
              </p>
            </div>

            {/* DATE PICKER */}
            <div>
              <label className="text-sm text-slate-400 block mb-2">Date</label>

              <DatePicker
                selected={date ? new Date(date) : null}
                onChange={(selectedDate: Date | null) => {
                  if (!selectedDate) {
                    setDate("");
                    return;
                  }

                  const year = selectedDate.getFullYear();

                  const month = String(selectedDate.getMonth() + 1).padStart(
                    2,
                    "0",
                  );

                  const day = String(selectedDate.getDate()).padStart(2, "0");

                  setDate(`${year}-${month}-${day}`);
                }}
                minDate={new Date()}
                dateFormat="yyyy-MM-dd"
                placeholderText="Select date"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 outline-none focus:border-indigo-500"
              />
            </div>

            {/* START TIME */}
            <div>
              <label className="text-sm text-slate-400 block mb-2">
                Start Time
              </label>

              <DatePicker
                selected={
                  startTime ? new Date(`${date}T${startTime}:00`) : null
                }
                onChange={(selectedTime: Date | null) => {
                  if (!selectedTime) {
                    setStartTime("");
                    return;
                  }

                  const hours = String(selectedTime.getHours()).padStart(
                    2,
                    "0",
                  );

                  const minutes = String(selectedTime.getMinutes()).padStart(
                    2,
                    "0",
                  );

                  setStartTime(`${hours}:${minutes}`);
                }}
                showTimeSelect
                showTimeSelectOnly
                timeIntervals={5}
                timeCaption="Start"
                dateFormat="HH:mm"
                minTime={
                  date === new Date().toISOString().split("T")[0]
                    ? new Date()
                    : new Date(0, 0, 0, 0, 0)
                }
                maxTime={new Date(0, 0, 0, 23, 59)}
                placeholderText="Select start time"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 outline-none focus:border-indigo-500"
              />
            </div>

            {/* END TIME */}
            <div>
              <label className="text-sm text-slate-400 block mb-2">
                End Time
              </label>

              <DatePicker
                selected={endTime ? new Date(`${date}T${endTime}:00`) : null}
                onChange={(selectedTime: Date | null) => {
                  if (!selectedTime) {
                    setEndTime("");
                    return;
                  }

                  const hours = String(selectedTime.getHours()).padStart(
                    2,
                    "0",
                  );

                  const minutes = String(selectedTime.getMinutes()).padStart(
                    2,
                    "0",
                  );

                  setEndTime(`${hours}:${minutes}`);
                }}
                showTimeSelect
                showTimeSelectOnly
                timeIntervals={5}
                timeCaption="End"
                dateFormat="HH:mm"
                minTime={
                  startTime
                    ? new Date(`${date}T${startTime}:00`)
                    : new Date(0, 0, 0, 0, 0)
                }
                maxTime={new Date(0, 0, 0, 23, 59)}
                placeholderText="Select end time"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 outline-none focus:border-indigo-500"
              />
            </div>

            {/* BUTTON */}
            <button
              onClick={createBooking}
              disabled={submitting}
              className="w-full bg-indigo-500 hover:bg-indigo-400 transition rounded-xl p-3 font-medium disabled:opacity-50"
            >
              {submitting ? "Booking..." : "Book Room"}
            </button>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="md:col-span-2">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold">Bookings</h2>

                <p className="text-slate-400 text-sm">
                  {date || "Select a date"}
                </p>
              </div>

              <div className="text-xs px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300">
                {bookings.length} bookings
              </div>
            </div>

            {loading && <p className="text-slate-400">Loading bookings...</p>}

            {!loading && bookings.length === 0 && (
              <div className="border border-dashed border-slate-700 rounded-xl p-10 text-center text-slate-500">
                No bookings found
              </div>
            )}

            <div className="space-y-3">
              {bookings.map((b) => (
                <div
                  key={b.id}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-center justify-between hover:border-indigo-500/40 transition"
                >
                  <div>
                    <p className="font-medium">
                      {new Date(b.startTime).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}

                      {" - "}

                      {new Date(b.endTime).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>

                    <p className="text-slate-500 text-sm">
                      Booked by{" "}
                      <span className="text-indigo-300">{b.user.username}</span>
                    </p>
                  </div>

                  {b.userId === currentUserId &&
                    new Date(b.endTime) > new Date() && (
                      <button
                        onClick={() => cancelBooking(b.id)}
                        className="bg-red-500/10 hover:bg-red-500/20 text-red-400 px-4 py-2 rounded-lg transition"
                      >
                        Cancel
                      </button>
                    )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
