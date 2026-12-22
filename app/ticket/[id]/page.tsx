import { getBooking } from "@/lib/cloud-storage";
import { notFound } from "next/navigation";
import { getMovieDetails } from "@/libs/tmdb";
import { DownShare } from "./DownShar";
import { TicketCheckin } from "./TicketCheckin";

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

      {isUsed && (
        <p className="mt-4 text-center text-red-500">
          This ticket has already been used.
        </p>
      )}

      {qr && !isUsed && (
        <TicketCheckin bookingId={id} />
      )}
    </div>
  );
};

export default TicketDetail;