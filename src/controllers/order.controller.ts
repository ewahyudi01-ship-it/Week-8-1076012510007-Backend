import type { Request, Response } from "express";
import * as orderService from "../services/order.services";

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { userId, restaurantId, itemCount } = req.body;

    if (!userId || !restaurantId || !itemCount || itemCount < 1) {
      res.status(400).json({
        message: "userId, restaurantId, and valid itemCount (>= 1) are required",
      });
      return;
    }

    const order = await orderService.createOrder (userId, restaurantId, Number(itemCount));
    res.status(201).json(order);

  } catch (error) {

    res.status(500).json({ message: "Failed to create order", error });
  }
};

export const getOrders = async (req: Request, res: Response) => {
  try {
    const userId =
      typeof req.query.userId === "string" ? req.query.userId : undefined;
    const restaurantId =
      typeof req.query.restaurantId === "string"
        ? req.query.restaurantId
        : undefined;

    const orders = await orderService.getOrders({
      ...(userId !== undefined && { userId }),
      ...(restaurantId !== undefined && { restaurantId }),
    });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders", error });
  }
};

export const deleteOrder = async (req: Request,res: Response) => {
  try {
    const { id } = req.params;

    if (typeof id !== "string") {
      res.status(400).json({ message: "Invalid order ID" });
      return;
    }

    const order = await orderService.deleteOrder(id);

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: "Failed to delete order" });
  }
};