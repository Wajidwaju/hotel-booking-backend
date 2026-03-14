import db from "../config/db.js";

 // Endpoint 1 → Hotel details by keyword
export const getHotels = (req, res) => {
  const keyword = req.params.keyword;
  if (keyword.length < 3) { // check minimum 3 letters
    return res.json({
      message: "Please type at least 3 letters"
    });
  }
  const sql = ` 
    SELECT * FROM hotels
    WHERE name LIKE ?
  `;
  const values = [`%${keyword}%`];
  db.query(sql, values, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(result);
  });
 };

 // Endpoint 2 → hotels by id
export const getHotelbyid = (req,res) => {
  const id = req.params.id;
  db.query("SELECT * FROM hotels WHERE id = ?", [id], (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
};

// Endpoint 3 → Random hotels
export const getRandomhotels = (req,res) => {
db.query(`
  SELECT  
  id,name,type,images,location_rating,prices overall_rating,address,ratings,hotel_class,reviews,gps_coordinates FROM hotels ORDER BY RAND() LIMIT 4
  `,(err,result)=>{
if(err) return res.json(err);
res.json(result);
});
}

// Endpoint 4 → Hotel details by name
export const gethotel = (req,res)=>{

db.query(`
  SELECT id,name 
   FROM hotels
  `,[],(err,result)=>{
if(err) return res.json(err);
res.json(result);
});
}

 // Endpoint 5 → best hotels
export const bestHotel = (req,res) => {
  const id = req.params.id;
  db.query(`
     SELECT name FROM hotels WHERE name IN (?, ?)
      `,
  ["Cheers Lighthouse", "Tribe Paris Pantin"],
   (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
};
// Endpoint 4 → Hotel details by name
export const hotelyouLike = (req,res)=>{

db.query(`
  SELECT name,prices,gps_coordinates
   FROM hotels
  `,[],(err,result)=>{
if(err) return res.json(err);
res.json(result);
});
}


