import Hero from "@/components/Hero";
import SidebarFilters from "@/components/SidebarFilters";
import ProductCard from "@/components/ProductCard";
import Pagination from "@/components/Pagination";
import Clients from "@/components/Clients";
import Footer from "@/components/Footer";
import { ProductsResponse } from "@/lib/types";
import Navbar from "@/components/Navbar";
import RouteNav from "@/components/RouteNav";
async function fetchProducts(q: string): Promise<ProductsResponse> {
  const base =
    typeof window === "undefined"
      ? process.env.NEXT_PUBLIC_BASE_URL ?? "" // server-side (dev)
      : "";
  const res = await fetch(`${base}/api/products?` + q, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load");
  return res.json();
}
export default async function Page({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(searchParams))
    if (typeof v === "string") sp.set(k, v);
  if (!sp.get("page")) sp.set("page", "1");
  if (!sp.get("limit")) sp.set("limit", "12");
  const data = await fetchProducts(sp.toString());
  return (
    <main>
      <section>
        <Navbar />
      </section>
      <section>
        <RouteNav />
      </section>
      <Hero />
      <section className="container-max py-6">
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm text-gray-600">
            Showing {data.items.length} of {data.total} products
          </div>
          <div></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6">
          <SidebarFilters counts={data.counts} />
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {data.items.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
            <div className="card p-4">
              <Pagination page={data.page} pages={data.pages} />
            </div>
          </div>
        </div>
      </section>
      <Clients />
      <Footer />
    </main>
  );
}
