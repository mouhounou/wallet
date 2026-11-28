import axios from "axios";


const api = axios.create({
   baseURL: process.env.NEXT_PUBLIC_API_URL
})

export default api


export const formatDate = (dateString: string): string => {
   const date = new Date(dateString);
   const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
   };
   return date.toLocaleDateString(undefined, options);
}