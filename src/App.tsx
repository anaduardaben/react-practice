import { useState } from "react";
import "./App.css";
import { LoginForm } from "./components/LoginForm";
import TaskList from "./components/Tasklist";
import Profile from "./components/Profile/Profile";
import Cards from "./components/Cards/Cards";
import Maintenance from "./components/Maintenance/Maintenance";
import DebounceThrottle from "./components/DebounceThrottle";
const DEFAULT_TASKS = [
  { id: "1", title: "Break the eggs", completed: false },
  { id: "2", title: "Put 200g of sugar", completed: true },
  { id: "3", title: "Mix all for 15 minutes", completed: false },
  { id: "4", title: "Join 100g of flower", completed: true },
  { id: "5", title: "Put in the oven", completed: false },
];
const DEFAULT_PROFILE = {
  name: "John Doe",
  role: "Developer",
  posts: 10,
  followers: 100,
};
function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return isAuthenticated ? (
    <>
      {/* <TaskList tasks={DEFAULT_TASKS} /> */}
      <Profile {...DEFAULT_PROFILE} />
    </>
  ) : (
    <>
      <DebounceThrottle />
      <Maintenance />
      {/* <LoginForm onSubmit={(e) => setIsAuthenticated(true)} /> */}
    </>
  );
}

export default App;
