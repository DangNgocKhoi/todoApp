import Login from "./Login";
import Register from "./Register";
import { useState } from "react";

const FormLogin = () => {
  const [isForm, setIsForm] = useState(false);

  return (
    <div>
      <div className="w-full h-screen bg-gradient-to-tr  from-pink-400 to-purple-400 flex justify-center items-center">
        {isForm ? (
          <Register setIsForm={setIsForm} />
        ) : (
          <Login setIsForm={setIsForm} />
        )}
      </div>
    </div>
  );
};

export default FormLogin;
