import prisma from "../db.js";

export const getAllUsers = async () => {
  return prisma.user.findMany();
};

export const getUserById = async (id) => {
  return prisma.user.findUnique({
    where: { id: Number(id) },
  });
};

export const createUser = async (data) => {
  return prisma.user.create({ data });
};

export const updateUser = async (id, data) => {
  return prisma.user.update({
    where: {
      id: Number(id),
    },
    data,
  });
};

export const deleteUser = async (id) => {
  return prisma.user.delete({
    where: {
      id: Number(id),
    },
  });
};
