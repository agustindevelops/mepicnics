const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const post = async (req, res) => {
  try {
    const { contactMethod, contactData, question } = req.body;
    const response = await prisma.question.create({
      data: {
        contactMethod,
        contactData,
        question,
      },
    });
    return res.status(200).json(response);
  } catch (e) {
    return res.status(400).json(e);
  }
};

export default post;
