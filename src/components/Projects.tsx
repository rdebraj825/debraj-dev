const projects = [
  {
    title: "Pomodoro Timer",
    url: "https://github.com/rdebraj825/pomodoro-timer",
    description: [
      "A simple and elegant Pomodoro Timer built using HTML, CSS, and JavaScript.",
      "This project helps users improve productivity by following the Pomodoro technique — alternating between focused work sessions and short rest intervals.",
    ],
  },
  {
    title: "Sketch Pad",
    url: "https://github.com/rdebraj825/sketch-pad",
    description: [
      "A simple and interactive sketch pad (Pixel Drawing App) application built using HTML, CSS, and JavaScript.",
      "Users can draw pixel art by coloring grid cells, choose colors, activate random colors, use an eraser, resize the grid, and reset the canvas anytime.",
    ],
  },
  {
    title: "Kanban Board",
    url: "https://github.com/rdebraj825/kanban-board",
    description: [
      "A simple and interactive Kanban Board built using HTML, CSS, and Vanilla JavaScript.",
      " It helps users manage tasks visually across three stages: Todo, On Going, and Done, with support for drag-and-drop and local persistence.",
    ],
  },
  {
    title: "SpendingLog",
    url: "https://github.com/rdebraj825/spending-log",
    description: [
      "A modern Expense Tracker web application built with React that allows users to securely manage, track, and analyze their expenses through a clean dashboard interface.",
    ],
  },
  {
    title: "Meme Rumble",
    url: "https://github.com/rdebraj825/meme-rumble",
    description: [
      "Meme Rumble is a web-based platform where users can upload meme templates, compete by creating memes, and vote on the funniest ones",
      "The community decides the winners in a fun, competitive, and anonymous environment.",
    ],
  },
];

export default function Projects() {
  return (
    <section className="text-sm">
      <div className="px-4 py-10 border-b border-zinc-600">
        <h3 className="text-zinc-400 mb-8">// projects</h3>

        <div className="space-y-12">
          {projects.map((pr) => {
            const repoName = pr.url.split("/").pop();

            return (
              <div
                key={pr.title}
                className="
            flex flex-col gap-4
            sm:flex-row sm:gap-6
            "
              >
                {/* Project Title */}
                <p
                  className="
                font-medium text-zinc-200
                sm:min-w-40
                "
                >
                  {pr.title}
                </p>

                {/* Project Details */}
                <div className="space-y-4">
                  <p
                    className="
                  inline-flex flex-wrap items-center gap-2
                  text-zinc-200
                  border border-zinc-300
                  px-3 py-2
                  text-sm
                  "
                  >
                    url:
                    <a
                      href={pr.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-zinc-400 break-all"
                    >
                      {repoName}
                    </a>
                  </p>

                  <ul className="list-disc pl-5 text-zinc-400 space-y-1 text-sm sm:text-base">
                    {pr.description.map((ds, dIdx) => (
                      <li key={dIdx}>{ds.toLowerCase()}</li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
