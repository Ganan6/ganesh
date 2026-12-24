"use client";

import { useState } from "react";

type EventType = {
  date: string;
  title: string;
};

const events: EventType[] = [
  { date: "2026-06-01", title: "Ganapathi Homam" },
  { date: "2026-06-03", title: "Deepa Pooja" },
  { date: "2026-06-04", title: "Navagraha Homam & Oil Annointing" },
  { date: "2026-06-05", title: "Thravya Homam & Oil Annointing" },
  { date: "2026-06-06", title: "Thravya Homam & Oil Annointing" },
  { date: "2026-06-07", title: "Maha Kumbabishekam" },
  { date: "2026-05-31", title: "Last day of Yantra Pooja" },
  { date: "2026-04-17", title: "Yantra Pooja Begins" },
  { date: "2026-06-22", title: "Aani Uththaram" },
  { date: "2026-06-29", title: "Sathya Narayana Pooja" },
  { date: "2026-07-20", title: "Mandala Poorththi" },
  { date: "2026-07-21", title: "Mandala Poorththi" },
  { date: "2026-07-23", title: "Shanthi - Day before Grand Festival" },
  { date: "2026-07-24", title: "Flag Hoisting" },
  { date: "2026-07-25", title: "Dheepa Pooja\nLakshmi Ganapathy" },
  { date: "2026-07-26", title: "Shiva Pooja Ganapathy" },
  { date: "2026-07-27", title: "Mayuresha Ganapathy" },
  { date: "2026-07-28", title: "Bhakthamukthi Ganapathy" },
  { date: "2026-07-29", title: "Vasantha Utsavam" },
  { date: "2026-07-30", title: "Vettai Thiruvizha" },
  { date: "2026-07-31", title: "Sappara Thiruvizha" },
  { date: "2026-08-01", title: "Chariot Festival" },
  { date: "2026-08-02", title: "Theertha Utsavam" },
  { date: "2026-08-03", title: "Thirukalyanam\nHoly Wedding" },
  { date: "2026-08-04", title: "Bhairavar Festival" },
  { date: "2026-08-13", title: "Aadi Amavasa" },
  { date: "2026-08-14", title: "Aadi Pooram" },
  { date: "2026-08-21", title: "Varalakshmi Viratham" },
  { date: "2026-09-03", title: "Krishna Jeyanthi" },
  { date: "2026-09-14", title: "Vinayagar Chaturthi" },
  { date: "2026-09-19", title: "1st Purattasi Sani" },
  { date: "2026-09-26", title: "2nd Purattasi Sani" },
  { date: "2026-09-27", title: "Mahalaya Paksha Begins" },
  { date: "2026-10-03", title: "3rd Purattasi Sani" },
  { date: "2026-10-10", title: "4th Purattasi Sani & Mahalaya Amavasai" },
  { date: "2026-10-11", title: "Navaratri Begins" },
  { date: "2026-10-19", title: "Saraswathi Pooja" },
  { date: "2026-10-20", title: "Vijayadasami" },
  { date: "2026-10-20", title: "Kedara Gowri Viratham Begins" },
  { date: "2026-10-25", title: "Aippasi Pournami & Annabishekam" },
  { date: "2026-11-08", title: "Deepavali" },
  { date: "2026-11-08", title: "Kedara Gowri Viratham Ends" },
  { date: "2026-11-09", title: "Kandha Sasti Viratham Begins" },
  { date: "2026-11-15", title: "Kandha Sasti Soorasamharam" },
  { date: "2026-11-16", title: "Paranai & Thirukalyanam" },
  { date: "2026-11-16", title: "Ayyappa Mandala Pooja Begins" },
  { date: "2026-11-25", title: "Vinayagar Viratham Begins" },
  { date: "2026-12-14", title: "Gajamuka Samharam" },
  { date: "2026-12-15", title: "Vinayagar Sashti" },
  { date: "2026-12-20", title: "Vaikunta Ekadasi" },
  { date: "2026-12-24", title: "Arudra Darisanam" },
  { date: "2027-01-01", title: "New Year" },
  { date: "2027-01-04", title: "Prathosham" },
  { date: "2027-01-06", title: "Hanuman Jeyanthi" },
  { date: "2027-01-07", title: "Amavasai" },
  { date: "2027-01-11", title: "Chathurthi" },
  { date: "2027-01-14", title: "Pongal" },
  { date: "2027-01-20", title: "Prathosham" },
  { date: "2027-01-22", title: "Poornima\nSathyanarayana Pooja" },
  { date: "2027-01-25", title: "Sangadahara Chathurthi" },
  { date: "2027-02-03", title: "Prathosham" },
  { date: "2027-02-06", title: "Amavasai" },
  { date: "2027-02-10", title: "Chathurthi" },
  { date: "2027-02-18", title: "Prathosham" },
  { date: "2027-02-20", title: "Poornima\nSathyanarayana Pooja" },
  { date: "2027-02-23", title: "Sangadahara Chathurthi" },
  { date: "2027-03-05", title: "Prathosham" },
  { date: "2027-03-06", title: "Mahasivarathri" },
  { date: "2027-03-07", title: "Amavasai" },
  { date: "2027-03-11", title: "Chathurthi" },
  { date: "2027-03-19", title: "Prathosham" },
  { date: "2027-03-21", title: "Poornima\nSathyanarayana Pooja" },
  { date: "2027-03-22", title: "Panguni Uththaram" },
  { date: "2027-03-25", title: "Sangadakara Chathurthi" },
  { date: "2027-04-04", title: "Prathosham" },
  { date: "2027-04-06", title: "Amavasai" },
  { date: "2027-04-07", title: "Ugadi" },
  { date: "2027-04-10", title: "Chathurthi" },
  { date: "2027-04-14", title: "Tamil New Year\nRamanavami" }
];

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(() => new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const previousMonthDays = new Date(year, month, 0).getDate();

  const getEvents = (date: string) =>
    events.filter((event) => event.date === date);

  const calendarCells = [];

  for (let i = firstDay - 1; i >= 0; i--) {
    calendarCells.push({
      day: previousMonthDays - i,
      currentMonth: false,
      date: "",
    });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = `${year}-${String(month + 1).padStart(2, "0")}-${String(
      day
    ).padStart(2, "0")}`;

    calendarCells.push({
      day,
      currentMonth: true,
      date,
    });
  }

  while (calendarCells.length % 7 !== 0) {
    calendarCells.push({
      day: calendarCells.length - firstDay - daysInMonth + 1,
      currentMonth: false,
      date: "",
    });
  }

  return (
    <section className="w-full max-w-7xl mx-auto my-6 px-2 md:px-6">
      <div className="overflow-hidden rounded-3xl border border-orange-200 bg-orange-50 shadow-lg">
        <div className="flex items-center justify-between border-b border-orange-200 bg-white px-4 py-5 md:px-8">
          <button
            onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-xl text-orange-800 transition hover:bg-orange-200"
          >
            ←
          </button>

          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-600">
              Temple Calendar
            </p>

            <h2 className="mt-1 text-2xl font-bold text-orange-950 md:text-3xl">
              {currentDate.toLocaleString("default", { month: "long" })}{" "}
              {year}
            </h2>
          </div>

          <button
            onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-xl text-orange-800 transition hover:bg-orange-200"
          >
            →
          </button>
        </div>

        <div className="grid grid-cols-7 border-b border-orange-200 bg-orange-100 text-center">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div
              key={day}
              className="border-r border-orange-200 px-1 py-3 text-xs font-bold uppercase tracking-wide text-orange-900 last:border-r-0 md:text-sm"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 bg-orange-200 gap-px">
          {calendarCells.map((cell, index) => {
            const dayEvents = cell.date ? getEvents(cell.date) : [];

            return (
              <div
                key={`${cell.day}-${index}`}
                className={`relative min-h-28 bg-orange-50 p-2 transition md:min-h-40 md:p-4 ${
                  !cell.currentMonth
                    ? "bg-orange-50/50 text-orange-300"
                    : "text-orange-950 hover:bg-orange-100"
                }`}
              >
                <div
                  className={`text-lg font-bold md:text-3xl ${
                    dayEvents.length > 0 ? "text-orange-900" : ""
                  }`}
                >
                  {cell.day}
                </div>

                {dayEvents.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {dayEvents.map((event, eventIndex) => (
                      <p
                        key={eventIndex}
                        className="whitespace-pre-line text-center md:text-[14px] text-[8px] font-semibold leading-tight text-red-700 md:text-sm"
                      >
                        {event.title}
                      </p>
                    ))}
                  </div>
                )}

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}