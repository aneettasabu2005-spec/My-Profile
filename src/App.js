import { Route, Routes } from "react-router-dom";
import { useEffect, useState } from "react";
import "./App.css";
import { getAuth, onAuthStateChanged} from "firebase/auth";

import Home from "./Home";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Experience from "./Experience";
import Contact from "./Contact";
import Login from "./Login";
import Messages from "./table";
import AddSkills from "./addskills";
import AddSkillsForm from "./addskillsform";
import photo from "./photo.jpg"


function App() {
  const [isAuthenticated, SetIsAuthenticated] = useState(false)

  const auth = getAuth();
  useEffect(() =>{
    const unsubscribe = onAuthStateChanged(auth, (user) => {
       SetIsAuthenticated(!!user);
    });
    return () => unsubscribe();
  }, [auth]);
  return (
      <div className="PORTFOLIO">
        <Routes>
     <Route
        path="/"
        element={<Home isAuthenticated={isAuthenticated} />}
      />
      <Route
        path="/about"
        element={<About isAuthenticated={isAuthenticated} />}
      />
      <Route
        path="/skills"
        element={<Skills isAuthenticated={isAuthenticated} />}
      />
      <Route
        path="/experience"
        element={<Experience isAuthenticated={isAuthenticated} />}
      />
      <Route
        path="/projects"
        element={<Projects isAuthenticated={isAuthenticated} />}
      />
      <Route
        path="/contact"
        element={<Contact isAuthenticated={isAuthenticated} />}
        />
      <Route
       path="/table"
       element={<Messages />}
      />
      <Route
      path = "/editskill/:id"
      element={<AddSkillsForm/>}
      />
      <Route
      path="/addskills"
      element={<AddSkills/>}
      />
      <Route
      path="/addskillsform"
      element={<AddSkillsForm/>}
      />
      {/* Always keep the Login route */}
      <Route path="/login" element={<Login />} />
    </Routes>
    </div>
  );
}

export default App;



