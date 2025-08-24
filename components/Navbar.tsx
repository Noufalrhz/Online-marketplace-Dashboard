import Link from "next/link";

export default function Navbar() {
  return (
    <section className="bg-[#2f4ea1] text-white">
      <div className="container-min grid md:grid-cols-2 gap-6 items-center py-2">
        <div className="grid grid-cols-3 ">
          <div className=""></div>
          <div className="col-span-2">
            <nav className="flex gap-4">
              <Link href={"#"}>Products</Link>
              <Link href={"#"}>Suppliers</Link>
              <Link href={"#"}>Services</Link>
              <Link href={"#"}>Service Providers</Link>
              <Link href={"#"}>RFQ Marketplace</Link>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
