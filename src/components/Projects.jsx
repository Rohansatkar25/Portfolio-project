export default function Projects() {
  const projectData = [
    {
      title: "Portfolio Website",
      description: "A personal portfolio built using React and Bootstrap.",
      image: "https://brickstemplates.io/wp-content/uploads/2023/04/Portfolio-Website-Template.jpeg",
      github: "#",
      demo: "#",
    },
    {
      title: "E-commerce App",
      description: "Online shopping app with cart functionality.",
      image: "https://cdn.dribbble.com/userupload/3811862/file/original-521cd38cbe3422de57b12c24e747083f.png?resize=2048x1537",
      github: "#",
      demo: "#",
    },
    {
      title: "Weather App",
      description: "Weather forecast app using API integration.",
      image: "https://th.bing.com/th/id/OIP.W81pUm4Cky36gAu4f7poQgHaFj?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section id="projects" className="py-5 bg-light">
      <div className="container">
        
        {/* Section Title */}
        <h2 className="text-center fw-bold mb-5">My Projects</h2>

        <div className="row">
          {projectData.map((project, index) => (
            <div className="col-md-4 mb-4" key={index}>
              
              <div className="card h-100 shadow-sm">
                
                {/* Project Image */}
                <img
                  src={project.image}
                  className="card-img-top"
                  alt={project.title}
                  loading="lazy"
                />

                {/* Card Body */}
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{project.title}</h5>
                  <p className="card-text">{project.description}</p>

                  {/* Buttons */}
                  <div className="mt-auto d-flex gap-2">
                    <a
                      href={project.github}
                      className="btn btn-dark btn-sm"
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub
                    </a>
                    <a
                      href={project.demo}
                      className="btn btn-primary btn-sm"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo
                    </a>
                  </div>
                  
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
