import { HomePage } from "../components/HomePage";
import { getLatestFromSubstack } from "../lib/substack-feed";

// Re-check Substack about once an hour so new episodes and articles show up on their own.
export const revalidate = 3600;

export default async function Home() {
  const latest = await getLatestFromSubstack();
  return <HomePage latest={latest} />;
}
