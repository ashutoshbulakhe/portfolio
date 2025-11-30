import "./Skills.css";

const Skills = () => {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

  return (
    <section id="skills" className="skills">
      <h2>Skills</h2>
      <div className="skills-list">
        {skills.map((skill, idx) => (
          <span key={idx} className="skill">{skill}</span>
        ))}
      </div>
    </section>
  );
};

export default Skills;
