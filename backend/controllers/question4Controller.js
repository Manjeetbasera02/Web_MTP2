const question4Controller = (req, res) => {
    // backend gets data in headers.key in form of string
    try {
      const { 
        C,
        F_by_N,
        Gama,
        Torque,
        t,
        s,
        C_w,
        K_w,
        P_w,
        n,
        V_c,
        Theta_amb
      } = JSON.parse(req.headers.data);
  
      const eta = (Math.atan(parseFloat(F_by_N))) * 180 / Math.PI;

      const Beta_not = ( parseFloat(C) + parseFloat(Gama) - eta ) / 2;

      let P_z = parseFloat(t)*parseFloat(s)*parseFloat(Torque) * Math.cos(( eta - parseFloat(Gama) )*Math.PI / 180) / Math.sin(Beta_not * Math.PI / 180);

      P_z /= Math.cos((eta - parseFloat(Gama) + Beta_not) * Math.PI / 180)

      let P_s = parseFloat(t) * parseFloat(s) * parseFloat(Torque)

      P_s /= Math.sin(Beta_not * Math.PI / 180)

      let V_s = parseFloat(V_c) * Math.cos(parseFloat(Gama) * Math.PI / 180) / Math.cos((Beta_not - parseFloat(Gama))* Math.PI / 180)

      let theta_s = parseFloat(n) * P_s * V_s * 0.9 * 1000000 / parseFloat(t) / parseFloat(s) / parseFloat(V_c) / parseFloat(P_w) / parseFloat(C_w)

      const Shear_zone_temp = Math.round((theta_s + parseFloat(Theta_amb)) * 100) / 100;

      console.log(Shear_zone_temp)
  
      res.status(200).json(
          {
            Shear_zone_temp
          }
      )
  
    } catch (error) {
      res.status(500).json("Internal server error : ", error.message);
    }
  };
  
  module.exports = { question4Controller };
  