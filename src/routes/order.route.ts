import { Router } from "express";
import * as orderController from "../controllers/order.controller";

const router: Router = Router();

router.post("/", orderController.createOrder);
router.get("/", orderController.getOrders);
router.delete("/:id", orderController.deleteOrder);
export default router;