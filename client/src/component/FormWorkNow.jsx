import { useState } from "react";
import { XCircleIcon } from "@heroicons/react/24/outline";
import TimePicker from "./TimePicker";

import { useSelector, useDispatch } from "react-redux";
import { closeCreatWork } from "../store/createSlice/createReducer";
const FormWorkNow = ({ setShowFormCreate }) => {
  const dispatch = useDispatch();
  const handelCloseFormCreateWork = () => {
    dispatch(closeCreatWork());
  };
  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
      }}
      className=" bg-gradient-to-b animate-fadeIn from-orange-300 to-red-400 p-5 rounded-2xl text-amber-50"
    >
      <div className="flex flex-col ">
        <div className="flex justify-end ">
          <XCircleIcon
            onClick={() => {
              handelCloseFormCreateWork();
            }}
            className="h-8 w-8 text-gray-500 cursor-pointer hover:text-red-500"
          />
        </div>
        <div className="mt-1">
          <ul className="flex justify-start space-x-6 text-2xl font-bold text-white/60">
            <li className="cursor-pointer text-lime-300 border-b-2 pb-1">
              Hiện tại
            </li>
            <li
              onClick={() => {
                setShowFormCreate(false);
              }}
              className="cursor-pointer hover:text-white"
            >
              Mỗi tuần
            </li>
            <li
              onClick={() => {
                setShowFormCreate(true);
              }}
              className="cursor-pointer hover:text-white"
            >
              Tương lai
            </li>
          </ul>
          <div className="h-[2px] w-full bg-gray-600 mt-6"></div>
        </div>

        <div className="mt-3">
          <div className="flex items-center justify-center">
            <div className="mr-9">
              <p className="text-2xl font-bold mb-2">Your work</p>
              <div className="border text-xl p-2 rounded-[8px] focus-within:border-red-400 focus-within:border-2">
                <input
                  type="text"
                  placeholder="Your Work"
                  className="outline-none "
                />
              </div>
            </div>
            <div>
              <TimePicker
                valueFormTime={{
                  backGround: "bg-gradient-to-b from-orange-300 to-red-400",
                  adjust: "left-[216px] top-[-60px]",
                  colorHour: "bg-green-300",
                  colorMinutes: "bg-yellow-300",
                }}
              />
            </div>
          </div>

          <div className="">
            <p className="text-base font-bold  mb-2">description</p>
            <div className="border rounded-xl text-xl p-2">
              <textarea
                className="min-w-96 min-h-28 outline-none text-xl resize-none w-full overflow-hidden  outline-none"
                name="description"
                id=""
                placeholder="nhập mô tả công việc"
              ></textarea>
            </div>
          </div>
          <div className="flex justify-end mt-3">
            <div className="border border-cyan-400 bg-gradient-to-r from-yellow-300 to-orange-400 px-2 rounded-2xl transition-all  hover:scale-105">
              <button className="text-2xl font-bold p-2">Create</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormWorkNow;
