const question7Controller = (req, res) => {
    // backend gets data in headers.key in form of string
    try {
      const { 
          speed, 
          pinion, 
          module, 
          rpm, 
      } = JSON.parse(req.headers.data);
  
  
     const m = parseFloat(module);
     const z = parseFloat(pinion);
     const n = parseFloat(rpm);

     const Feed_rate = Math.round (Math.PI * m * z * n * 100) / 100;

     const Feed = Math.round (Feed_rate / speed * 100)/100;
  
      res.status(200).json(
          {
            Feed_rate,
            Feed
          }
      )
  
    } catch (error) {
      res.status(500).json("Internal server error : ", error.message);
    }
  };
  
  module.exports = { question7Controller };
  