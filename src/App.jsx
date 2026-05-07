export default function PremiumSchoolLandingPage() {
  const programs = [
    {
      title: "Global Learning",
      description:
        "An internationally connected curriculum designed to prepare students for a rapidly evolving world.",
    },
    {
      title: "Creative Innovation",
      description:
        "Project-based experiences combining technology, design thinking, and collaboration.",
    },
    {
      title: "Future Leadership",
      description:
        "Personalized mentorship and leadership pathways focused on real-world impact.",
    },
  ];

  const campuses = [
    "Jakarta",
    "Singapore",
    "Tokyo",
    "London",
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-900 overflow-hidden">
      {/* Navigation */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/70 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <div>
            <h1 className="text-xl tracking-[0.3em] font-light uppercase">
              NOVA SCHOOL
            </h1>
          </div>

          <nav className="hidden md:flex items-center gap-10 text-sm tracking-wide">
            <a href="#about" className="hover:opacity-60 transition">
              About
            </a>
            <a href="#programs" className="hover:opacity-60 transition">
              Programs
            </a>
            <a href="#campus" className="hover:opacity-60 transition">
              Campus
            </a>
            <a href="#admissions" className="hover:opacity-60 transition">
              Admissions
            </a>
          </nav>

          <button className="px-5 py-2 rounded-full border border-neutral-900 text-sm hover:bg-neutral-900 hover:text-white transition">
            Apply Now
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop"
          alt="Students"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/45" />

        <div className="relative z-10 max-w-5xl px-6 text-center text-white">
          <p className="uppercase tracking-[0.4em] text-xs mb-6 opacity-80">
            Future-Oriented Education
          </p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light leading-tight tracking-tight">
            Education Designed
            <br />
            For The Next Era.
          </h1>

          <p className="mt-8 max-w-2xl mx-auto text-lg text-neutral-200 leading-relaxed">
            A premium international learning experience combining innovation,
            technology, creativity, and global collaboration.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-8 py-4 bg-white text-black rounded-full hover:scale-105 transition duration-300">
              Explore Programs
            </button>

            <button className="px-8 py-4 border border-white rounded-full hover:bg-white hover:text-black transition duration-300">
              Book A Visit
            </button>
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="max-w-7xl mx-auto px-6 lg:px-10 py-28 grid lg:grid-cols-2 gap-16 items-center"
      >
        <div>
          <p className="uppercase tracking-[0.3em] text-xs text-neutral-500 mb-5">
            Our Vision
          </p>

          <h2 className="text-4xl lg:text-6xl font-light leading-tight">
            A School Built
            <br />
            Around Curiosity.
          </h2>
        </div>

        <div>
          <p className="text-lg leading-relaxed text-neutral-600">
            Nova School empowers students through immersive learning,
            interdisciplinary collaboration, and global perspectives. Inspired
            by the world’s most innovative institutions, we create environments
            where students explore, build, and lead.
          </p>

          <div className="grid grid-cols-2 gap-6 mt-12">
            <div>
              <h3 className="text-4xl font-light">25+</h3>
              <p className="text-neutral-500 mt-2">Global Partners</p>
            </div>

            <div>
              <h3 className="text-4xl font-light">98%</h3>
              <p className="text-neutral-500 mt-2">University Placement</p>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section
        id="programs"
        className="bg-neutral-100 py-28 px-6 lg:px-10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-16">
            <div>
              <p className="uppercase tracking-[0.3em] text-xs text-neutral-500 mb-5">
                Programs
              </p>

              <h2 className="text-4xl lg:text-6xl font-light leading-tight">
                Designed For
                <br />
                Modern Learners.
              </h2>
            </div>

            <p className="max-w-xl text-neutral-600 leading-relaxed">
              Every pathway combines academic excellence with creativity,
              technology, and real-world collaboration.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div
                key={index}
                className="bg-white rounded-[2rem] p-10 shadow-sm hover:-translate-y-2 transition duration-500"
              >
                <div className="text-sm text-neutral-400 mb-6">
                  0{index + 1}
                </div>

                <h3 className="text-2xl font-light mb-5">
                  {program.title}
                </h3>

                <p className="text-neutral-600 leading-relaxed">
                  {program.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus */}
      <section
        id="campus"
        className="max-w-7xl mx-auto px-6 lg:px-10 py-28"
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?q=80&w=1974&auto=format&fit=crop"
              alt="Campus"
              className="rounded-[2rem] h-[650px] w-full object-cover"
            />
          </div>

          <div>
            <p className="uppercase tracking-[0.3em] text-xs text-neutral-500 mb-5">
              Global Campus
            </p>

            <h2 className="text-4xl lg:text-6xl font-light leading-tight mb-8">
              Connected To
              <br />
              The World.
            </h2>

            <p className="text-lg text-neutral-600 leading-relaxed mb-10">
              Students collaborate across cultures and disciplines through our
              international campus network and immersive exchange programs.
            </p>

            <div className="space-y-4">
              {campuses.map((campus, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between border-b border-neutral-200 pb-4"
                >
                  <span className="text-xl font-light">{campus}</span>
                  <span className="text-neutral-400">Campus</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Admissions CTA */}
      <section
        id="admissions"
        className="px-6 lg:px-10 pb-28"
      >
        <div className="max-w-7xl mx-auto rounded-[3rem] bg-neutral-900 text-white p-12 lg:p-20 text-center">
          <p className="uppercase tracking-[0.3em] text-xs opacity-60 mb-6">
            Admissions 2026
          </p>

          <h2 className="text-4xl lg:text-6xl font-light leading-tight max-w-4xl mx-auto">
            Begin Your Journey
            <br />
            Toward The Future.
          </h2>

          <p className="mt-8 max-w-2xl mx-auto text-neutral-300 leading-relaxed">
            Applications are now open for students who are ready to learn,
            innovate, and lead in a global environment.
          </p>

          <button className="mt-12 px-10 py-4 rounded-full bg-white text-black hover:scale-105 transition duration-300">
            Start Application
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 py-10 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-500">
          <p>© 2026 Nova School. All rights reserved.</p>

          <div className="flex gap-6">
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="#">YouTube</a>
          </div>
        </div>
      </footer>
    </div>
  );
}