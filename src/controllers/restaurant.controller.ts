import type { Request, Response } from "express";
import * as restaurantService from "../services/restaurant.services";

export const createRestaurant = async (req: Request, res: Response) => {
  try {
    const { name, description, isOpen } = req.body;
    if (!name) {
      res.status(400).json({ message: "Restaurant name is required" });
      return;
    }

    const restaurant = await restaurantService.createRestaurant(
      name,
      description,
      isOpen
    );
    res.status(201).json(restaurant);
  } catch (error) {
    res.status(500).json({ message: "Failed to create restaurant", error });
  }
};

export const getRestaurants = async (req: Request, res: Response) => {
  try {
    const isOpenQuery = req.query.isOpen;
    let isOpenFilter: boolean | undefined = undefined;

    if (isOpenQuery === "true") isOpenFilter = true;
    if (isOpenQuery === "false") isOpenFilter = false;

    const restaurants = await restaurantService.getRestaurants(isOpenFilter);
    res.status(200).json(restaurants);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch restaurants", error });
  }
};

export const getRestaurantById = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const restaurant = await restaurantService.getRestaurantById(id);

    if (!restaurant) {
      res.status(404).json({ message: "Restaurant not found" });
      return;
    }

    res.status(200).json(restaurant);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch restaurant", error });
  }
};

export const updateRestaurant = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const { name, description, isOpen } = req.body;

    const updated = await restaurantService.updateRestaurant(id, {
      ...(name !== undefined && { name }),
      ...(description !== undefined && { description }),
      ...(isOpen !== undefined && { isOpen }),
    });

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update restaurant", error });
  }
};

export const deleteRestaurant = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    await restaurantService.deleteRestaurant(id);
    res.status(200).json({ message: "Restaurant deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete restaurant", error });
  }
};