const personalInfos = [
  {
    title: "portfolio",
    profile: "debraj.dev",
  },
  { title: "contact", profile: "rdebraj825@gmail.com" },
  {
    title: "location",
    profile: "kolkata, west bengal, india",
  },
];
export default function Socials() {
  return (
    <header className="text-sm">
      <section className="border-b border-zinc-600 py-10 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:items-center lg:justify-between">
        {personalInfos.map((pf) => (
          <div
            key={pf.title}
            className="px-4 py-3 font-medium text-left border-b border-zinc-600 sm:border-r sm:border-b-0
              lg:border-b-0 lg:border-r last:border-none flex-1"
          >
            <h3 className="text-zinc-400 leading-6">// {pf.title}</h3>
            <p className="text-zinc-200 break-all">{pf.profile}</p>
          </div>
        ))}
      </section>
    </header>
  );
}
