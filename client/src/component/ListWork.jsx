import { CheckCircleIcon as CheckCircleIconSolid } from "@heroicons/react/24/solid";
import { CheckCircleIcon as CheckCircleIconOutline } from "@heroicons/react/24/outline";
import { TrashIcon } from "@heroicons/react/24/outline";
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import { BookOpenIcon } from "@heroicons/react/24/solid";
import { useEffect, useState } from "react";
const ListWork = () => {
  const [isCheckFocus, setIsCheckFocus] = useState(false);

  return (
    <div className="mt-8 mx-16">
      <ul className=" space-y-6">
        <li>
          <div
            className={` grid grid-cols-12 gap-6 border rounded-2xl p-4 bg-yellow-200 items-center text-gray-700 hover:bg-yellow-300
                            ${isCheckFocus ? "bg-yellow-300" : ""}
                    `}
          >
            <div className="flex col-span-4 space-x-4 items-center min-w-0">
              {isCheckFocus ? (
                <CheckCircleIconSolid
                  onClick={() => {
                    setIsCheckFocus(false);
                  }}
                  className="h-9 w-9 shrink-0 text-blue-500 cursor-pointer "
                />
              ) : (
                <CheckCircleIconOutline
                  onClick={() => {
                    setIsCheckFocus(true);
                  }}
                  className="h-9 w-9 shrink-0 text-gray-400 hover:text-gray-700 cursor-pointer "
                />
              )}
              <p className="font-medium shrink-0 text-2xl truncate max-w-3/4">
                hello1111111111111111111111111111111111111111111111111111111111111111111
              </p>
            </div>
            <div className="col-span-5 ml-7">
              <div className="flex items-center space-x-4">
                <p className="text-xl">Thời gian thực hiện</p>

                <p className="text-2xl font-bold">06:00</p>
              </div>

              <p className="text-base ">thực hiện vào ngày 28-2-2027</p>
            </div>
            <div className="col-span-3 flex justify-end space-x-5 items-center">
              <BookOpenIcon className="h-9 w-9 text-gray-500 hover:text-gray-700 cursor-pointer" />

              <TrashIcon className="h-9 w-9 text-gray-500 hover:text-red-700 cursor-pointer" />
              <PencilSquareIcon className="h-9 w-9 text-gray-500 hover:text-blue-700 cursor-pointer" />
            </div>
          </div>
        </li>
        <li>
          <div className="   grid grid-cols-12 gap-6 border rounded-2xl p-4 bg-green-300 items-center text-gray-700 hover:bg-green-400">
            <div className="flex col-span-4 space-x-4 items-center">
              <CheckCircleIconOutline className="h-9 w-9 shrink-0 text-gray-400 hover:text-gray-700 cursor-pointer " />
              <p className="font-medium shrink-0 text-2xl truncate max-w-3/4">
                hello1111111111111111111111111111111111111111111111111111111111111111111
              </p>
            </div>
            <div className="col-span-5 ml-7">
              <div className="flex items-center space-x-4">
                <p className="text-xl">Thời gian thực hiện</p>

                <p className="text-2xl font-bold">21:00</p>
              </div>

              <p className="text-base">Thứ 2,3,4,5,6,7,cn</p>
            </div>
            <div className="col-span-3 flex justify-end space-x-5 items-center">
              <BookOpenIcon className="h-9 w-9 text-gray-500 hover:text-gray-700 cursor-pointer" />

              <TrashIcon className="h-9 w-9 text-gray-500 hover:text-red-700 cursor-pointer" />
              <PencilSquareIcon className="h-9 w-9 text-gray-500 hover:text-blue-700 cursor-pointer" />
            </div>
          </div>
        </li>
        <li>
          <div className="   grid grid-cols-12 gap-6 border rounded-2xl p-4 bg-red-300 items-center text-gray-700 hover:bg-red-400">
            <div className="flex col-span-4 space-x-4 items-center">
              <CheckCircleIconOutline className="h-9 w-9 shrink-0 text-gray-400 hover:text-gray-700 cursor-pointer " />
              <p className="font-medium shrink-0 text-2xl truncate max-w-3/4">
                hello1111111111111111111111111111111111111111111111111111111111111111111
              </p>
            </div>
            <div className="col-span-5 ml-7">
              <div className="flex items-center space-x-4">
                <p className="text-xl">Thời gian thực hiện</p>

                <p className="text-2xl font-bold">06:00</p>
              </div>

              <p className="text-base">thực hiện 1 lần duy nhất</p>
            </div>
            <div className="col-span-3 flex justify-end space-x-5 items-center">
              <BookOpenIcon className="h-9 w-9 text-gray-500 hover:text-gray-700 cursor-pointer" />
              <TrashIcon className="h-9 w-9 text-gray-500 hover:text-red-700 cursor-pointer" />
              <PencilSquareIcon className="h-9 w-9 text-gray-500 hover:text-blue-700 cursor-pointer" />
            </div>
          </div>
        </li>
      </ul>
    </div>
  );
};

export default ListWork;
