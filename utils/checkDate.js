export default (dateMonthString) => {
  const months = {
    january: 0,
    february: 1,
    march: 2,
    april: 3,
    may: 4,
    june: 5,
    july: 6,
    august: 7,
    september: 8,
    october: 9,
    november: 10,
    december: 11,
  };

  const dateMonthArray = dateMonthString.toLowerCase().split(" ");
  let isPassed = false;

  if (dateMonthArray.length === 2) {
    const date = parseInt(dateMonthArray[0]);
    const month = months[dateMonthArray[1]];

    if (!isNaN(date) && month !== undefined) {
      const currentDate = new Date();
      const year = currentDate.getFullYear();
      const selectedDate = new Date(year, month, date);

      // checks if the current date has already been passed
      if (selectedDate < currentDate) {
        isPassed = true;
      }
    }
  }

  return isPassed;
};
