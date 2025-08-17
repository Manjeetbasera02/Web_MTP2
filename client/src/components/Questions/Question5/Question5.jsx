import React, { useState } from "react";
import "./Question5.css";

import image1 from './Question5.image.jpg'
import image2 from './image.jpg'

import axios from "axios";

function Question5() {
  const [answer, setAnswer] = useState("Calculate answer");
  const [data, setData] = useState({
    Orthogonal_rake: "",
    feed: "",
    depth_cut: "",
    speed: "",
    cutting_energy: "",
    friction_angle: "",
    groove_feed: "",
    groove_depth_cut: "",
    groove_angle : "",
    chip_reduction_coeff: ""
  });

  const handlesubmit = async (e)=> {
    e.preventDefault();
    const str = JSON.stringify(data)
    const {feed_force} = ( await axios.get('/question5' , {
      headers : {
        'data': str
      }
    }) ).data

    setAnswer("Shear zone Temperature = " + feed_force + ' N')

    // console.log(Shear_zone_temp)
  }

  return (
    <>
      <div className="Question4">
        {/* Heading */}
        <div className="Question4Heading"> Cutting forces</div>
        {/* sample off question  */}
        <div className="Question1Sample">
        A particular metallic alloy exhibits 25% elongation during uniaxial tensile testing. It has been straight turned, with a single point cutting tool of orthogonal rake of +10 degree, at a feed, depth of cut and cutting speed of 0.25 mm/rev, 4mm and 2 m/s, respectively. The specific cutting energy is 1.5 J/mm3 or 1.5 GJ/m3. Upon staright turning, it has been observed that the friction angle is 30 degree.

The same work material is being grooved as shown. Note that the cutting tool is different and it is a grooving tool. The feed is 0.05 mm/rev and the depth of cut is 5 mm. The angle theta is 20 degree. The Pz, Pxy, F and N force vectors form a rectangle within the Merchant's Circle Diagram. The chip reduction coefficient = 2.05. Determine the feed force in (N).
        </div>

        {/* // form for user inputs */}

        <div className="Userinputs">
          <div className="Image1">
            <img src= {image1} alt="" />
          </div>

          <div>
          <form onSubmit={handlesubmit}>
          <div className="Orthogonal_rake">
            <label htmlFor="Orthogonal_rake">Orthogonal rake angle</label>
            <div>
              <input
                type="number"
                id="Orthogonal_rake"
                placeholder="Enter Orthogonal angle (degree)"
                value={data.Orthogonal_rake}
                onChange={(e) => setData({...data, Orthogonal_rake: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="feed">
            <label htmlFor="feed">Feed</label>
            <div>
              <input
                type="number"
                id="F_b_N"
                placeholder="Enter feed (mm/rev) "
                value={data.feed}
                onChange={(e) => setData({...data, feed: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="depth_cut">
            <label htmlFor="depth_cut">Depth of cut</label>
            <div>
              <input
                type="number"
                id="depth_cut"
                placeholder="Enter Depth of cut (mm)"
                value={data.depth_cut}
                onChange={(e) => setData({...data, depth_cut: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="speed">
            <label htmlFor="speed">Cuuting Speed</label>
            <div>
              <input
                type="number"
                id="speed"
                placeholder="Enter Cutting speed (m/s)"
                value={data.speed}
                onChange={(e) => setData({...data, speed: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="cutting_energy">
            <label htmlFor="cutting_energy">Cutting Energy (GJ/m<sup>3</sup>)</label>
            <div>
              <input
                type="number"
                id="cutting_energy"
                placeholder="Enter Cutting Energy"
                value={data.cutting_energy}
                onChange={(e) => setData({...data, cutting_energy: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="friction_angle">
            <label htmlFor="friction_angle"> Friction Angle </label>
            <div>
              <input
                type="number"
                id="friction_angle"
                placeholder="Enter Friction angle (degree)"
                value={data.friction_angle}
                onChange={(e) => setData({...data, friction_angle: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="groove_feed">
            <label htmlFor="groove_feed">Feed for grooving</label>
            <div>
              <input
                type="number"
                id="groove_feed"
                placeholder="Enter Feed for grooving (mm/rev)"
                value={data.groove_feed}
                onChange={(e) => setData({...data, groove_feed: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="groove_depth_cut">
            <label htmlFor="groove_depth_cut"> Depth of cut ffor grooving </label>
            <div>
              <input
                type="number"
                id="groove_depth_cut"
                placeholder="Enter depth of cut for grooving (mm)"
                value={data.groove_depth_cut}
                onChange={(e) => setData({...data, groove_depth_cut: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="groove_angle">
            <label htmlFor="groove_angle"> Angle θ for grooving </label>
            <div>
              <input
                type="number"
                id="groove_angle"
                placeholder="Enter angle (degree) "
                value={data.groove_angle}
                onChange={(e) => setData({...data, groove_angle: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="chip_reduction_coeff">
            <label htmlFor="chip_reduction_coeff"> Chip reduction coefficient </label>
            <div>
              <input
                type="number"
                id="chip_reduction_coeff"
                placeholder="Enter chip reduction coefficient "
                value={data.chip_reduction_coeff}
                onChange={(e) => setData({...data, chip_reduction_coeff: e.target.value})}
                required
              />
            </div>
          </div>

          <div>
            <button type="submit">Calculate answer</button>
          </div>
        </form>
          </div>


          <div className="Image2">
            <img src= {image2} alt="" />
          </div>
        </div>

        

        <div className="Answer1">
          <div className="answer1text">
          {answer}
          </div>
        </div>
      </div>
    </>
  );
}

export default Question5;
