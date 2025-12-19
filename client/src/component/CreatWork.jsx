import { useState } from "react";
import FormWorkNow from "./FormWorkNow";
import FormWorkWeekly from "./FormWorkWeekly";
import FormWorkFuture from "./FormWorkFuture";
import { closeCreatWork } from "../store/createSlice/createReducer";
import { useDispatch } from "react-redux";
const CreateWork = () => {
  const [showFormCreate, setShowFormCreate] = useState(false);
  const dispatch = useDispatch();
  const handelCloseFormCreateWork = () => {
    dispatch(closeCreatWork());
  };
  return (
    <div
      onClick={() => {
        handelCloseFormCreateWork();
      }}
      className="fixed inset-0 z-20 flex bg-[rgba(0,0,0,0.3)] justify-center items-center"
    >
      {showFormCreate === null ? (
        <FormWorkNow setShowFormCreate={setShowFormCreate} />
      ) : showFormCreate === false ? (
        <FormWorkWeekly setShowFormCreate={setShowFormCreate} />
      ) : (
        <FormWorkFuture setShowFormCreate={setShowFormCreate} />
      )}
    </div>
  );
};

export default CreateWork;
