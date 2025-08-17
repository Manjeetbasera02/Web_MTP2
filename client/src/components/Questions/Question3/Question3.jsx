import React from "react";
import "./Question3.css";
import { useState } from "react";

import image1 from './Question3.image.jpg'
import image2 from './Image2.jpg'

import axios from "axios";

function Question3() {
  const [speed, setspeed] = useState("Calculate answer");
  const [feedrate, setfeedrate] = useState("");
  const [mrr, setmrr] = useState("");
  const [power, setpower] = useState("");
  const [torque, settorque] = useState("");
  const [done, setdone] = useState("");

  const [data, setData] = useState({
    Thickness: "",
    Diameter: "",
    HssDiameter: "",
    CutEnergy: "",
    Rotspeed: "",
    Feed: "",
  });

  const handlesubmit = async (e)=> {
    e.preventDefault();
    const str = JSON.stringify(data)

    const {result} = ( await axios.get('/question3', {
      headers: {
        'data': str
      }
    }) ).data

    console.log(result)

    setspeed('Cutting speed = ' + result.velocity + ' m/min')
    setfeedrate('Feed rate = ' + result.feed_rate + ' mm/min')
    setmrr('Material removal rate = '+ result.Mrr)
    setpower('Cutting power = ' + result.Power + ' W')
    settorque('Cutting torque = ' + result.torque + 'N-m')
    setdone("done")

  }

  return (
    <>
      <div className="Question3">
        {/* Heading */}
        <div className="Question3Heading">Introduction on Machining</div>
        {/* sample off question  */}
        <div className="Question3Sample">
        A steel plate is having a thickness of 50 mm. It has a pre-existing hole of diameter 6 mm. The hole diameter is enlarged with a HSS twist drill having a diameter of 12 mm. The specific cutting energy is 1 GJ/m<sup>3</sup>. The rotational speed of the drill is 600 rpm. The feed is 0.1 mm/rev. Determine cutting speed in m/min, feed rate in mm/min, material removal rate in mm<sup>3</sup>/min, cutting power in W and cutting torque in N-m.
        </div>

        {/* // form for user inputs */}
        
        <div className="Userinputs">
          <div className="Image1">
            <img src={image1} alt="" />
          </div>

          <div>
          <form onSubmit={handlesubmit}>
          <div className="Thickness">
            <label htmlFor="Thickness"> Thickness </label>
            <div>
              <input
                type="number"
                id="Thickness"
                placeholder="Enter Thickness (mm)"
                value={data.Thickness}
                onChange={(e) => setData({...data, Thickness: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="Diameter">
            <label htmlFor="Diameter">Diameter of Hole</label>
            <div>
              <input
                type="number"
                id="Diameter"
                placeholder="Enter Diameter of hole (mm)"
                value={data.Diameter}
                onChange={(e) => setData({...data, Diameter: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="HssDiameter">
            <label htmlFor="HssDiameter">HSS twist drill diameter</label>
            <div>
              <input
                type="number"
                id="HssDiameter"
                placeholder="Enter HSS twist drill diameter (mm)"
                value={data.HssDiameter}
                onChange={(e) => setData({...data, HssDiameter: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="CutEnergy">
            <label htmlFor="CutEnergy">Specific cutting energy</label>
            <div>
              <input
                type="number"
                id="CutEnergy"
                placeholder="Enter specific cutting energy (Gj/m3)"
                value={data.CutEnergy}
                onChange={(e) => setData({...data, CutEnergy: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="Rotspeed">
            <label htmlFor="Rotspeed">Rotational speed</label>
            <div>
              <input
                type="number"
                id="Rotspeed"
                placeholder="Enter Rotational speed (rpm)"
                value={data.Rotspeed}
                onChange={(e) => setData({...data, Rotspeed: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="Feed">
            <label htmlFor="Feed">Feed</label>
            <div>
              <input
                type="number"
                id="Feed"
                placeholder="Enter Feed (mm/rev)"
                value={data.Feed}
                onChange={(e) => setData({...data, Feed: e.target.value})}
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
            <img src={image2} alt="" />
          </div>
        </div>


          {/* <div className="Answer3">
          <div className="answer3text">
            Calculate Answer
          </div>
        </div> */}

        <div className="Answer3">
          <div>{speed}</div>
          <div>{feedrate}</div>

          <div>
      {done == "" ? (
        <p> </p>
      ) : (
        <p> {mrr} mm<sup>3</sup>/min</p>
      )}
    </div>
          
          {/* <div>{mrr} mm<sup>3</sup>/min</div> */}
          <div>{power}</div>
          <div>{torque}</div>
        </div>
      </div>
    </>
  );
}

export default Question3;
