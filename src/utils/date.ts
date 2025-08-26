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

  export function formatDate(dateString: string | undefined | null): string {
    if (!dateString) {
      console.log('[formatDate] Empty date input');
      return 'N/A';
    }
    
    try {
      console.log('[formatDate] Formatting date:', dateString, 'Type:', typeof dateString);
      
      // Handle epoch timestamps in milliseconds or seconds
      if (typeof dateString === 'string') {
        // Check if it's a numeric string that might be a timestamp
        if (/^\d+$/.test(dateString)) {
          const timestamp = parseInt(dateString, 10);
          // Check if it's likely milliseconds (13 digits) or seconds (10 digits)
          if (timestamp <= 0) {
            console.warn('[formatDate] Zero or negative timestamp detected:', dateString);
            return 'N/A';
          } else if (timestamp < 10000000000) { // Less than 10 billion - likely seconds
            dateString = (timestamp * 1000).toString(); // Convert to milliseconds
            console.log('[formatDate] Converted seconds to milliseconds:', dateString);
          }
        }
      }
      
      // Create date object
      const date = new Date(dateString);
      
      // Check if date is valid
      if (isNaN(date.getTime())) {
        console.warn('[formatDate] Invalid date format:', dateString);
        return 'Invalid Date';
      }
      
      // Check if date is 1970-01-01 (epoch 0) or very close to it
      if (date.getFullYear() <= 1970 && date.getMonth() <= 0 && date.getDate() <= 31) {
        // Check if it's very close to the epoch
        const timestamp = date.getTime();
        if (timestamp < 2592000000) { // less than 30 days after epoch (in ms)
          console.warn('[formatDate] Near-epoch date detected:', dateString, 'timestamp:', timestamp);
          return 'N/A';
        }
      }
      
      // Check for future dates that are too far in the future (possible errors)
      const now = new Date();
      const oneYearFromNow = new Date();
      oneYearFromNow.setFullYear(now.getFullYear() + 1);
      
      if (date > oneYearFromNow) {
        console.warn('[formatDate] Date too far in future detected:', dateString);
        return 'Future Date';
      }
      
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const day = date.getDate();
      const month = months[date.getMonth()];
      const year = date.getFullYear();
      
      const formattedDate = `${day} ${month} ${year}`;
      console.log('[formatDate] Formatted result:', formattedDate);
      return formattedDate;
    } catch (error) {
      console.error('[formatDate] Error formatting date:', dateString, error);
      return 'Error';
    }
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
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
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


