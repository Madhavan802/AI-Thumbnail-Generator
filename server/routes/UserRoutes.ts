import { Request, Response , Router} from "express";
import { getThumbnailbyId, getUsersThumbnails } from "../controllers/UserControllers.js";
import protect from "../middlewares/auth.js";

const UserRouter=Router();

UserRouter.get('/thumbnails',protect,getUsersThumbnails);
UserRouter.get('/thumbnail/:id',protect,getThumbnailbyId);

export default UserRouter;