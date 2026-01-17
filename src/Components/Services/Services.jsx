import "./Services.css"
import { FaFile, FaDesktop, FaMobileAlt, FaCamera, FaBullseye, FaComments } from "react-icons/fa";

function Services() {
  return (
    <div className="services">
      <div className="container">
        <div className="content">
          
          <div className="skill-box">
            <div className="icon-frame"><FaFile /></div>
            <div className="text-section">
              <h4>BRAND DESIGN</h4>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi venenatis dictum tristique proin porta leo sed cursus condimentum</p>
            </div>
          </div>

          <div className="skill-box">
            <div className="icon-frame"><FaDesktop /></div>
            <div className="text-section">
              <h4>WEB DESIGN</h4>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi venenatis dictum tristique proin porta leo sed cursus condimentum</p>
            </div>
          </div>

          <div className="skill-box">
            <div className="icon-frame"><FaMobileAlt /></div>
            <div className="text-section">
              <h4>MOBILE APPLICATIONS</h4>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi venenatis dictum tristique proin porta leo sed cursus condimentum</p>
            </div>
          </div>

          <div className="skill-box">
            <div className="icon-frame"><FaCamera /></div>
            <div className="text-section">
              <h4>WEB DESIGN</h4>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi venenatis dictum tristique proin porta leo sed cursus condimentum</p>
            </div>
          </div>

          <div className="skill-box">
            <div className="icon-frame"><FaBullseye /></div>
            <div className="text-section">
              <h4>GAME DEVELOPMENT</h4>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi venenatis dictum tristique proin porta leo sed cursus condimentum</p>
            </div>
          </div>

          <div className="skill-box">
            <div className="icon-frame"><FaComments /></div>
            <div className="text-section">
              <h4>MARKETING</h4>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi venenatis dictum tristique proin porta leo sed cursus condimentum</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Services;