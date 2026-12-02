import type { Request, Response } from "express";
import * as userService from "../services/user.services";

export const createCustomer = async (req: Request, res: Response) => {
  try {
    const { name, number } = req.body;
    if (!name || !number) {
      res.status(400).json({ message: "Name and number are required" });
      return;
    }

    const user = await userService.createCustomer(name, number);
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: "Failed to create user", error });
  }
};

export const getAllCustomers = async (_req: Request, res: Response) => {
  try {
    const users = await userService.getAllCustomers();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users", error });
  }
};

export const getCustomerById = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const user = await userService.getCustomerById(id);

    if (!user) {
      res.status(404).json({ message: "Customer not found" });
      return;
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch user", error });
  }
};

export const updateCustomer = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const { name, number } = req.body;

    const updated = await userService.updateCustomer(id, {
      ...(name !== undefined && { name }),
      ...(number !== undefined && { number }),
    });

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update user", error });
  }
};

export const deleteCustomer = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    await userService.deleteCustomer(id);
    res.status(200).json({ message: "Customer deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete user", error });
  }
};