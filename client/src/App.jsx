import AppTodo from "./component/AppTodo";
import { Routes, Route } from "react-router-dom";
import FormLogin from "./component/FormLogin";
import Test from "./component/Test";

function App() {
  return (
    <Routes>
      <Route path="/" element={<AppTodo />} />
      <Route path="/login" element={<FormLogin />} />
    </Routes>
  );
}

export default App;
