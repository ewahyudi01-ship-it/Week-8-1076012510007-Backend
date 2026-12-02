import { prisma } from "../prisma";

const formatOrderWithEta = <
  T extends {
    itemCount: number;
    orderedAt?: Date;
    createdAt?: Date;
  },
>(
  order: T
) => {
  const orderTime = order.orderedAt ?? order.createdAt ?? new Date();
  const estimatedMinutes = order.itemCount * 10 + 10;
  const estimatedArrivalTime = new Date(
    orderTime.getTime() + estimatedMinutes * 60 * 1000
  );

    return {
    ...order,
    eta: estimatedMinutes,
    estimatedArrivalTime,
  };
};

export const createOrder = async (
  userId: string,
  restaurantId: string,
  itemCount: number
) => {
  const order = await prisma.order.create({
    data: {
      userId,
      restaurantId,
      itemCount,
    },
    include: {
      user: true,
      restaurant: true,
    },
  });

  return formatOrderWithEta(order);
};

export const getOrders = async (filter: {
  userId?: string;
  restaurantId?: string;
}) => {
  const orders = await prisma.order.findMany({
    where: {
      ...(filter.userId && { userId: filter.userId }),
      ...(filter.restaurantId && { restaurantId: filter.restaurantId }),
    },
    include: {
      user: true,
      restaurant: true,
    },
  });

  return orders.map(formatOrderWithEta);
};

export const deleteOrder = async (id: string) => {
  return await prisma.order.delete({
    where: {
      id,
    },
  });
};