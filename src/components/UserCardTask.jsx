import { useState } from "react";

function UserCardTask() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [show, setShow] = useState(false);

  function toggleInfo() {
    setShow(!show);
  }

  return (
    <div>
      <h2>Task 5 - User Card</h2>

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Enter age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <br /><br />

      <button onClick={toggleInfo}>
        Toggle Info
      </button>

      {show === true && (
        <p>{name} is {age} years old.</p>
      )}
    </div>
  );
}

export default UserCardTask;