export const convertDate = (dateString: string) => {
    dateString = String(dateString);
    const year = Number(dateString.slice(0, 4));
    const month = Number(dateString.slice(4, 6)) - 1;
    const day = Number(dateString.slice(6, 8));
    let monthName = new Date(year, month, day).toLocaleDateString('en-US', {
      month: 'short',
    });
    return `${day} ${monthName} ${year} `;
  };