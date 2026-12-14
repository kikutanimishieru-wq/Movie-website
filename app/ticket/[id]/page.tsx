import { getBooking } from "@/lib/cloud-storage";
import { Film } from "lucide-react";
import { notFound } from "next/navigation";
import { getMovieDetails } from "@/libs/tmdb";

const TicketDetail = async ({ params }: PageProps<"/ticket/[id]">) => {
  
  const { id } = await params;
  const booking = await getBooking(id);

  if (!booking) {
  notFound();
}

const movie = await getMovieDetails(booking.movieId);
  
    
  
return (
  <div className="mx-auto max-w-sm px-4 py-10">
    <h1 className="mb-6 text-xl font-semibold">
      Booking confirmed
    </h1>

    <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 text-white">

      {/* Header */}
      <div className="flex items-center justify-between bg-neutral-200 px-4 py-2 text-neutral-900">
        <div className="flex items-center gap-2">
          <Film className="size-4" />
          <span className="text-sm font-semibold">
            Box Office
          </span>
        </div>

        <span className="font-mono text-xs">
          ADMIT {booking.selectedSeat.length}
        </span>
      </div>

      {/* Movie information */}
      <div className="flex items-center gap-4 p-4">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="h-30 w-20 shrink-0 rounded-md border border-neutral-700 object-cover"
        />

        <div>
          <h2 className="text-lg font-semibold">
            {movie.title}
          </h2>

          <p className="mt-2 text-sm text-neutral-400">
            {booking.selectedDate}
          </p>
        </div>
      </div>

      {/* Seat information */}
      <div className="flex gap-6 border-t border-neutral-800 px-4 py-3">
        <div>
          <p className="text-xs text-neutral-400">
            Showtime
          </p>
          <p className="mt-1 text-lg font-semibold">
            {booking.time}
          </p>
        </div>

        <div>
          <p className="text-xs text-neutral-400">
            Hall
          </p>
          <p className="mt-1 text-lg font-semibold">
            {booking.hall}
          </p>
        </div>

        <div>
          <p className="text-xs text-neutral-400">
            Seats
          </p>

          <div className="mt-1 flex flex-wrap gap-1">
            {booking.selectedSeat.map((seat: string) => (
              <span
                key={seat}
                className="rounded-md border border-neutral-700 bg-neutral-800 px-2 py-1 font-mono text-sm"
              >
                {seat}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Customer information */}
      <div className="border-t border-dashed border-neutral-700 bg-neutral-800/50 p-4">

        <p className="text-xs text-neutral-400">
          Ticket holder
        </p>

        <p className="mt-1 font-semibold">
          {booking.fullName}
        </p>

        <p className="text-sm text-neutral-400">
          ••••••{booking.phoneNumber.slice(-2)}
        </p>

        <div className="mt-3 flex items-center gap-3 text-sm">
          <span>Total</span>
          <span className="font-bold">
            ₮ {booking.totalPrice.toLocaleString("en-US")}
          </span>
        </div>

        <p className="mt-2 break-all font-mono text-xs text-neutral-400">
          {booking.id}
        </p>

        {/* QR Code */}
        <div className="mt-4 flex flex-col items-center border-t border-neutral-700 pt-3">

          <div className="flex size-40 items-center justify-center bg-white">
            <span className="text-black">QR Code</span>
          </div>

          <p className="mt-2 text-xs">
            Scan at the entrance
          </p>

        </div>
      </div>
    </div>
  </div>
);
    
    
  
};

export default TicketDetail;



