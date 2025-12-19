import { prisma } from "../../libs/prisma.js";

export const upsertUser = async (name: string, email: string) => {
  return prisma.user.upsert({
    where: { email },
    create: { name, email },
    update: { name }, // email should not change
  });
};
