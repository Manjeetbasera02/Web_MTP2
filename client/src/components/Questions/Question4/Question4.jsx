import React, { useState } from "react";
import "./Question4.css";

import image1 from "./Question4.image.jpg";
import image2 from "./image.jpg";

import axios from "axios";

function Question4() {
  const [answer, setAnswer] = useState("Calculate answer");
  const [data, setData] = useState({
    C: "",
    F_by_N: "",
    Gama: "",
    Torque: "",
    t: "",
    s: "",
    C_w: "",
    K_w: "",
    P_w: "",
    n: "",
    V_c: "",
    Theta_amb: "",
  });

  const handlesubmit = async (e) => {
    e.preventDefault();
    const str = JSON.stringify(data);
    const { Shear_zone_temp } = (
      await axios.get("/question4", {
        headers: {
          data: str,
        },
      })
    ).data;

    setAnswer("Shear zone Temperature = " + Shear_zone_temp);

    console.log(Shear_zone_temp);
  };

  return (
    <>
      <div className="Question4">
        {/* Heading */}
        <div className="Question4Heading">Cutting Temperature</div>
        {/* sample off question  */}
        <div className="Question4Sample">
          {/* C=85, F/N=0.5, Y=+10, Ts = 500MPa, t=4mm, s=0.25mm/rev, Cw=500J/KgK, Kw=50W/mK, Pw=7800kg/m3, n=0.95, Vc=3m/s. 90% of the heat enters the clip from the primary shear zone. Estimate shear zone temp if 0amb = 30 c */}
          C=85<sup>o</sup>, F/N=0.5, γ<sub>0</sub> =+10<sup>o</sup>, τ
          <sub>s</sub> = 500 MPa, t=4mm, s=0.25mm/rev, C<sub>w</sub>=500J/KgK, K
          <sub>w</sub>=50W/mK, ρ<sub>w</sub>
          =7800kg/m<sup>3</sup>, η=0.95, V<sub>c</sub>=3m/s. 90% of the heat
          enters the chip from the primary shear zone. Estimate shear zone temp
          if θ<sub>amb</sub> = 30°C.
        </div>

        {/* // form for user inputs */}

        <div className="Userinputs">
          <div className="Image1">
            <img src={image1} alt="" />
          </div>

          <div>
            <form onSubmit={handlesubmit}>
              <div className="C">
                <label htmlFor="C"> C </label>
                <div>
                  <input
                    type="number"
                    id="C"
                    placeholder="Enter C (deg))"
                    value={data.C}
                    onChange={(e) => setData({ ...data, C: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="F_by_N">
                <label htmlFor="F_by_N">F/N</label>
                <div>
                  <input
                    type="number"
                    id="F_by_N"
                    placeholder="Enter F/N "
                    value={data.F_by_N}
                    onChange={(e) =>
                      setData({ ...data, F_by_N: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="γ">
                <label htmlFor="Gama">
                  γ<sub>0</sub>
                </label>
                <div>
                  <input
                    type="number"
                    id="Gama"
                    placeholder="Enter γo (deg)"
                    value={data.Gama}
                    onChange={(e) => setData({ ...data, Gama: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="Torque">
                <label htmlFor="Torque">
                  τ<sub>s</sub>
                </label>
                <div>
                  <input
                    type="number"
                    id="Torque"
                    placeholder="Enter τs (MPa)"
                    value={data.Torque}
                    onChange={(e) =>
                      setData({ ...data, Torque: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="t">
                <label htmlFor="t">t</label>
                <div>
                  <input
                    type="number"
                    id="t"
                    placeholder="Enter t (mm)"
                    value={data.t}
                    onChange={(e) => setData({ ...data, t: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="s">
                <label htmlFor="s"> s </label>
                <div>
                  <input
                    type="number"
                    id="s"
                    placeholder="Enter s (mm/rev)"
                    value={data.s}
                    onChange={(e) => setData({ ...data, s: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="C_w">
                <label htmlFor="C_w">
                  C<sub>w</sub>
                </label>
                <div>
                  <input
                    type="number"
                    id="C_w"
                    placeholder="Enter Cw (J/KgK)"
                    value={data.C_w}
                    onChange={(e) => setData({ ...data, C_w: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="K_w">
                <label htmlFor="K_w">
                  {" "}
                  K<sub>w</sub>{" "}
                </label>
                <div>
                  <input
                    type="number"
                    id="K_w"
                    placeholder="Enter Kw (W/mK)"
                    value={data.K_w}
                    onChange={(e) => setData({ ...data, K_w: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="P_w">
                <label htmlFor="P_w">
                  {" "}
                  ρ<sub>w</sub>{" "}
                </label>
                <div>
                  <input
                    type="number"
                    id="P_w"
                    placeholder="Enter ρw "
                    value={data.P_w}
                    onChange={(e) => setData({ ...data, P_w: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="n">
                <label htmlFor="n"> η</label>
                <div>
                  <input
                    type="number"
                    id="n"
                    placeholder="Enter η"
                    value={data.n}
                    onChange={(e) => setData({ ...data, n: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="V_c">
                <label htmlFor="V_c">
                  {" "}
                  V<sub>c</sub>{" "}
                </label>
                <div>
                  <input
                    type="number"
                    id="V_c"
                    placeholder="Enter Vc (m/s)"
                    value={data.V_c}
                    onChange={(e) => setData({ ...data, V_c: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="Theta_amb">
                <label htmlFor="Theta_amb">
                  {" "}
                  θ<sub>amb</sub>
                </label>
                <div>
                  <input
                    type="number"
                    id="Theta_amb"
                    placeholder="Enter θamb (deg C)"
                    value={data.Theta_amb}
                    onChange={(e) =>
                      setData({ ...data, Theta_amb: e.target.value })
                    }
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

        <div className="Answer4">
          <div className="answer4text">
            {answer} <sup>o</sup>C
          </div>
        </div>
      </div>
    </>
  );
}

export default Question4;
