import { format } from "date-fns";

const organizeByDate = (dateInfoList) => {
  const organizedTimes = [];

  dateInfoList.forEach((dateInfo) => {
    const { startTime } = dateInfo;
    const longLocalizedDate = format(new Date(startTime), "PPPP");

    const foundIndex = organizedTimes.findIndex(
      ({ date }) => date === longLocalizedDate
    );

    if (foundIndex === -1)
      return organizedTimes.push({
        date: longLocalizedDate,
        times: [dateInfo],
      });

    organizedTimes[foundIndex].times.push(dateInfo);
  });

  return organizedTimes;
};

export default organizeByDate;
