import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Destination } from "../features/destinations/types";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3001/"
  }),
  tagTypes: ["Destinations"],
  endpoints: (builder) => ({
    getDestinations: builder.query<Destination[], void>({
      query: () => "destinations",
      providesTags: ["Destinations"]
    }),

    getDestinationById: builder.query<Destination, number>({
      query: (id) => `destinations/${id}`
    }),

    addDestination: builder.mutation<Destination, Destination>({
      query: (body) => ({
        url: "destinations",
        method: "POST",
        body
      }),
      invalidatesTags: ["Destinations"]
    }),

    deleteDestination: builder.mutation<void, number>({
      query: (id) => ({
        url: `destinations/${id}`,
        method: "DELETE"
      }),
      invalidatesTags: ["Destinations"]
    })
  })
});

export const {
  useGetDestinationsQuery,
  useGetDestinationByIdQuery,
  useAddDestinationMutation,
  useDeleteDestinationMutation
} = api;
