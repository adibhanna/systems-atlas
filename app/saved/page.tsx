import { SavedLibrary } from "@/components/library";
import { topicCards } from "@/lib/catalog";
export const metadata = { title: "Reading list" };
export default function SavedPage() {
  return <SavedLibrary cards={topicCards} />;
}
