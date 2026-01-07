import { Link } from "react-router-dom";
import "../components/styles.css";

function Contact() {
  return (
    <>
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <br />
        <h1>This is contact page</h1>
      </div>
<div className="contact-box">
  <img
    src="https://wallpapers.com/images/hd/rajinikanth-aarupadayappan-role-yr13mu8deyywzz7p.jpg"
    alt="Profile"
  />
  <div>B CHARAN PRABU</div>
  <div>ID: 2500030264</div>
  <div>Tenali, Guntur Dist, AP, India</div>
  <div>Departmet:cse</div>
</div>

    </>
  );
}

export default Contact;
