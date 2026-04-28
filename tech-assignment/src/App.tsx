import Navbar from "./Componnets/Navbar/Navbar";
import Dashboard from "./Pages/Dashboard/Dashboard";
function App() {
  return (
    <div className="app-root">
      <Navbar />
      <main>
        <Dashboard />
      </main>

    </div>
  );
}

export default App;