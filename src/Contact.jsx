import React, { useState, useEffect } from "react";
import "./Contact.css";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "./Config/Config";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const fetchMessage = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "message"));

      querySnapshot.forEach((doc) => {
        console.log(doc.id, doc.data());
      });
    } catch (error) {
      console.log("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchMessage();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const docRef = await addDoc(collection(db, "message"), {
        name: name,
        email: email,
        message: message,
        date: new Date(),
      });

      console.log("Document Written with ID:", docRef.id);

      alert("Submitted Successfully");

      setName("");
      setEmail("");
      setMessage("");

      fetchMessage(); // Refresh console
    } catch (error) {
      console.log("Error adding document:", error);
    }
  };

  return (
    <div className="contact">
      <h2>CONTACT</h2>

      <p>I'd love to hear from you. Feel free to send me a message.</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <textarea
          placeholder="Enter Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        ></textarea>

        <button type="submit">Send</button>
      </form>
    </div>
  );
}