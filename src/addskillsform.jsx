import React, { useState, useEffect } from "react";
import "./addskillsform.css";
import {
  collection,
  addDoc,
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "./Config/Config";
import { useNavigate, useParams } from "react-router-dom";

function AddSkillsForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [skillName, setSkillName] = useState("");
  const [order, setOrder] = useState("");

  useEffect(() => {
    if (id) {
      getSkill();
    }
  }, [id]);

  const getSkill = async () => {
    try {
      const docRef = doc(db, "skills", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setSkillName(docSnap.data().skillName);
        setOrder(docSnap.data().order);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (skillName.trim() === "" || order === "") {
      alert("Please fill all fields");
      return;
    }

    try {
      if (id) {
        await updateDoc(doc(db, "skills", id), {
          skillName,
          order: Number(order),
        });

        alert("Skill Updated Successfully");
      } else {
        await addDoc(collection(db, "skills"), {
          skillName,
          order: Number(order),
        });

        alert("Skill Added Successfully");
      }

      navigate("/addskills");
    } catch (error) {
      console.log(error);
      alert("Operation Failed");
    }
  };

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit}>
        <h2>{id ? "Edit Skill" : "Add Skill"}</h2>

        <div className="form-group">
          <label>Skill Name</label>
          <input
            type="text"
            value={skillName}
            onChange={(e) => setSkillName(e.target.value)}
            placeholder="Enter Skill Name"
          />
        </div>

        <div className="form-group">
          <label>Order</label>
          <input
            type="number"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            placeholder="Enter Order"
          />
        </div>

        <button type="submit">
          {id ? "Update Skill" : "Save Skill"}
        </button>
      </form>
    </div>
  );
}

export default AddSkillsForm;