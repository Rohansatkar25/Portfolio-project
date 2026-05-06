export default function Footer() {
  return (
    <footer className="pt-4 pb-2">
      <div className="container text-center">
        <h5 className="fw-bold">Rohan Portfolio</h5>

        <div className="my-3">
          <a href="#hero" className="me-3 text-decoration-none">Home</a>
          <a href="#about" className="me-3 text-decoration-none">About</a>
          <a href="#projects" className="me-3 text-decoration-none">Projects</a>
          <a href="#contact" className="text-decoration-none">Contact</a>
        </div>

        <div className="mb-3">
          <a href="https://github.com/Rohansatkar25" className="me-3">GitHub</a>
          <a href="https://www.linkedin.com/in/rohansatkar25" className="me-3">LinkedIn</a>
          <a href="#">Instagram</a>
        </div>

        <p className="mb-0">
          &copy; {new Date().getFullYear()} Rohan. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
