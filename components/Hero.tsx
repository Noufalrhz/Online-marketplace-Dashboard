export default function Hero() {
  return (
    <section className=" text-white">
      <div
        style={{
          backgroundImage: "url('/images/heroImg.jpg')",
          backgroundBlendMode: "darken",
        }}
        className="container-max grid md:grid-cols-2 gap-6 items-center py-40 rounded-xl mt-4"
      >
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold mb-2">
            Durable Construction: The 3M 6200 half face respirator,
          </h1>
          <p className="text-white/90 mb-4">
            ensuring a durable and long-lasting product.
          </p>
          <button className="btn-primary bg-white text-brand hover:bg-gray-100 rounded-xl">
            Buy Now
          </button>
        </div>
      </div>
    </section>
  );
}
