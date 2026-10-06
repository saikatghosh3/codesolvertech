import { TECHNOLOGIES } from "./tech-marquee-data";

/* The CSS `animate-marquee` keyframes translate the track by exactly -50%,
   so the list has to contain the sequence twice for the loop to be
   seamless. Built once at module load instead of on every render. */
export const MARQUEE_LOOP = [...TECHNOLOGIES, ...TECHNOLOGIES];
