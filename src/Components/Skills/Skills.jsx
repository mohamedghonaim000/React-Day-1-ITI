import "./Skills.css"
function Skills() {
  return (
    <div className="skills">
      <div className="container">
        <div className="content">
          
          <div className="section">
            <h3>ABOUT ME</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                 Reprehenderit architecto animi, accusantium corrupti rem, fu</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                 Reprehenderit architecto animi</p>
                 <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                 </p>
          </div>

          <div className="section">
            <h3>DESIGN SKILLS</h3>

            <div className="skill-bar">
              <span>Photoshop 60%</span>
              <div className="progress">
                <div className="fill fill-60"></div>
              </div>
            </div>

            <div className="skill-bar">
              <span>Illustrator 80%</span>
              <div className="progress">
                <div className="fill fill-80"></div>
              </div>
            </div>

             <div className="skill-bar">
              <span>InDesign 40%</span>
              <div className="progress">
                <div className="fill fill-40"></div>
              </div>
            </div>
             <div className="skill-bar">
              <span>Design 80%</span>
              <div className="progress">
                <div className="fill fill-80"></div>
              </div>
            </div>

          </div>

          <div className="section">
            <h3>DEVELOPMENT SKILLS</h3>
            <div className="circle-container">
              <div className="circle">Php</div>
              <div className="circle">Java</div>
              <div className="circle">HTML</div>
              <div className="circle">Java</div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Skills;
