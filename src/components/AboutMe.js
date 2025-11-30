import profilePic from "../components/profile.jpg";
import "./AboutMe.css";

const AboutMe = () => {
  return (
    <section id="about" className="about">
      <h2>About Me</h2>
      <img src={profilePic} alt="Profile" className="profile-pic" />
      <p>Hello! I'm Ashutosh Bulakhe, a passionate web developer with expertise in building responsive and modern web applications using React, JavaScript, and CSS.</p>
    </section>
  );
};

export default AboutMe;
