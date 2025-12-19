import { ClockIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import {
  showTimePicker,
  closeTimePicker,
} from "../store/createSlice/createReducer";
import { useDispatch, useSelector } from "react-redux";
const TimePicker = ({ valueFormTime }) => {
  const hour = Array.from({ length: 24 }, (_, i) => i);
  const minutes = Array.from({ length: 60 }, (_, i) => i);
  const [hourIndex, setHourIndex] = useState(8); // 08
  const [minuteIndex, setMinuteIndex] = useState(30); // 00

  const dispatch = useDispatch();

  const isTimePicker = useSelector((state) => state.reducer.isTimePicker);
  const handelShowTimepicker = () => {
    if (isTimePicker) {
      dispatch(closeTimePicker());
    } else {
      dispatch(showTimePicker());
    }
  };
  const indexHourVisitble = () => {
    const allHour = hour.length;
    const totalHours = [];
    for (let i = hourIndex - 2; i <= hourIndex + 2; i++) {
      totalHours.push(hour[(i + allHour) % allHour]);
    }
    return totalHours;
  };
  const indexMinutesVisitble = () => {
    const allMinutes = minutes.length;
    const totalMinutes = [];
    for (let i = minuteIndex - 2; i <= minuteIndex + 2; i++) {
      totalMinutes.push(minutes[(i + allMinutes) % allMinutes]);
    }
    return totalMinutes;
  };
  const handelWhellHour = (e) => {
    setHourIndex((prev) => {
      console.log((prev + 1) % hour.length);

      if (e.deltaY > 0) {
        return (prev + 1) % hour.length;
      } else {
        return (prev - 1 + hour.length) % hour.length;
      }
    });
  };
  const handelWhellMinutes = (e) => {
    e.stopPropagation();
    setMinuteIndex((prev) => {
      if (e.deltaY > 0) {
        return (prev + 1) % minutes.length;
      } else {
        return (prev - 1 + minutes.length) % minutes.length;
      }
    });
  };

  return (
    <>
      <div className="flex flex-col ">
        <p className="text-2xl font-bold  mb-2">Thời gian</p>
        <div className=" relative">
          <div
            onClick={() => {
              handelShowTimepicker();
            }}
            className={`border cursor-pointer rounded-2xl transition-all hover:scale-105
              ${isTimePicker ? "border-red-400" : ""}
              `}
          >
            <div className="flex space-x-3 text-3xl p-4 ">
              <p>
                {hourIndex < 10 ? "0" : ""}
                {hourIndex}
              </p>
              <p>:</p>
              <p>
                {minuteIndex < 10 ? "0" : ""}
                {minuteIndex}
              </p>
              <ClockIcon className="h-10 w-10" />
            </div>
          </div>
          {isTimePicker ? (
            <div className={`absolute animate-fadeIn ${valueFormTime.adjust}`}>
              <div
                className={` ${valueFormTime.backGround} p-6 rounded-2xl justify-center items-center text-gray-700`}
              >
                <div className="flex space-x-6">
                  <div className="flex flex-col justify-center items-center">
                    <p className="text-3xl font-bold">Giờ</p>
                    <ul
                      onWheel={(e) => {
                        e.stopPropagation();
                        handelWhellHour(e);
                      }}
                      className=" w-20 bg-white rounded-xl flex overflow-hidden flex-col text-xl font-bold"
                    >
                      {indexHourVisitble().map((index, i) => {
                        return (
                          <li
                            key={i}
                            className={`p-2 px-2 flex justify-center items-center border-b
                                ${
                                  index === hourIndex
                                    ? valueFormTime.colorHour
                                    : ""
                                }
                              `}
                          >
                            <span className="">
                              {index < 10 ? "0" : ""}
                              {index}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  <div className="flex flex-col justify-center">
                    <span className="text-5xl font-bold">:</span>
                  </div>
                  <div className="flex flex-col justify-center items-center">
                    <p className="text-3xl font-bold">Phút</p>
                    <ul
                      onWheel={(e) => {
                        handelWhellMinutes(e);
                      }}
                      className=" w-20 bg-white rounded-xl flex overflow-hidden flex-col text-xl font-bold"
                    >
                      {indexMinutesVisitble().map((index, i) => {
                        return (
                          <li
                            key={i}
                            className={`p-2 px-2 flex justify-center items-center border-b 
                              ${
                                index === minuteIndex
                                  ? valueFormTime.colorMinutes
                                  : ""
                              }
                              `}
                          >
                            <span className="">
                              {index < 10 ? "0" : ""}
                              {index}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <></>
          )}
        </div>
      </div>
    </>
  );
};

export default TimePicker;
