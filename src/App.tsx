import "./App.css";
import Game from "./components/Game";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {
  return (
    <>
      <ToastContainer />
      <Game />;
    </>
  );
}

export default App;
