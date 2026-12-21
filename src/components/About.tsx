const skills = [
  "Swift",
  "SwiftUI",
  "UIKit",
  "Combine",
  "Swift Concurrency",
  "Core Data",
  "CloudKit",
  "visionOS",
  "Kotlin Multiplatform",
  "On-device AI",
  "REST & GraphQL",
  "Firebase",
  "Performance",
  "Human Interface Guidelines",
];

const About = () => {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-16 border-y border-border/70 bg-card/40 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-center md:gap-12 lg:gap-16">
        <div className="overflow-hidden rounded-[1.75rem] border border-border/80 bg-muted shadow-medium">
          <img
            src="/about-photo.jpg"
            alt="Cristiano Calicchia"
            className="aspect-[4/3] h-full w-full object-cover object-center md:aspect-square"
            loading="lazy"
          />
        </div>

        <div>
          <p className="eyebrow">About</p>
          <h2 id="about-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Clean code, thoughtful design, apps that feel natural.
          </h2>
          <div className="mt-6 space-y-4 text-pretty text-[17px] leading-relaxed text-muted-foreground">
            <p>
              I'm an iOS developer with a passion for creating beautiful, intuitive applications that people love. I
              work mostly in Swift and SwiftUI, and I care about apps that combine elegant design with robust
              functionality.
            </p>
            <p>
              My approach emphasizes clean code, thoughtful architecture and attention to detail. The best apps are
              the ones that feel natural to use and solve real problems. When I'm not coding, I'm exploring the latest
              Apple platforms, contributing to open source or writing about what I learn.
            </p>
          </div>

          <h3 className="mt-8 text-sm font-semibold">What I work with</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-border bg-background/70 px-3 py-1 text-[13px] font-medium text-foreground/80"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
