import _ from "lodash";

const displayDate = (d = new Date()) => {
  d = _.isDate(d) ? d : new Date(d);
  return `${days[d.getDay()]} ${months[d.getMonth()]} ${d.getDate()}`;
};

const timeToReadableTime = (time = new Date()) => {
  time = _.isDate(time) ? time : new Date(time);
  const hour = ((time.getHours() + 11) % 12) + 1;
  const ampm = time.getHours() < 12 ? "AM" : "PM";
  const minutes = time.getMinutes();
  return `${hour}:${minutes < 10 ? "00" : minutes} ${ampm}`;
};

const displayTime = (timeStart = new Date(), timeEnd = new Date()) => {
  timeStart = _.isDate(timeStart) ? timeStart : new Date(timeStart);
  timeEnd = _.isDate(timeEnd) ? timeEnd : new Date(timeEnd);

  return `${timeToReadableTime(timeStart)} - ${timeToReadableTime(timeEnd)}`;
};

export { displayDate, displayTime, timeToReadableTime };

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
