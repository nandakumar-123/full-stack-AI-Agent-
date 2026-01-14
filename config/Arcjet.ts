import arcjet, { tokenBucket } from "@arcjet/next";

// Define the refill rate relative to the interval
// 10000 tokens / (30 days) = ~333 tokens per day
const ONE_MONTH_IN_SECONDS = 30 * 24 * 60 * 60;

export const aj = arcjet({
  key: process.env.ARCJET_KEY!, // Get your site key from https://app.arcjet.com
  rules: [
    // Create a token bucket rate limit. Other algorithms are supported.
    tokenBucket({
      mode: "LIVE", // will block requests. Use "DRY_RUN" to log only
      characteristics: ["userId"], // track requests by a custom user ID
      refillRate: 10000, // refill 10000 tokens over the interval
      interval: ONE_MONTH_IN_SECONDS, // refill every 30 days
      capacity: 10000, // bucket maximum capacity of 10000 tokens
    }),
  ],
});