import { EyeIcon } from "@heroicons/react/24/outline";
import { EyeSlashIcon } from "@heroicons/react/24/outline";
import { EnvelopeIcon } from "@heroicons/react/24/outline";
import { UserIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
const Register = ({ setIsForm }) => {
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isShowConfrimPassword, setIsShowConfrimPassword] = useState(false);
  const handelShowPassword = () => {
    setIsShowPassword(!isShowPassword);
  };
  const handelConfrimPassword = () => {
    setIsShowConfrimPassword(!isShowConfrimPassword);
  };
  return (
    <div className="animate-fadeIn rounded-tl-[90px] rounded-br-4xl bg-gradient-to-tr from-red-50 to-blue-400 flex flex-col justify-center p-12">
      <div className=" text-4xl font-bold flex justify-center text-amber-100 mb-5">
        <div>Register in</div>
      </div>
      <div className="flex flex-col space-y-3 mb-3">
        <div>
          <div className="p-1 rounded-3xl bg-gradient-to-b from-green-200 to-cyan-200">
            <div className="flex items-center bg-gradient-to-tr from-red-50 to-blue-300 rounded-2xl">
              <input
                type="text"
                placeholder="Email"
                className="text-base outline-none  px-4 py-1 w-80"
              />
              <div className="w-[1px] h-6 bg-gray-600 mr-1"></div>

              <EnvelopeIcon className="h-6 w-6 text-gray-700 mr-2 cursor-pointer" />
            </div>
          </div>
          {/* <p className="ml-2 text-red-500 mt-1">Vui lòng nhập email</p> */}
        </div>
        <div>
          <div className="p-1 rounded-3xl bg-gradient-to-b from-green-200 to-cyan-200">
            <div className="flex items-center bg-gradient-to-tr from-red-50 to-blue-300 rounded-2xl">
              <input
                type="text"
                placeholder="User name"
                className="text-base outline-none  px-4 py-1 w-80"
              />
              <div className="w-[1px] h-6 bg-gray-600 mr-1"></div>

              <UserIcon className="h-6 w-6 text-gray-700 mr-2 cursor-pointer" />
            </div>
          </div>
          {/* <p className="ml-2 text-red-500 mt-1">Vui lòng nhập email</p> */}
        </div>
        <div>
          <div className="p-1 rounded-3xl bg-gradient-to-b from-green-200 to-cyan-200">
            <div className="flex items-center bg-gradient-to-tr from-red-50 to-blue-300 rounded-2xl">
              <input
                type="text"
                placeholder="Password"
                className="text-base outline-none  px-4 py-1 w-80"
              />
              <div className="w-[1px] h-6 bg-gray-600 mr-1"></div>
              {isShowPassword ? (
                <EyeIcon
                  onClick={() => {
                    handelShowPassword(false);
                  }}
                  className="h-6 w-6 text-gray-500 mr-2 cursor-pointer hover:text-gray-700"
                />
              ) : (
                <EyeSlashIcon
                  onClick={() => {
                    handelShowPassword(true);
                  }}
                  className=" h-6 w-6 text-gray-500 mr-2 cursor-pointer hover:text-gray-700"
                />
              )}
            </div>
          </div>

          {/* <p className="ml-2 text-red-500 mt-1">Vui lòng nhập password</p> */}
        </div>
        <div>
          <div className="p-1 rounded-3xl bg-gradient-to-b from-green-200 to-cyan-200">
            <div className="flex items-center bg-gradient-to-tr from-red-50 to-blue-300 rounded-2xl">
              <input
                type="text"
                placeholder="Confrim password"
                className="text-base outline-none  px-4 py-1 w-80"
              />
              <div className="w-[1px] h-6 bg-gray-600 mr-1"></div>
              {isShowConfrimPassword ? (
                <EyeIcon
                  onClick={() => {
                    handelConfrimPassword(false);
                  }}
                  className="h-6 w-6 text-gray-500 mr-2 cursor-pointer hover:text-gray-700"
                />
              ) : (
                <EyeSlashIcon
                  onClick={() => {
                    handelConfrimPassword(true);
                  }}
                  className=" h-6 w-6 text-gray-500 mr-2 cursor-pointer hover:text-gray-700"
                />
              )}
            </div>
          </div>

          {/* <p className="ml-2 text-red-500 mt-1">Vui lòng nhập password</p> */}
        </div>
      </div>
      <div className="flex text-xs justify-between mb-3">
        <div className="flex space-x-1 items-center">
          <p
            onClick={() => {
              setIsForm(false);
            }}
            className="underline text-base cursor-pointer"
          >
            Đăng nhập tại đây
          </p>
        </div>
        <div>
          <p>Quên mật khẩu ?</p>
        </div>
      </div>
      <div className=" flex justify-end">
        <button className="px-3 py-2 rounded-3xl cursor-pointer bg-amber-200 text-xl transition-all ease-in-out hover:scale-105 hover:bg-amber-300 ">
          Submit
        </button>
      </div>
    </div>
  );
};

export default Register;
