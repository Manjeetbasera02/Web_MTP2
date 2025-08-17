import React, { useState } from "react";
import "./Question7.css";

import image1 from './Question7.image.jpg'
import image2 from '../../../Images/image2.jpg'

import axios from "axios";

function Question7() {
  const [answer, setAnswer] = useState("Calculate answer");
  const [data, setData] = useState({
    speed: "",
    pinion: "",
    module: "",
    rpm: "",
  });

  const handlesubmit = async (e)=> {
    e.preventDefault();
    const str = JSON.stringify(data)
    const {Feed_rate, Feed} = ( await axios.get('/question7' , {
      headers : {
        'data': str
      }
    }) ).data

    console.log(Feed_rate, Feed)

    setAnswer('Feed rate and feed are ' + Feed_rate + ' mm/min, ' + Feed + ' mm/rev respectively')
    
    console.log(Feed_rate, Feed)
  }

  return (
    <>
      <div className="Question7">
        {/* Heading */}
        <div className="Question7Heading">Kinematics of Lathe</div>
        {/* sample off question  */}
        <div className="Question7Sample">
        The spindle speed of a centre lathe is 120π rpm. The pinion responsible for longitudinal feed has 16 teeth and a module of 1.5 rpm. It is rotating at 0.5rpm. Determine the feed rate in mm/min and feed in mm/rev.
        </div>

        {/* // form for user inputs */}

        <div className="Userinputs">
          <div className="Image1">
            <img src= {image1} alt="" />
          </div>

          <div>
          <form onSubmit={handlesubmit}>
          <div className="speed">
            <label htmlFor="speed"> Spindle speed  </label>
            <div>
              <input
                type="number"
                id="speed"
                placeholder="Enter spindle speed in (rpm)"
                value={data.speed}
                onChange={(e) => setData({...data, speed: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="pinion">
            <label htmlFor="pinion">Pinion for longitudinal feed</label>
            <div>
              <input
                type="number"
                id="pinion"
                placeholder="Enter pinion teeth "
                value={data.pinion}
                onChange={(e) => setData({...data, pinion: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="module">
            <label htmlFor="module">module</label>
            <div>
              <input
                type="number"
                id="module"
                placeholder="Enter module"
                value={data.module}
                onChange={(e) => setData({...data, module: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="rpm">
            <label htmlFor="rpm"> Rotating speed </label>
            <div>
              <input
                type="number"
                id="rpm"
                placeholder="Enter rotating speed (rpm)"
                value={data.rpm}
                onChange={(e) => setData({...data, rpm: e.target.value})}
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
            <img src= "" alt="" />
          </div>
        </div>

        

        <div className="Answer7">
          <div className="answer7text">
          {answer}
          </div>
        </div>
      </div>
    </>
  );
}

export default Question7;
