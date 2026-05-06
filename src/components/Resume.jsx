export default function Resume() {
  return (
    <section id="resume" className="py-5 bg-light">
      <div className="container text-center">

        {/* Section Title */}
        <h2 className="fw-bold mb-4">My Resume</h2>

        {/* Description */}
        <p className="mb-4">
          You can download my resume to learn more about my skills,
          experience, and projects.
        </p>

        {/* Download Button */}
        <a
          href="/resume.pdf"
          className="btn btn-dark px-4 py-2"
          download
        >
          Download Resume
        </a>

      </div>
    </section>
  );
}
