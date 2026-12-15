import { getBooking } from "@/lib/cloud-storage";
import { Download, Film, Share2 } from "lucide-react";
import { notFound } from "next/navigation";
import { getMovieDetails } from "@/libs/tmdb";
import { QRCodeSVG } from "qrcode.react";
import { DownShare } from "./DownShar";


const TicketDetail = async ({ params, searchParams }: PageProps<"/ticket/[id]">) => {
  const { id } = await params;
  const search = await searchParams;

  const booking = await getBooking(id);

  if (!booking) {
    notFound();
  }

  const movie = await getMovieDetails(booking.movieId);
  if (!movie) {
  notFound();
}

  const qr = search.qr ?? "";
 

  return (
    <div>
      
      <DownShare booking={booking} movie={movie} />
   </div>
    
    
  );
};

export default TicketDetail;
