const question3Controller = (req, res) => {
  // backend gets data in headers.key in form of string
  try {
    const { 
        Thickness, 
        Diameter, 
        HssDiameter, 
        CutEnergy, 
        Rotspeed, 
        Feed
    } = JSON.parse(req.headers.data);

    let velocity = Math.PI * parseFloat(HssDiameter) * parseFloat(Rotspeed) / 1000

    velocity = (Math.round(velocity * 100))/100

    let feed_rate = parseFloat(Feed) * parseFloat(Rotspeed)

    feed_rate = (Math.round(feed_rate * 100))/100

    let Mrr = Math.PI / 4 * (parseFloat(HssDiameter)*parseFloat(HssDiameter) - parseFloat(Diameter)*parseFloat(Diameter)) * feed_rate

    Mrr = (Math.round(Mrr * 100))/100

    let Power = Mrr / 60 * parseFloat(CutEnergy)

    Power = (Math.round(Power * 100))/100

    let torque = Power / (2 * Math.PI * parseFloat(Rotspeed) / 60) 

    torque = (Math.round(torque * 100))/100

    res.status(200).json(
        {
            result: {
            velocity,
            feed_rate,
            Mrr,
            Power,
            torque
            }
        }
    )

  } catch (error) {
    res.status(500).json("Internal server error : ", error.message);
  }
};

module.exports = { question3Controller };
