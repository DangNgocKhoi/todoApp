import { useState } from "react";
const Test = () => {
  // DATA
  const hours = Array.from({ length: 24 }, (_, i) => i); // 00 - 23
  const minutes = Array.from({ length: 60 }, (_, i) => i); // 00 - 59

  // CONFIG
  const visibleCount = 5; // PHẢI là số lẻ
  const half = (visibleCount / 2) | 0;

  // STATE
  const [hourIndex, setHourIndex] = useState(8); // 08
  const [minuteIndex, setMinuteIndex] = useState(0); // 00

  // WHEEL HANDLER (1 LẦN = 1 SỐ, VÒNG LẶP VÔ HẠN)
  const handleWheel = (e, type) => {
    if (type === "hour") {
      setHourIndex((i) =>
        e.deltaY > 0
          ? (i + 1) % hours.length
          : (i - 1 + hours.length) % hours.length
      );
    }

    if (type === "minute") {
      setMinuteIndex((i) =>
        e.deltaY > 0
          ? (i + 1) % minutes.length
          : (i - 1 + minutes.length) % minutes.length
      );
    }
  };

  // LẤY 5 SỐ XOAY VÒNG QUANH INDEX
  const getVisible = (data, index) => {
    const len = data.length;
    const result = [];

    for (let i = index - half; i <= index + half; i++) {
      result.push(data[(i + len) % len]);
    }

    return result;
  };

  const visibleHours = getVisible(hours, hourIndex);
  const visibleMinutes = getVisible(minutes, minuteIndex);

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/30">
      <div className="bg-gradient-to-b from-orange-300 to-red-400 p-6 rounded-2xl">
        <div className="flex items-center gap-4">
          {/* HOURS */}
          <ul
            onWheel={(e) => handleWheel(e, "hour")}
            className="w-20 bg-white rounded-xl overflow-hidden select-none"
          >
            {visibleHours.map((h, i) => (
              <li
                key={i}
                onClick={() => setHourIndex(h)}
                className={`h-10 flex items-center justify-center cursor-pointer
                  ${
                    h === hours[hourIndex]
                      ? "bg-orange-400 text-white font-bold"
                      : "text-gray-400 border-b"
                  }`}
              >
                {String(h).padStart(2, "0")}
              </li>
            ))}
          </ul>

          <span className="text-2xl font-bold text-white">:</span>

          {/* MINUTES */}
          <ul
            onWheel={(e) => handleWheel(e, "minute")}
            className="w-20 bg-white rounded-xl overflow-hidden select-none"
          >
            {visibleMinutes.map((m, i) => (
              <li
                key={i}
                onClick={() => setMinuteIndex(m)}
                className={`h-10 flex items-center justify-center cursor-pointer
                  ${
                    m === minutes[minuteIndex]
                      ? "bg-orange-400 text-white font-bold"
                      : "text-gray-400"
                  }`}
              >
                {String(m).padStart(2, "0")}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-center mt-4 font-semibold text-white">
          Thời gian đã chọn: {String(hours[hourIndex]).padStart(2, "0")}:
          {String(minutes[minuteIndex]).padStart(2, "0")}
        </p>
      </div>
    </div>
  );
};

export default Test;
// import { useState } from "react";

// const Test = () => {
//   const hours = Array.from({ length: 24 }, (_, i) => i);
//   const minutes = Array.from({ length: 60 }, (_, i) => i);

//   const visibleCount = 5;
//   const half = 2;

//   const [hourIndex, setHourIndex] = useState(23);
//   const [minuteIndex, setMinuteIndex] = useState(59);

//   const handleWheel = (e, type) => {
//     if (type === "hour") {
//       setHourIndex((i) =>
//         e.deltaY > 0
//           ? (i + 1) % hours.length
//           : (i - 1 + hours.length) % hours.length
//       );
//     }

//     if (type === "minute") {
//       setMinuteIndex((i) =>
//         e.deltaY > 0
//           ? (i + 1) % minutes.length
//           : (i - 1 + minutes.length) % minutes.length
//       );
//     }
//   };

//   const getVisible = (data, index) => {
//     const len = data.length;
//     const result = [];

//     for (let i = index - half; i <= index + half; i++) {
//       result.push(data[(i + len) % len]);
//     }

//     return result;
//   };

//   const visibleHours = getVisible(hours, hourIndex);
//   const visibleMinutes = getVisible(minutes, minuteIndex);

//   const getTextStyle = (pos) => {
//     if (pos === half) return "text-white text-4xl font-semibold";
//     if (Math.abs(pos - half) === 1) return "text-gray-400 text-2xl";
//     return "text-gray-600 text-xl";
//   };

//   return (
//     <div className="fixed inset-0 bg-black flex items-center justify-center">
//       <div className="flex gap-16 select-none">
//         {/* HOURS */}
//         <ul
//           onWheel={(e) => handleWheel(e, "hour")}
//           className="flex flex-col items-center gap-4"
//         >
//           {visibleHours.map((h, i) => (
//             <li
//               key={i}
//               onClick={() => setHourIndex(h)}
//               className={`${getTextStyle(i)} transition-all duration-150`}
//             >
//               {String(h).padStart(2, "0")}
//             </li>
//           ))}
//         </ul>

//         {/* MINUTES */}
//         <ul
//           onWheel={(e) => handleWheel(e, "minute")}
//           className="flex flex-col items-center gap-4"
//         >
//           {visibleMinutes.map((m, i) => (
//             <li
//               key={i}
//               onClick={() => setMinuteIndex(m)}
//               className={`${getTextStyle(i)} transition-all duration-150`}
//             >
//               {String(m).padStart(2, "0")}
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default Test;
