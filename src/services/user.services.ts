import { prisma } from "../prisma";

export const createCustomer = async (name: string, number: string) => {
  return await prisma.user.create({
    data: { name, number },
  });
};

export const getAllCustomers = async () => {
  return await prisma.user.findMany();
};

export const getCustomerById = async (id: string) => {
  return await prisma.user.findUnique({
    where: { id },
  });
};

export const updateCustomer = async (
  id: string,
  data: { name?: string; number?: string }
) => {
  return await prisma.user.update({
    where: { id },
    data,
  });
};

export const deleteCustomer = async (id: string) => {
  return await prisma.user.delete({
    where: { id },
  });
};