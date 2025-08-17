const question1Controller = (req, res) => {
  // backend gets data in headers.key in form of string

  // console.log(req.headers.data)
  // return res.json("thank you")
  try {
    const {
      Diameter,
      Feed,
      Depthcut,
      Cutspeed,
      Approach,
      Overtravel,
      Lengthwp,
      Toollife,
      Toolchange,
      Idletime,
    } = JSON.parse(req.headers.data);

    const length_tool_travel =
      parseFloat(Approach) + parseFloat(Lengthwp) + parseFloat(Overtravel);

    const n =
      (1000 * parseFloat(Cutspeed) * 60) / (Math.PI * parseFloat(Diameter));

    const feed_rate = n * Feed;

    const machining_time = length_tool_travel / feed_rate;

    let cycle_time =
      machining_time +
      parseFloat(Idletime) +
      (machining_time * parseFloat(Toolchange)) / parseFloat(Toollife);

    // round off cycle time to 2 decimals
    cycle_time = Math.round(cycle_time * 100) / 100;

    res.status(200).json({
      cycle_time,
    });
  } 
  
  catch (error) {
    res.status(500).json("Internal server error : ", error.message);
  }
};

module.exports = { question1Controller };
