import prisma from "prisma/client";

export const getAvailableDates = async (_, res) => {
  return await prisma.valentineDate.findMany({
    orderBy: [
      {
        startTime: "asc",
      },
    ],
  });
};

export default async function handler(req, res) {
  try {
    const jsonData = await getAvailableDates();
    res.status(200).json(jsonData);
  } catch (e) {
    return res.status(400).json(e);
  }
}
