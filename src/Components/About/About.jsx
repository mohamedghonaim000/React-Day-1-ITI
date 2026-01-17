import "./About.css"
import person from "../../assets/images/1.jpg"
function About() {
  return (
    <>
      <div className="container">
        <div className="about">
            <div className="left">
          <img src={person} alt="" />
        </div>
        <div className="right">
          <h1>Hallo Iam Walter White</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia vero
            ab excepturi optio adipisci temp ore dicta dolorum facilis hic
            deleniti impedit necessitatibus voluptatum porro et, aliquam quod,
            consequatur quibusdam ipsam!
          </p>
          <button className="btn">Download Resume</button>
          <table className="profile-table">
            <tr>
              <td className="label">NAME</td>
              <td>Walter White</td>
            </tr>
            <tr>
              <td className="label">EMAIL</td>
              <td>email@domain.com</td>
            </tr>
            <tr>
              <td className="label">BIRTHDAY</td>
              <td>August 18, 1967</td>
            </tr>
            <tr>
              <td className="label">ADDRESS</td>
              <td>Calle Salvador 31001 Pamplona (Spain)</td>
            </tr>
            <tr>
              <td className="label">PHONE</td>
              <td>00 123 456 789</td>
            </tr>
            <tr>
              <td className="label">WEBSITE</td>
              <td>
                <a href="#">www.domain.com</a>
              </td>
            </tr>
          </table>
        </div>
        </div>
      </div>
    </>
  );
}
export default About;
