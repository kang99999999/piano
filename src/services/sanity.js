import { createClient } from "@sanity/client";

export const sanity = createClient({
  projectId: "18obtc9n",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,

  token: import.meta.env.VITE_SANITY_TOKEN, 
});
