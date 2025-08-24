import Image from "next/image";
const logos = [
  "https://upload.wikimedia.org/wikipedia/commons/5/5f/3M_wordmark.svg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2d/Amcor_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/1/1b/Alstom_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/5/51/Airbus_Logo_2019.svg",
];
export default function Clients() {
  return (
    <section className="bg-white border-y">
      <div className="container-max py-10">
        <h3 className="text-center text-lg font-medium mb-6">
          Trusted by leading Clients
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
          {logos.map((src, i) => (
            <div key={i} className="relative h-12">
              <Image
                src={src}
                alt="Client logo"
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
