const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const dates = [9, 10, 11, 12, 13, 14, 15];
const times = [
  { start: { hours: 10, minutes: 0 }, end: { hours: 12, minutes: 0 } },
  { start: { hours: 13, minutes: 0 }, end: { hours: 15, minutes: 0 } },
  { start: { hours: 16, minutes: 0 }, end: { hours: 18, minutes: 0 } },
];

const valentinesDates = [];

dates.forEach((d) => {
  times.forEach(({ start, end }) => {
    valentinesDates.push({
      startTime: new Date(2023, 1, d, start.hours, start.minutes),
      endTime: new Date(2023, 1, d, end.hours, end.minutes),
    });
  });
});

async function main() {
  console.info(`Start seeding ...`);
  for (const date of valentinesDates) {
    await prisma.valentineDate.create({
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
