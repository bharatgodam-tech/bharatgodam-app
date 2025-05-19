export const convertDate = (dateString: string | number) => {
    dateString = String(dateString);
    const year = Number(dateString.slice(0, 4));
    const month = Number(dateString.slice(4, 6)) - 1;
    const day = Number(dateString.slice(6, 8));
    let monthName = new Date(year, month, day).toLocaleDateString('en-US', {
      month: 'short',
    });
    return `${day} ${monthName} ${year} `;
  };

  export function formaLoanDate(input) {
    const year = input.toString().slice(0, 4);
    const month = input.toString().slice(4, 6);
    const day = input.toString().slice(6, 8);
  
    const date = new Date(`${year}-${month}-${day}`);
  
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options);
  }
  

  export function formatDate(dateString: string): string {
    const date = new Date(dateString);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const day = date.getDate();
    const month = months[date.getMonth()];
  
    return `${day} ${month}`;
  }

  export const ReadDate = (dateString: string | number) => {
    dateString = String(dateString);
    const year = Number(dateString.slice(0, 4));
    const month = Number(dateString.slice(4, 6)) - 1;
    const day = Number(dateString.slice(6, 8));
    return `${day}-${month}-${year} `;
  };

  export function convertToReadableTime(time: number): string {
    const timeString = time.toString().padStart(6, '0'); // Ensure the string is 6 digits
    const hours = timeString.slice(0, 2);
    const minutes = timeString.slice(2, 4);

    return `${parseInt(hours, 10)}:${minutes}`;
}

export function timeAgo(date: Date): string {
  console.log(date);
  
  const now = new Date();
  const seconds = Math.floor((now.getTime() - new Date(date).getTime()) / 1000);
  
  const years = Math.floor(seconds / (3600 * 24 * 365));
  if (years > 0) return `${years} year${years > 1 ? 's' : ''} ago`;

  const months = Math.floor(seconds / (3600 * 24 * 30));
  if (months > 0) return `${months} month${months > 1 ? 's' : ''} ago`;

  const days = Math.floor(seconds / (3600 * 24));
  if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;

  const hours = Math.floor(seconds / 3600);
  if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;

  const minutes = Math.floor(seconds / 60);
  if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;

  return `Just now`;
}


export function formatDateIntoDD_MM_YYYY(dateInput: number) {
  const dateInputString = String(dateInput);

  const year = dateInputString.slice(0, 4);
  const month = dateInputString.slice(4, 6);
  const day = dateInputString.slice(6, 8);

  const months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  return `${day} ${months[parseInt(month, 10) - 1]} ${year}`;
}


