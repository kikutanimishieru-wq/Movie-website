"use server";

import { get, put } from "@vercel/blob";

export const checkpin = async (
  pin: string,
  bookingId: string
) => {
  const staffPin = process.env.STAFF_PIN;

  if (!staffPin || pin !== staffPin) {
    return {
      success: false,
      message: "Incorrect staff PIN",
    };
  }

  const path = `users/${bookingId}.json`;

  const result = await get(path, {
    access: "private",
    useCache: false,
  });

  if (!result || result.statusCode !== 200) {
    return {
      success: false,
      message: "Ticket not found",
    };
  }

  const booking = await new Response(
    result.stream
  ).json();

  if (booking.status === "used") {
    return {
      success: false,
      message: "This ticket has already been used",
    };
  }

  try {
    await put(
      path,
      JSON.stringify({
        ...booking,
        status: "used",
        checkedInAt: new Date().toISOString(),
      }),
      {
        access: "private",
        allowOverwrite: true,
        ifMatch: result.blob.etag,
        contentType: "application/json",
        cacheControlMaxAge: 0,
      }
    );

    return {
      success: true,
      message: "Check-in successful",
    };
  } catch {
    return {
      success: false,
      message: "Ticket changed. Please scan again.",
    };
  }
};