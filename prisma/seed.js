const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const dates = [11, 12, 13, 14];
const times = [
  { start: { hours: 10, minutes: 30 }, end: { hours: 12, minutes: 0 } },
  { start: { hours: 13, minutes: 0 }, end: { hours: 14, minutes: 30 } },
  { start: { hours: 15, minutes: 30 }, end: { hours: 17, minutes: 0 } },
];

const valentinesDates = [];

dates.forEach((d) => {
  times.forEach(({ start, end }) => {
    valentinesDates.push({
      startTime: new Date(2022, 1, d, start.hours, start.minutes),
      endTime: new Date(2022, 1, d, end.hours, end.minutes),
    });
  });
});

async function main() {
  console.log(`Start seeding ...`);
  for (const date of valentinesDates) {
    const contents = await prisma.valentineDate.create({
      data: date,
    });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
