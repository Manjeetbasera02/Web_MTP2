const question5Controller = (req, res) => {
    // backend gets data in headers.key in form of string
    try {
      const { 
        Orthogonal_rake,
        feed,
        depth_cut,
        speed,
        cutting_energy,
        friction_angle,
        groove_feed,
        groove_depth_cut,
        groove_angle,
        chip_reduction_coeff,
       } = JSON.parse(req.headers.data);
  
      const gama = parseFloat(Orthogonal_rake);
      const eta = parseFloat(friction_angle)

      const beta = 45 - eta + gama;

      const s = parseFloat(feed);
      const t = parseFloat(depth_cut);
      const V_c = parseFloat(speed);
      const U_c = parseFloat(cutting_energy);

      const P_z = U_c * V_c * s * t * 1000 / V_c;

      const T_s = P_z / t / s / (1/Math.tan(beta * Math.PI / 180) + 1)

      const new_beta = Math.atan(1/parseFloat(chip_reduction_coeff)) * 180 / Math.PI

      const Pxy = parseFloat(groove_feed) * parseFloat(groove_depth_cut) * T_s * (1/Math.tan(new_beta*Math.PI/180) - 1)

      const feed_force = Math.round ( Pxy * Math.cos(parseFloat(groove_angle)*Math.PI/180) * 100 ) / 100

      console.log(feed_force)
  
      res.status(200).json(
          {
            feed_force
          }
      )
  
    } catch (error) {
      res.status(500).json("Internal server error : ", error.message);
    }
  };
  
  module.exports = { question5Controller };
  