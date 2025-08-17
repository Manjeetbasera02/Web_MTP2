import React, { useState } from "react";
import "./Question1.css";

import image1 from './Question1.image.jpg'
import image2 from './image.jpg'

import axios from "axios";

function Question1() {
  const [answer, setAnswer] = useState("Calculate answer");
  const [data, setData] = useState({
    Diameter: "",
    Feed: "",
    Depthcut: "",
    Cutspeed: "",
    Approach: "",
    Overtravel: "",
    Lengthwp: "",
    Toollife: "",
    Toolchange: "",
    Idletime: "",
  });

  const handlesubmit = async (e)=> {
    e.preventDefault();
    const str = JSON.stringify(data)
    const {cycle_time} = ( await axios.get('/question1' , {
      headers : {
        'data': str
      }
    }) ).data

    setAnswer("Cycle time = " + cycle_time + ' min')

    console.log(cycle_time)
  }

  return (
    <>
      <div className="Question1">
        {/* Heading */}
        <div className="Question1Heading">Machining time and Machining economics 1</div>
        {/* sample off question  */}
        <div className="Question1Sample">
          Determine time per piece or cycle time in minutes for straight turning a
          cylindrical bar of 200 mm diameter at a feed, depth of cut and cutting
          speed of 0.2 mm/rev, 2mm and 1.2π m/s, respectively. Assume approach
          and overtravel to be 2 mm each. The length of the w/p is 800 mm.
          Tool life is 15 min. Tool change time is 1 min. Idle time is 0.5 min.
        </div>

        {/* // form for user inputs */}

        <div className="Userinputs">
          <div className="Image1">
            <img src= {image1} alt="" />
          </div>

          <div>
          <form onSubmit={handlesubmit}>
          <div className="Diameter">
            <label htmlFor="Diameter"> Diameter </label>
            <div>
              <input
                type="number"
                id="Diameter"
                placeholder="Enter Diameter (mm)"
                value={data.Diameter}
                onChange={(e) => setData({...data, Diameter: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="Feed">
            <label htmlFor="Feed">Feed rate</label>
            <div>
              <input
                type="number"
                id="Feed"
                placeholder="Enter Feed rate (mm/rev)"
                value={data.Feed}
                onChange={(e) => setData({...data, Feed: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="Depthcut">
            <label htmlFor="Depthcut">Depth of cut</label>
            <div>
              <input
                type="number"
                id="Depthcut"
                placeholder="Enter Depth of cut (mm)"
                value={data.Depthcut}
                onChange={(e) => setData({...data, Depthcut: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="Cutspeed">
            <label htmlFor="Cutspeed">Cutting speed</label>
            <div>
              <input
                type="number"
                id="Cutspeed"
                placeholder="Enter cutting speed (m/s)"
                value={data.Cutspeed}
                onChange={(e) => setData({...data, Cutspeed: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="Approach">
            <label htmlFor="Approach">Approach length</label>
            <div>
              <input
                type="number"
                id="Approach"
                placeholder="Enter Approach length (mm)"
                value={data.Approach}
                onChange={(e) => setData({...data, Approach: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="Overtravel">
            <label htmlFor="Overtravel">Over travel</label>
            <div>
              <input
                type="number"
                id="Overtravel"
                placeholder="Enter Over travel (mm)"
                value={data.Overtravel}
                onChange={(e) => setData({...data, Overtravel: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="Lengthwp">
            <label htmlFor="Lengthwp">Length of Work piece</label>
            <div>
              <input
                type="number"
                id="Lengthwp"
                placeholder="Enter Length of work piece (mm)"
                value={data.Lengthwp}
                onChange={(e) => setData({...data, Lengthwp: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="Toollife">
            <label htmlFor="Toollife">Tool Life</label>
            <div>
              <input
                type="number"
                id="Toollife"
                placeholder="Enter Tool life (min)"
                value={data.Toollife}
                onChange={(e) => setData({...data, Toollife: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="Toolchange">
            <label htmlFor="Toolchange"> Tool change time</label>
            <div>
              <input
                type="number"
                id="Toolchange"
                placeholder="Enter Tool change time (min)"
                value={data.Toolchange}
                onChange={(e) => setData({...data, Toolchange: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="Idletime">
            <label htmlFor="Idletime"> Idle time</label>
            <div>
              <input
                type="number"
                id="Idletime"
                placeholder="Enter Idle time (min)"
                value={data.Idletime}
                onChange={(e) => setData({...data, Idletime: e.target.value})}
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

export default Question1;
