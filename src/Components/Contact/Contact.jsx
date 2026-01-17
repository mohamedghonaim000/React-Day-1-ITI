import { FaEnvelope } from "react-icons/fa"
import { FaLocationDot, FaMobileScreen } from "react-icons/fa6"
import "./Contact.css"

function Contact() {
    return (
        <div className="contact">
            <div className="container">
                <div className="item">
                    <div className="icon"><FaLocationDot /></div>
                    <p>Egypt, Cairo</p>
                </div>
                <div className="item">
                    <div className="icon"><FaMobileScreen /></div>
                    <p>+20 01022568562</p>
                </div>
                <div className="item">
                    <div className="icon"><FaEnvelope /></div>
                    <p>Email@Domain.com</p>
                </div>
            </div>
        </div>
    )
}

export default Contact