import { getBooking } from "@/lib/cloud-storage";
import { Download, Film, Share2 } from "lucide-react";
import { notFound } from "next/navigation";
import { getMovieDetails } from "@/libs/tmdb";
import { QRCodeSVG } from "qrcode.react";
import { DownShare } from "./DownShar";
import { Badge } from "@/components/ui/badge";
import { Button, Input } from "@base-ui/react";
import { TicketCheckin } from "./TicketCheckin";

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

      {qr === "1" && <TicketCheckin/>}
    </div>
  );
};

export default TicketDetail;
