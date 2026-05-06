export default function Skills() {
  const skills = [
    { name: "React", level: 85 },
    { name: "JavaScript", level: 90 },
    { name: "HTML & CSS", level: 95 },
    { name: "Bootstrap", level: 85 },
    // { name: "Python", level: 75 },
    { name: "SQL", level: 70 },
  ];

  return (
    <section id="skills" className="py-5">
      <div className="container">
        
        {/* Section Title */}
        <h2 className="text-center fw-bold mb-5">My Skills</h2>

        <div className="row">
          <div className="col-md-8 mx-auto">
            
            {skills.map((skill, index) => (
              <div className="mb-4" key={index}>
                
                {/* Skill Name */}
                <div className="d-flex justify-content-between">
                  <h6 className="mb-1">{skill.name}</h6>
                  <span>{skill.level}%</span>
                </div>

                {/* Progress Bar */}
                <div className="progress" style={{ height: "8px" }}>
                  <div
                    className="progress-bar bg-dark"
                    role="progressbar"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>

              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}
