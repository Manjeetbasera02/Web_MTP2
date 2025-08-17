import React from "react";
import "./Question2.css";
import { useState } from "react";

import image1 from './Question2image.jpg'
import image2 from './image.jpg'

import axios from 'axios'

function Question2() {
  const [answer, setAnswer] = useState("Calculate answer");
  const [data, setData] = useState({
    OuterDiameter: "",
    InnerDiameter: "",
    Spindlespeed: "",
    Feed: "",
    Depthcut: "",
    Approach: "",
    Overtravel: "",
    Toollife: "",
    Toolchange: "",
    Idletime: "",
    Overhead: "",
    Facingcost: "",
    Edges: "",
  });

  const handlesubmit = async (e)=> {
    e.preventDefault();
    const str = JSON.stringify(data);

    const {cost_per_piece} = ( await axios.get('/question2', {
      headers: {
        'data': str
      }
    }) ).data

    console.log(cost_per_piece);

    setAnswer("Cost per piece = " + cost_per_piece + ' Rs')
  }

  return (
    <>
      <div className="Question2">
        {/* Heading */}
        <div className="Question2Heading">
        Machining time and Machining economics 2
        </div>
        {/* sample off question  */}
        <div className="Question2Sample">
          Determine the cost per piece of a facing operation of disc with an
          outer diameter 0f 200 mm and inner diameter of 50 mm in a centre
          length at a constant spindle speed 200 rpm, feed of 0.08 mm/rev and
          depth of cut 1 mm. The approach length is 5 mm and the overtravel is 2
          mm. The tool life is 15 min. The tool change time is 2 min and idle
          time is 5 min. The overhead cost is 320 Rs/hr and the cost of the
          facing insert is 300 Rs/insert. The insert has 4 cutting edges which can
          be used.
        </div>

        {/* // form for user inputs */}
        
        <div className="Userinputs">
          <div className="Image1">
            <img src={image1} alt="" />
          </div>

          <div>
          <form onSubmit={handlesubmit}>
          <div className="OuterDiameter">
            <label htmlFor="OuterDiameter">Outer Diameter </label>
            <div>
              <input
                type="number"
                id="OuterDiameter"
                placeholder="Enter Outer Diameter (mm)"
                value={data.OuterDiameter}
                onChange={(e) => setData({...data, OuterDiameter: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="InnerDiameter">
            <label htmlFor="InnerDiameter">Inner Diameter </label>
            <div>
              <input
                type="number"
                id="InnerDiameter"
                placeholder="Enter Inner Diameter (mm)"
                value={data.InnerDiameter}
                onChange={(e) => setData({...data, InnerDiameter: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="Spindlespeed">
            <label htmlFor="Spindlespeed">Spindle speed</label>
            <div>
              <input
                type="number"
                id="Spindlespeed"
                placeholder="Enter Spindle speed (rpm)"
                value={data.Spindlespeed}
                onChange={(e) => setData({...data, Spindlespeed: e.target.value})}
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

          <div className="Overhead">
            <label htmlFor="Overhead"> Over head cost</label>
            <div>
              <input
                type="number"
                id="Overhead"
                placeholder="Enter Overhead cost"
                value={data.Overhead}
                onChange={(e) => setData({...data, Overhead: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="Facingcost">
            <label htmlFor="Facingcost"> Facing inset cost</label>
            <div>
              <input
                type="number"
                id="Facingcost"
                placeholder="Enter Facing insert cost"
                value={data.Facingcost}
                onChange={(e) => setData({...data, Facingcost: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="Edges">
            <label htmlFor="Edges">Cutting Edges</label>
            <div>
              <input
                type="number"
                id="Edges"
                placeholder="Enter number of cutting Edges"
                value={data.Edges}
                onChange={(e) => setData({...data, Edges: e.target.value})}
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

        <div className="Answer2">
          <div className="answer2text">
          {answer}
          </div>
        </div>
      </div>
    </>
  );
}

export default Question2;
