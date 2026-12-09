import { SavedLibrary } from "@/components/library";
import { topicCards, workedExampleCards } from "@/lib/catalog";
export const metadata = { title: "Reading list" };
export default function SavedPage() {
  return <SavedLibrary cards={[...topicCards, ...workedExampleCards]} />;
}
