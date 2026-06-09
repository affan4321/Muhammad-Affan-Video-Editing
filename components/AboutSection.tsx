export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-brand-dark text-brand-light px-4 py-2">About</span>
            <span className="bg-brand-green text-white px-4 py-2 ml-2">Me</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Introduction */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Creative Professional</h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              I'm Muhammad Affan, a passionate Adobe Creative professional specializing in video editing, 
              motion graphics, and visual design. With years of experience in the creative industry, 
              I bring ideas to life through compelling visual storytelling.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              My work spans across various mediums including social media content, branding materials, 
              posters, and UI/UX design. I believe in the power of visual communication to connect 
              with audiences and deliver impactful messages.
            </p>
          </div>

          {/* Right Column - Skills */}
          <div>
            <h3 className="text-2xl font-bold mb-6">Adobe Software Expertise</h3>
            <div className="space-y-4">
              <SkillBar name="Adobe Premiere Pro" level={95} />
              <SkillBar name="After Effects" level={90} />
              <SkillBar name="Photoshop" level={85} />
              <SkillBar name="Illustrator" level={80} />
              <SkillBar name="Adobe XD" level={75} />
              <SkillBar name="Lightroom" level={70} />
            </div>

            <h3 className="text-2xl font-bold mt-8 mb-6">Core Skills</h3>
            <div className="flex flex-wrap gap-2">
              {[
                'Video Editing',
                'Motion Graphics',
                'Color Grading',
                'Visual Effects',
                'Graphic Design',
                'Brand Identity',
                'UI/UX Design',
                'Social Media Content',
                'Typography',
                'Layout Design',
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-brand-green/10 text-brand-green rounded-lg font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="font-medium">{name}</span>
        <span className="text-gray-600">{level}%</span>
      </div>
      <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-brand-green rounded-full transition-all duration-500"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}
