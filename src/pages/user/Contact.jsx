function Contact() {
  return (
    <div style={pageStyle}>
      
      {/* Overlay */}
      <div style={overlayStyle}></div>

      {/* Content */}
      <div style={contentStyle}>
        <h1 style={{ color: "black" }}>Contact Us</h1>
        <p style={{ color: "white", fontSize: "18px" }}>
          We’d love to hear from you 💖
        </p>

        <div style={cardStyle}>
          <input type="text" placeholder="Your Name" style={inputStyle} />
          <input type="email" placeholder="Your Email" style={inputStyle} />
          <textarea placeholder="Your Message" rows="4" style={inputStyle}></textarea>

          <button style={buttonStyle}>Send Message</button>
        </div>
      </div>

    </div>
  );
}

/* 🔹 Styles */

const pageStyle = {
  backgroundImage: "url('/assets/image/contact13.png')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  minHeight: "85vh",
  position: "relative",
};

const overlayStyle = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)",
};

const contentStyle = {
  position: "relative",
  zIndex: 1,
  textAlign: "center",
  paddingTop: "80px",
};

const cardStyle = {
  maxWidth: "400px",
  margin: "30px auto",
  background: "white",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const buttonStyle = {
  padding: "12px",
  width: "100%",
  backgroundColor: "black",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default Contact;




