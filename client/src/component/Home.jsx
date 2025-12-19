import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { showCreatWork } from "../store/createSlice/createReducer";
import CreatWork from "./CreatWork";
import ListWork from "./ListWork";
import { PlusCircleIcon } from "@heroicons/react/24/solid";
const Home = () => {
  const [nameWork, setNameWork] = useState("");
  const [isInput, setIsInput] = useState(false);
  const isCreateWork = useSelector((state) => state.reducer.isCreateWork);
  const dispatch = useDispatch();
  const handelInput = (e) => {
    setNameWork(e.target.value);
    const inputLength = e.target.value.length > 0;
    setIsInput(inputLength);
  };
  const handelShowCreateWork = (e) => {
    console.log(isInput);
    console.log(nameWork);

    if (isInput && nameWork.length > 0) {
      dispatch(showCreatWork());
    }
  };
  return (
    <div>
      <div className="w-full mt-32 container px-10 mx-auto">
        <div className="mx-auto">
          <div>
            <p className="text-4xl font-bold">ToDo-List App</p>
          </div>
          <div
            className={` border border-gray-300 rounded-xl p-1 mt-8 mx-16
          focus-within:border-orange-400
            focus-within:shadow-lg
            focus-within:shadow-orange-300/50
            ${isInput ? "border-orange-400 shadow-lg shadow-orange-300/50" : ""}
          `}
          >
            <div
              className="flex items-center 
            "
            >
              <input
                type="text "
                placeholder="Nhập công việc"
                className="p-2 text-2xl w-full outline-none font-medium"
                value={nameWork}
                onChange={(e) => {
                  handelInput(e);
                }}
              />
              <PlusCircleIcon
                onClick={(e) => {
                  handelShowCreateWork(e);
                }}
                className={`h-16 w-16 cursor-pointer ${
                  isInput
                    ? " text-orange-500 hover:scale-105 transition-all ease-in-out duration-200"
                    : "text-orange-300"
                }`}
              />
            </div>
          </div>
          <ListWork />
        </div>
      </div>
      {isCreateWork ? <CreatWork /> : <></>}
    </div>
  );
};
export default Home;
