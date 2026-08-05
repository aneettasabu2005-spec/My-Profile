import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css"
import { getAuth,signOut } from "firebase/auth";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { getDoc,doc, setDoc } from "firebase/firestore";
import { storage, db, auth } from "./Config/Config";
function Home({isAuthenticated}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [profileImage, setProfileImage] = useState(
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60"
);
useEffect(() => {
  const loadedProfileImage = async () => {

  const docRef = doc(db, "profile", "profile_image");
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    setProfileImage(docSnap.data().img_url);
  }
};
  loadedProfileImage();
}, []);
  const navigate = useNavigate();
  const uploadProfileImage = async (file) => {
  try {
    const auth = getAuth();
    const user = auth.currentUser;

    if (!user) {
      console.log("User not logged in");
      return;
    }

    const uid = user.uid;

    // Upload image
    const storageRef = ref(storage, `profile_image/${uid}`);
    await uploadBytes(storageRef, file);

    // Get download URL
     const imageUrl = await getDownloadURL(storageRef);

      await setDoc(doc(db, "profile","profile_image"), {
        img_url: imageUrl,
      }, { merge: true });
    setProfileImage(imageUrl);
    

    console.log("Profile image updated successfully!");
  } catch (error) {
    console.error(error);
  }
};



  const handleSubmit = (e) => {
    e.preventDefault();
   

    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("message", message);

    alert("Form submitted successfully!");
  };
  const handleLogout = () => {
    const auth = getAuth();
     signOut(auth)
      .then(() => {
         alert("Logged Out Successfully")
         navigate("/");
        })
        .catch((error) => {
          console.log(error);
        });
};

  return (
    <div className="PORTFOLIO">
     <nav>
      <h2>Portfolio</h2>
        <ul className="nav-links">
        <li>Home</li>
        <li onClick={() => navigate("/About")}>About</li>
        <li onClick={() => navigate("/Skills")}>Skills</li>
        <li onClick={() => navigate("/Experience")}>Experience</li>
        <li onClick={() => navigate("/Projects")}>Projects</li>
        <li onClick={() => navigate("/Contact")}>Contact</li>
        {isAuthenticated && (
          <>
        <li onClick={() => navigate("/table")}>Messages</li>
        <li onClick={() => navigate("/addskills")}>AddSkills</li>
          </>
        )}
        {isAuthenticated ? (
          <li onClick={handleLogout}>Logout</li>
        ) : (
          <li onClick={() => navigate("/login")}>Login</li>
        )}
        </ul>
      </nav>
        <section id="home">
   <img
  src={profileImage}
  alt="Aneetta Sabu"
  className="profile-img"
/>
{auth.currentUser?(
   <input
  type="file"
  accept="image/*"
  onChange={(e) => {
    const file = e.target.files[0];
    if (file) {
      uploadProfileImage(file);
    }
  }}
/>):null}
        <h1>Hello, I'm Aneetta Sabu</h1>
        <h2><b>BCA STUDENT</b></h2>
        <p>I love creating websites and learning new technologies.</p>
        <button>Download Resume</button>
      </section>

      <section>
        <h2><b>ABOUT</b></h2>

        <p>
          I am a BCA student interested in Web Development,
          Artificial Intelligence, and Machine Learning.
        </p>

        <p><b>Email:</b> aneettasabu2005@email.com</p>
        <p><b>Location:</b> Wayanad,kerala,India</p>
      </section>
      <section>
        <h2><b>SKILLS</b></h2>

        <ul>
          HTML, 
          CSS,
          JavaScript,
          React,
          Python,
          MySQL,
        </ul>
      </section>
      <section>
        <h2><b>WORK EXPERIENCE</b></h2>

        <h3>Data Analytics Intern at:</h3>
        <p>Acadeno Technologies pvt Ltd Calicut</p>
        <p>Worked with Python, Machine Learning, and Data Analysis.</p>
      </section>
      <section>
        <h2><b>PROJECTS</b></h2>

        <ul>
          <li>Lost & Found Portal for colleges</li>
        </ul>
      </section>
      <section>
        <h2><b>CONTACT ME</b></h2>
        <form onSubmit={handleSubmit}>
        <p>I'd love to hear from you. Feel free to send me a message.</p>

        <input required onChange={(e) => setName(e.target.value)} type="text" placeholder=" Enter Your Name" /><br /><br />

        <input onChange={(e) => setEmail(e.target.value)} type="email" placeholder=" EnterYour Email" /><br /><br />

        <textarea onChange={(e) => setMessage(e.target.value)} placeholder=" Enter Your Message"></textarea><br /><br />

        <button>Send</button>
        <button>Cancel</button>
        </form>
      </section>

    </div>
  );
}

export default Home;