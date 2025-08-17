const question2Controller = (req, res) => {
  // backend gets data in headers.key in form of string
  try {
    const {
      OuterDiameter,
      InnerDiameter,
      Spindlespeed,
      Feed,
      Depthcut,
      Approach,
      Overtravel,
      Toollife,
      Toolchange,
      Idletime,
      Overhead,
      Facingcost,
      Edges
    } = JSON.parse(req.headers.data);


    const tooling_cost_per_change = parseFloat(Facingcost) / parseFloat(Edges)

    const length_tool_travel = parseFloat(Approach) + ( parseFloat(OuterDiameter) - parseFloat(InnerDiameter) ) /2 + parseFloat(Overtravel)

    const feed_rate = parseFloat(Feed) * parseFloat(Spindlespeed)

    const machining_time = length_tool_travel / feed_rate

    const cycle_time = machining_time + parseFloat(Idletime) + machining_time * parseFloat(Toolchange) / parseFloat(Toollife)

    let cost_per_piece = parseFloat(Overhead) / 60 * cycle_time + tooling_cost_per_change * machining_time / parseFloat(Toollife)

    cost_per_piece = ( Math.round(cost_per_piece * 100) ) /100

    res.status(200).json({
        cost_per_piece
    })

  } catch (error) {
    res.status(500).json("Internal server error : ", error.message);
  }
};

module.exports = { question2Controller };
