export default function About() {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container">

        <div className="row align-items-center">
          
          {/* Left Side - Image */}
          <div className="col-md-5 text-center mb-4 mb-md-0">
            <img
              src="https://static.vecteezy.com/system/resources/thumbnails/032/176/191/small_2x/business-avatar-profile-black-icon-man-of-user-symbol-in-trendy-flat-style-isolated-on-male-profile-people-diverse-face-for-social-network-or-web-vector.jpg"
              alt="profile"
              className="img-fluid rounded shadow"
            />
          </div>

          {/* Right Side - Content */}
          <div className="col-md-7">
            <h2 className="fw-bold mb-3">About Me</h2>
            
            <p className="lead">
              I'm Rohan, a passionate Frontend Developer who loves building
              modern, responsive web applications using React and Bootstrap.
            </p>

            <p>
              I enjoy creating clean UI designs and improving user experience.
              I am continuously learning new technologies to grow as a developer.
            </p>

            {/* Info List */}
            <div className="row mt-4">
              <div className="col-sm-6">
                <p><strong>Name:</strong> Rohan Satkar</p>
                <p><strong>Email:</strong> satkarrohan25@gmail.com</p>
              </div>
              <div className="col-sm-6">
                <p><strong>Experience:</strong> Fresher</p>
                <p><strong>Location:</strong> India</p>
              </div>
            </div>

            {/* Button */}
            <a href="#contact" className="btn btn-dark mt-3">
              Contact Me
            </a>

          </div>
        </div>

      </div>
    </section>
  );
}
