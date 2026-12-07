import { Suspense } from "react";
import Search from "./search";

export default function SearchPage() {
  return (
    <Suspense fallback={<p>Loading search page...</p>}>
      <Search />
    </Suspense>
  );
}
