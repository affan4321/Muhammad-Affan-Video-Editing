export default function SkillsSection() {
  const skillCategories = [
    {
      title: 'Video Editing',
      skills: ['Adobe Premiere Pro', 'Color Grading', 'Audio Mixing', 'Motion Graphics Integration'],
      icon: '🎬'
    },
    {
      title: 'Motion Graphics',
      skills: ['Adobe After Effects', 'Animation Principles', 'Visual Effects', '3D Motion'],
      icon: '✨'
    },
    {
      title: 'Graphic Design',
      skills: ['Adobe Photoshop', 'Adobe Illustrator', 'Brand Identity', 'Typography', 'Layout Design'],
      icon: '🎨'
    },
    {
      title: 'UI/UX Design',
      skills: ['Figma', 'Prototyping', 'User Research', 'Wireframing', 'Design Systems'],
      icon: '🖥️'
    },
    {
      title: 'Social Media',
      skills: ['Content Creation', 'Storytelling', 'Platform Optimization', 'Analytics', 'Engagement Strategy', 'Trend Analysis'],
      icon: '📱'
    },
    {
      title: 'Technical',
      skills: ['File Management', 'Workflow Optimization', 'Project Organization', 'Client Communication', 'Deadline Management', 'Quality Assurance'],
      icon: '⚙️'
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-brand-dark text-white px-4 py-2">Technical</span>
            <span className="bg-brand-green text-white px-4 py-2 ml-2">Skills</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Technologies and tools I use to bring creative visions to life
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center mb-4">
                <span className="text-4xl mr-3">{category.icon}</span>
                <h3 className="text-xl font-bold text-gray-800">{category.title}</h3>
              </div>
              <ul className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <li
                    key={skillIndex}
                    className="flex items-start text-gray-600"
                  >
                    <svg
                      className="w-5 h-5 text-brand-green mr-2 mt-0.5 flex-shrink-0"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M5 13l4 4L19 7"></path>
                    </svg>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Software Proficiency */}
        <div className="mt-16 bg-white rounded-lg shadow-md p-8">
          <h3 className="text-2xl font-bold mb-6 text-center">Adobe Software Proficiency</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SkillBar name="Adobe Premiere Pro" level={95} />
            <SkillBar name="After Effects" level={90} />
            <SkillBar name="Photoshop" level={85} />
            <SkillBar name="Illustrator" level={80} />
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
        <span className="font-medium text-gray-700">{name}</span>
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
