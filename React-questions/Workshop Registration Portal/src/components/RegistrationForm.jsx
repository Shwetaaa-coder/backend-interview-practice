
import { useState, useRef } from "react";

function RegistrationForm({ selectedWorkshop }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Uncontrolled input
  const sessionRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const session = sessionRef.current.value;

    // Required field validation
    if (!name.trim() || !email.trim() || !session) {
      alert("Please fill all fields");
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      alert("Please enter a valid email");
      return;
    }

    // Successful submission
    const registration = {
      name,
      email,
      workshop: selectedWorkshop.title,
      session,
    };

    console.log("Registration Details:", registration);

    alert("Registration successful!");

    // Clear form
    setName("");
    setEmail("");
    sessionRef.current.value = "";
  };

  return (
    <div>
      <h2>Workshop Registration</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />

        <select ref={sessionRef} defaultValue="">
          <option value="">Select a session</option>

          {selectedWorkshop.sessions.map((session, index) => (
            <option key={index} value={session}>
              {session}
            </option>
          ))}
        </select>

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default RegistrationForm;
