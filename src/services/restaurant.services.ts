import { prisma } from "../prisma";

export const createRestaurant = async (
  name: string,
  description?: string,
  isOpen: boolean = true
) => {
  return await prisma.restaurant.create({
    data: {
      name,
      description: description ?? null,
      isOpen,
    },
  });
};

export const getRestaurants = async (isOpen?: boolean) => {
  return await prisma.restaurant.findMany({
    ...(isOpen !== undefined && { where: { isOpen } }),
  });
};

export const getRestaurantById = async (id: string) => {
  return await prisma.restaurant.findUnique({
    where: { id },
  });
};

export const updateRestaurant = async (
  id: string,
  data: { name?: string; description?: string; isOpen?: boolean }
) => {
  return await prisma.restaurant.update({
    where: { id },
    data,
  });
};

export const deleteRestaurant = async (id: string) => {
  return await prisma.restaurant.delete({
    where: { id },
  });
};