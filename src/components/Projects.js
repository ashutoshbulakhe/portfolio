import project1 from "../components/profile.jpg";
import "./Projects.css";
const Projects = () => {
  const projectList = [
    { id: 1, title: "Project One", img: project1, desc: "A web app using React and CSS." },
  ];
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-grid">
        {projectList.map((proj) => (
          <div key={proj.id} className="project-card">
            <img src={proj.img} alt={proj.title} />
            <h3>{proj.title}</h3>
            <p>{proj.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Projects;
