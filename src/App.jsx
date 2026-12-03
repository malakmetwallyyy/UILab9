import { useState } from "react";

import WelcomeTask from "./components/WelcomeTask";
import ControlledInputTask from "./components/ControlledInputTask";
import RegisterTask from "./components/RegisterTask";
import CounterButton from "./components/CounterButton";
import UserCardTask from "./components/UserCardTask";
import TodoListTask from "./components/TodoListTask";

function App() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount(count + 1);
  }

  return (
    <div>
      <h1>SW302 - Lab 9</h1>

      <WelcomeTask />

      <hr />

      <ControlledInputTask />

      <hr />

      <RegisterTask />

      <hr />

      <h2>Task 4 - Counter</h2>

      <p>Count: {count}</p>

      <CounterButton increase={increase} />

      <hr />

      <UserCardTask />

      <hr />

      <TodoListTask />
    </div>
  );
}

export default App;