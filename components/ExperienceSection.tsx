export default function ExperienceSection() {
  const experiences = [
    {
      title: 'Freelance Video Editor & Motion Designer',
      company: 'Self-Employed',
      period: '2022 - Present',
      description: 'Providing professional video editing and motion graphics services to clients across various industries.',
      achievements: [
        'Edited and delivered 50+ video projects for clients in sports, fashion, and corporate sectors',
        'Created motion graphics and visual effects for promotional content and social media campaigns',
        'Developed brand identity materials including logos, posters, and social media assets',
        'Collaborated with marketing teams to create compelling visual narratives',
        'Managed project timelines and delivered high-quality work under tight deadlines'
      ]
    },
    {
      title: 'Video Editor Intern',
      company: 'Creative Media Agency',
      period: '2021 - 2022',
      description: 'Gained hands-on experience in professional video editing and post-production workflows.',
      achievements: [
        'Assisted senior editors in post-production for commercial and documentary projects',
        'Learned industry-standard workflows and best practices for video editing',
        'Created rough cuts and assisted with color grading and audio mixing',
        'Organized media assets and maintained project file structure',
        'Collaborated with creative teams to understand project requirements'
      ]
    },
    {
      title: 'Content Creator',
      company: 'Freelance',
      period: '2020 - 2021',
      description: 'Started creating video content and developing skills in video editing and motion graphics.',
      achievements: [
        'Created engaging video content for social media platforms',
        'Developed foundational skills in Adobe Creative Suite',
        'Experimented with motion graphics and visual effects',
        'Built portfolio showcasing creative projects',
        'Learned storytelling techniques and visual communication'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-brand-green text-white px-4 py-2">Work</span>
            <span className="bg-brand-dark text-white px-4 py-2 ml-2">Experience</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            My professional journey and the roles I've taken on
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-12">
          {experiences.map((experience, index) => (
            <div
              key={index}
              className="relative pl-8 border-l-2 border-brand-green"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 top-0 w-4 h-4 bg-brand-green rounded-full transform -translate-x-1/2" />

              <div className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{experience.title}</h3>
                    <p className="text-brand-green font-medium">{experience.company}</p>
                  </div>
                  <span className="text-sm text-gray-500 mt-2 sm:mt-0 bg-white px-3 py-1 rounded-full">
                    {experience.period}
                  </span>
                </div>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {experience.description}
                </p>

                <ul className="space-y-2">
                  {experience.achievements.map((achievement, achievementIndex) => (
                    <li
                      key={achievementIndex}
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
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Education Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-6 text-center">Education</h3>
          <div className="bg-gray-50 rounded-lg p-6 max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h4 className="text-lg font-bold text-gray-800">Bachelor's in Media Studies</h4>
                <p className="text-brand-green font-medium">University of Karachi</p>
              </div>
              <span className="text-sm text-gray-500 mt-2 sm:mt-0 bg-white px-3 py-1 rounded-full">
                2018 - 2022
              </span>
            </div>
            <p className="text-gray-600 mt-4">
              Specialized in digital media production, video editing, and visual communication. 
              Developed strong foundation in creative software and storytelling techniques.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
