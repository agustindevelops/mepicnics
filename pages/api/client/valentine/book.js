const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const patch = async (req, res) => {
  try {
    const eventObjData = req.body.data.object;
    if (eventObjData.object === "checkout.session") {
      const id = eventObjData.metadata.timeSlot;
      const response = await prisma.valentineDate.update({
        where: {
          id,
        },
        data: {
          isBooked: true,
        },
      });
      return res.status(200).json(response);
    }
    return res.status(406).json("Wrong Event");
  } catch (e) {
    return res.status(400).json(e);
  }
};

export default patch;
