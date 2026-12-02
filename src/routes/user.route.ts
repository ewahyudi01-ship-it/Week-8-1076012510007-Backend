import { Router } from "express";
import * as userController from "../controllers/user.controller";

const router: Router = Router();

router.post("/", userController.createCustomer);
router.get("/", userController.getAllCustomers);
router.get("/:id", userController.getCustomerById);
router.patch("/:id", userController.updateCustomer);
router.delete("/:id", userController.deleteCustomer);

export default router;