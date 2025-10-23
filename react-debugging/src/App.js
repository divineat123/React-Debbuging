import React, { useState } from "react";

// Child component
function Profile({ name, age }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
    </div>
  );
}

// Main App
export default function App() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({
    name: "Ada Lovelace",
    age: 36,
    profession: "Mathematician"
  });

  return (
    <div>
      <h1>Counter: {count}</h1>

      {/* FIXED BUG #1: Correct updater */}
      <button onClick={() => setCount(count + 1)}>Increase</button>

      {/* FIXED BUG #2: Added missing age prop */}
      <Profile name={user.name} age={user.age} />

      {/* FIXED BUG #3: Added profession to state */}
      <p>Profession: {user.profession}</p>
    </div>
  );
}
