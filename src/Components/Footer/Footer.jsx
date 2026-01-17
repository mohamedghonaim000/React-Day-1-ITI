import { FaFacebook, FaInstagram, FaTwitterSquare } from "react-icons/fa"
import "./Footer.css"
function Footer(){
    return <>
    <div className="footer">
        <div className="container">
        <div className="social-icons">
          <a href="#"><FaFacebook/></a>
          <a href="#"><FaInstagram/></a>
          <a href="#"><FaTwitterSquare/></a>
        </div>
        <div className="copyright">
          <p>Copyright © 2021 Blanco - All rights reserved.</p>
        </div>
        </div>
    </div>
    </>
}

export default Footer