import { FaLocationDot } from "react-icons/fa6";
import { HiMail } from "react-icons/hi";
import { BiSolidPhoneCall } from "react-icons/bi";
import "../index.css";
function Contact() {
  return (
    <div>
      <div className="contact">
        <div className="contact-heading">CONTACT US</div>
        <br />
        <br />

        <div className="contact-top">
          <div className="row">
            <div className="col-4" >
              <FaLocationDot id="contact-icon"/>
              <br/><br/>
              <p className="icon-text">
              INA Boutique<br/>
              
              123 Fashion Street, Mumbai,
               Maharashtra, India{" "}
              </p>
            </div>
            <div className="col-4" >
              <HiMail id="contact-icon"/>
              <br/><br/> 
              <p className="icon-text">
              info@inaboutique.in
              </p>
            </div>
            <div className="col-4">
              {" "}
              <BiSolidPhoneCall id="contact-icon"/>
              <br/><br/>
             <p className="icon-text">
              +91 9876543210{" "}
              </p>
            </div>
          </div>
       </div>

       <br/><br/>

  
  <div >
    <iframe  id="contact-location"
  title="Mumbai Location"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d482632.15259724366!2d72.54925851275068!3d19.082911487811156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1761938811644!5m2!1sen!2sin"
  width="650"
  height="570"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
/>

  </div>
</div></div>
  );
}
export default Contact;
