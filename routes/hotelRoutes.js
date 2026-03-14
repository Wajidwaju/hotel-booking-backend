import express from "express";

const app = express();
import  {getHotels,getRandomhotels,getHotelbyid,gethotel,bestHotel,hotelyouLike}  from "../controllers/hotelController.js";
const router = express.Router();

router.get("/search-hotels/:keyword",getHotels);
router.get("/hotels/random", getRandomhotels);
router.get("/hotels/:id",getHotelbyid);
router.get("/hotels",gethotel);
router.get("/best-hotels",bestHotel);
router.get("/hotelsyouLike",hotelyouLike);




export default router;
