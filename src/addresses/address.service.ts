import { PrismaClient } from "@prisma/client";
import { generateShortCode } from "../../utils/generateShortCode";

const prisma = new PrismaClient();

export const createAddress = async (userId: string, data: any) => {
  return prisma.address.create({
    data: {
      ...data,
      userId,
      shortCode: generateShortCode()
    }
  });
};

export const getAddresses = async (userId: string) => {
  return prisma.address.findMany({ where: { userId } });
};

export const getByCode = async (code: string) => {
  return prisma.address.findUnique({
    where: { shortCode: code }
  });
};
