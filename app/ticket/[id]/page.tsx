import { getBooking } from "@/lib/cloud-storage";
import { notFound } from "next/navigation";
import { getMovieDetails } from "@/libs/tmdb";
import { DownShare } from "./DownShar";
import { TicketCheckin } from "./TicketCheckin";
import { Badge } from "@/components/ui/badge";

const TicketDetail = async ({
  params,
  searchParams,
}: PageProps<"/ticket/[id]">) => {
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

  const qr = search.qr === "1";
  const isUsed = booking.status === "used";

  return (
    <div>
      <DownShare booking={booking} movie={movie} />

        <div className="flex justify-center mt-4">
        <Badge
          className={
            isUsed
              ? "bg-red-500/10 text-red-500"
              : "bg-green-500/10 text-green-500"
          }
        >
          {isUsed ? "Used ticket" : "Valid ticket"}
        </Badge>
      </div>

      {qr && !isUsed && (
        <TicketCheckin bookingId={id} />
      )}
    </div>
  );
};

export default TicketDetail;