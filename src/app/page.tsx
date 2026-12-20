const projects = [
  {
    name: "Heart Guard AI",
    summary: "Machine learning web app for heart health risk prediction built with Python, scikit-learn, and Streamlit.",
    stack: "Python · scikit-learn · Streamlit",
  },
  {
    name: "EcoSentinel",
    summary: "AI real-time edge wildlife detection and conflict prevention system powered by computer vision.",
    stack: "Python · OpenCV · PyTorch",
  },
  {
    name: "Civic Petition OCR Platform",
    summary: "Document extraction and petition workflow web app for the Erode District Collectorate Office with Tamil and English OCR.",
    stack: "OCR · Full-Stack · WCAG UI",
  },
  {
    name: "My Inventory",
    summary: "Personal product inventory and universal wishlist Android app with offline storage and Gemini AI.",
    stack: "Kotlin · Jetpack Compose · Room · Firebase",
  },
];

const skills = [
  "Python", "Java", "TypeScript", "JavaScript", "C", "Kotlin",
  "Next.js", "React", "FastAPI", "Node.js", "Flutter", "Streamlit",
  "PyTorch", "TensorFlow", "OpenCV", "PostgreSQL", "MongoDB", "AWS", "Docker", "Linux",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-4xl space-y-12 px-6 py-16">
        <header className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-widest text-emerald-400">
            AI Enthusiast | Aspiring Data Engineer
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Rupanarayanan R
          </h1>
          <p className="max-w-2xl text-zinc-300">
            B.E. Computer Science and Engineering student at Nandha Engineering College, Erode. Building machine learning systems, cloud infrastructure, backend APIs, and full-stack software.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href="https://github.com/RUPANARAYANAN-R" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-950">
              GitHub
            </a>
            <a href="mailto:rupanarayanan333@gmail.com" className="rounded-lg border border-zinc-700 px-4 py-2 text-sm font-semibold text-zinc-100">
              Email
            </a>
          </div>
        </header>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Featured Projects</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <article key={p.name} className="space-y-2 rounded-xl border border-zinc-800 bg-zinc-900 p-5">
                <h3 className="text-lg font-semibold text-white">{p.name}</h3>
                <p className="text-sm text-zinc-300">{p.summary}</p>
                <p className="text-xs font-medium text-emerald-400">{p.stack}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Technical Skills</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span key={skill} className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-zinc-200">
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">Certifications and Leadership</h2>
          <ul className="space-y-2 rounded-xl border border-zinc-800 bg-zinc-900 p-5 text-sm text-zinc-300">
            <li>AWS Certified Cloud Practitioner (CLF-C02) and Linux Essentials</li>
            <li>MongoDB Basics for Students and Power BI</li>
            <li>Joint Secretary, CSE Association at Nandha Engineering College</li>
            <li>Student Member, IEEE RAS and IEEE CIS</li>
          </ul>
        </section>

        <footer className="border-t border-zinc-800 pt-6 text-sm text-zinc-400">
          Rupanarayanan R · rupanarayanan.is-a.dev
        </footer>
      </div>
    </main>
  );
}
