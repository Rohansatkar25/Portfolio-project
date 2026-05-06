export default function Hero() {
  return (
    <section id="hero" className="d-flex align-items-center text-center">
      <div className="container">
        <p className="eyebrow mb-3">Frontend Developer</p>

        <h1 className="display-4 fw-bold mb-3">Hi, I'm Rohan</h1>

        <p className="lead mb-4">
          I build polished, responsive React interfaces for modern web apps.
        </p>

        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <a href="#projects" className="btn btn-primary px-4">
            View Projects
          </a>
          <a href="#contact" className="btn btn-outline-light px-4">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
