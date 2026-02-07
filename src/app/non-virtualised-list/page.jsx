import { NonVirtualizedList } from "@/components/NormalList";
export const numberOfItems = 100000;

export default function NonVirtualListPage() {
  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-4">Non Virtualized List</h1>

      <NonVirtualizedList numberOfItems={numberOfItems} />
    </main>
  );
}
