import Main from "./Components/Main/Main";
import Sidebar from "./Components/Sidebar/Sidebar";

const App = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <Main />
    </div>
  );
};

export default App;
