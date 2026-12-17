"use server";

import { HallId, RegistrationPayLoad } from "@/app/_constant/hall";
import { get, put } from "@vercel/blob";
import { randomUUID } from "node:crypto";
import { STATUS_CODES } from "node:http";

type TakenSeatsProps = Pick<RegistrationPayLoad, "movieId" | "selectedDate" | "selectedSeat" | "time" | "hall">;

export const saveValue = async (values: RegistrationPayLoad) => {
  const newData = {
    id: randomUUID(),
    ...values,
    createdAt: new Date().toISOString(),
  };

  await put(`users/${newData.id}.json`, JSON.stringify(newData), { access: "private", contentType: "application/json" });

  const seatData: TakenSeatsProps = {
    movieId: values.movieId,
    selectedDate: values.selectedDate,
    selectedSeat: values.selectedSeat,
    time: values.time,
    hall: values.hall,
  };

  const storedSeats = await get(`seats/${seatData.movieId}-${seatData.selectedDate}-${seatData.time}.json`, { access: "private" });

  const response = await new Response(storedSeats?.stream).text();

  const parsedResponse = JSON.parse(response).selectedSeat;

  await put(`seats/${seatData.movieId}-${seatData.selectedDate}-${seatData.time}.json`, JSON.stringify({ ...seatData, selectedSeat: [...values.selectedSeat, ...parsedResponse] }), { access: "private", allowOverwrite: true, contentType: "application/json" });

  return newData.id;
};
export const getBooking = async (bookingId: string) => {
  const result = await get(`users/${bookingId}.json`, {
    access: "private",
  });

  if (!result || result.statusCode !== 200) {
    return null;
  }

  const response = new Response(result.stream);

  const booking = await response.json();
  return booking;
};



export const SavedSeats = async (
  seatData: Pick<TakenSeatsProps, "movieId" | "selectedDate" | "time">
): Promise<string[]> => {
  const storedSeats = await get(
    `seats/${seatData.movieId}-${seatData.selectedDate}-${seatData.time}.json`,
    { access: "private" }
  );

  if (!storedSeats) return [];

  if (storedSeats.statusCode !== 200) {
    throw new Error("Failed to load seats");
  }

  const response = await new Response(storedSeats.stream).text();

  const parsedResponse = JSON.parse(response).selectedSeat;

  return parsedResponse;
};

