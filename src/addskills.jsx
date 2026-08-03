import React, { useEffect, useState } from "react";
import "./addskills.css";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "./Config/Config";
import { useNavigate } from "react-router-dom";

export default function AddSkills() {
  const navigate = useNavigate();
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    getSkills();
  }, []);

  // Fetch Skills
  const getSkills = async () => {
    try {
      const q = query(collection(db, "skills"), orderBy("order", "asc"));
      const querySnapshot = await getDocs(q);

      const skillsList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setSkills(skillsList);
    } catch (error) {
      console.log(error);
    }
  };

  // Delete Skill
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this skill?"
    );

    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "skills", id));
      alert("Skill Deleted Successfully");
      getSkills();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="skills-container">
      <h2>Skills</h2>

      <div className="add-skill">
        <button
          className="add-btn"
          onClick={() => navigate("/addskillsform")}
        >
          Add Skill
        </button>
      </div>

      <table className="skills-table">
        <thead>
          <tr>
            <th>Skill Name</th>
            <th>Order</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {skills.length > 0 ? (
            skills.map((item) => (
              <tr key={item.id}>
                <td>{item.skillName}</td>
                <td>{item.order}</td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => navigate(`/editskill/${item.id}`)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">No Skills Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}