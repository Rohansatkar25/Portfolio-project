export default function Contact() {
  return (
    <section id="contact" className="py-5">
      <div className="container">

        {/* Section Title */}
        <h2 className="text-center fw-bold mb-5">Contact Me</h2>

        <div className="row justify-content-center">
          <div className="col-md-6">

            {/* Contact Form */}
            <form>

              {/* Name */}
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your name"
                  required
                />
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  required
                />
              </div>

              {/* Message */}
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Enter your message"
                  required
                ></textarea>
              </div>

              {/* Button */}
              <div className="text-center">
                <button type="submit" className="btn btn-dark px-4">
                  Send Message
                </button>
              </div>

            </form>

          </div>
        </div>

      </div>
    </section>
  );
}
