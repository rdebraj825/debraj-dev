const skills = [
  "html",
  "css",
  "javascript",
  "react.js",
  "typescript",
  "supabase",
  "node.js",
  "express",
  "postgres",
  "git",
  "linux",
  "docker",
];
export default function Skills() {
  return (
    <div className="text-sm">
      <div className="px-4 py-10 border-b border-zinc-600">
        <h3 className="text-zinc-400 mb-6">// skills</h3>
        <section className="flex justify-start items-center gap-4 flex-wrap">
          {skills.map((sk) => (
            <span
              key={sk}
              className=" text-zinc-200 border border-zinc-600 px-3 py-1 hover:text-zinc-400 transition-colors"
            >
              {sk}
            </span>
          ))}
        </section>
      </div>
    </div>
  );
}
