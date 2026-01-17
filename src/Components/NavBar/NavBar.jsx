import { FaFacebook } from "react-icons/fa";
import { FaInstagram, FaXTwitter } from "react-icons/fa6";
import "./NavBar.css"

function NavBar() {
  return (
    <>
      <div className="navBar">
        <div className="container">
         <div className="content">
             <div className="left">
            <div className="logo">B</div>
            <div className="links">
              <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">About Me</a></li>
                <li><a href="#">Skills</a></li>
                <li><a href="#">Contact</a></li>
                <li><a href="#">Pages</a></li>
              </ul>
            </div>
          </div>
          <div className="rightt">
            <div className="icons">
              <ul>
                <li><FaFacebook /></li>
                <li><FaInstagram /></li>
                <li><FaXTwitter /></li>
              </ul>
            </div>
          </div>
         </div>
        </div>
      </div>
    </>
  );
}

export default NavBar;
