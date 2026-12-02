import { Router } from "express";
import * as restaurantController from "../controllers/restaurant.controller";

const router: Router = Router();

router.post("/", restaurantController.createRestaurant);
router.get("/", restaurantController.getRestaurants);
router.get("/:id", restaurantController.getRestaurantById);
router.patch("/:id", restaurantController.updateRestaurant);
router.delete("/:id", restaurantController.deleteRestaurant);

export default router;