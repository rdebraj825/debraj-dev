import portfolio_img from "../assets/portfolio_img.png";
export default function Hero() {
  return (
    <section className="text-sm">
      <div className=" border-b border-zinc-600 py-10 flex flex-col items-center text-center gap-6 sm:flex-row sm:text-left sm:items-center sm:gap-6 px-4">
        {/* Profile Image */}
        <img
          src={portfolio_img}
          alt="profile_logo"
          className="
            w-28 h-28
            sm:w-32 sm:h-32
            lg:w-40 lg:h-40
            rounded-full
          "
        />

        {/* Text Content */}
        <div>
          <h1
            className="
              text-zinc-200 font-semibold
              text-3xl
              sm:text-4xl
              lg:text-6xl
              mb-3
            "
          >
            &lt;Debraj Roy&gt;
          </h1>

          <h2
            className="
              text-zinc-400
              text-lg
              sm:text-xl
              lg:text-3xl
            "
          >
            // frontend developer
          </h2>
        </div>
      </div>
    </section>
  );
}
