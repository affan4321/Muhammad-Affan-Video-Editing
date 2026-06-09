import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getProjectBySlug, getAllProjects, getProjectAssetUrl } from '@/lib/projects';
import { Metadata } from 'next';

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug);
  
  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} - Muhammad Affan Portfolio`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [project.cover],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const allProjects = await getAllProjects();
  const relatedProjects = project.relatedProjects
    ? allProjects.filter((p) => project.relatedProjects?.includes(p.slug))
    : allProjects
        .filter((p) => p.category === project.category && p.slug !== project.slug)
        .slice(0, 3);

  return (
    <main className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-b from-brand-dark to-brand-green/20 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center text-white hover:text-brand-green transition-colors mb-8"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
            </svg>
            Back to Projects
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="inline-block px-4 py-2 bg-brand-green text-white rounded-lg text-sm font-medium mb-4">
                {project.category}
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
                {project.title}
              </h1>
              <p className="text-xl text-gray-200 mb-6">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-white/10 text-white rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="aspect-video relative rounded-lg overflow-hidden shadow-2xl">
              <Image
                src={project.cover}
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Project Details */}
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Brief */}
          {project.brief && (
            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-6">
                <span className="bg-brand-green text-white px-3 py-1">Creative</span>
                <span className="bg-brand-dark text-white px-3 py-1 ml-2">Brief</span>
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">{project.brief}</p>
            </section>
          )}

          {/* Process */}
          {project.process && project.process.length > 0 && (
            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-6">
                <span className="bg-brand-dark text-white px-3 py-1">Process</span>
                <span className="bg-brand-green text-white px-3 py-1 ml-2">Breakdown</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.process.map((step, index) => (
                  <div
                    key={index}
                    className="p-6 bg-white rounded-lg shadow-md border-l-4 border-brand-green"
                  >
                    <div className="flex items-start">
                      <span className="flex-shrink-0 w-8 h-8 bg-brand-green text-white rounded-full flex items-center justify-center font-bold mr-4">
                        {index + 1}
                      </span>
                      <p className="text-gray-700">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Deliverables */}
          {project.deliverables && project.deliverables.length > 0 && (
            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-6">
                <span className="bg-brand-green text-white px-3 py-1">Deliverables</span>
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.deliverables.map((deliverable, index) => (
                  <li
                    key={index}
                    className="flex items-center p-4 bg-gray-50 rounded-lg"
                  >
                    <svg
                      className="w-5 h-5 text-brand-green mr-3"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="text-gray-700">{deliverable}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Video Showcase */}
          {project.videos && (project.videos.preview || project.videos.showcase) && (
            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-6">
                <span className="bg-brand-dark text-white px-3 py-1">Video</span>
                <span className="bg-brand-green text-white px-3 py-1 ml-2">Showcase</span>
              </h2>
              <div className="space-y-8">
                {project.videos.showcase && (
                  <div className="aspect-video bg-black rounded-lg overflow-hidden">
                    <video
                      src={getProjectAssetUrl(project.slug, `videos/${project.videos.showcase}`)}
                      controls
                      className="w-full h-full"
                    >
                      Your browser does not support the video tag.
                    </video>
                  </div>
                )}
                {project.videos.preview && project.videos.showcase !== project.videos.preview && (
                  <div className="aspect-video bg-black rounded-lg overflow-hidden">
                    <video
                      src={getProjectAssetUrl(project.slug, `videos/${project.videos.preview}`)}
                      controls
                      className="w-full h-full"
                    >
                      Your browser does not support the video tag.
                    </video>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Image Gallery */}
          {project.gallery && project.gallery.length > 0 && (
            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-6">
                <span className="bg-brand-green text-white px-3 py-1">Image</span>
                <span className="bg-brand-dark text-white px-3 py-1 ml-2">Gallery</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {project.gallery.map((image, index) => (
                  <div
                    key={index}
                    className="aspect-square relative rounded-lg overflow-hidden shadow-md"
                  >
                    <Image
                      src={getProjectAssetUrl(project.slug, `gallery/${image}`)}
                      alt={`${project.title} - Image ${index + 1}`}
                      fill
                      className="object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Related Projects */}
          {relatedProjects.length > 0 && (
            <section>
              <h2 className="text-3xl font-bold mb-6">
                <span className="bg-brand-dark text-white px-3 py-1">Related</span>
                <span className="bg-brand-green text-white px-3 py-1 ml-2">Projects</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProjects.map((relatedProject) => (
                  <Link
                    key={relatedProject.slug}
                    href={`/projects/${relatedProject.slug}`}
                    className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                  >
                    <div className="aspect-video relative overflow-hidden">
                      <Image
                        src={relatedProject.thumbnail}
                        alt={relatedProject.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-lg mb-2 group-hover:text-brand-green transition-colors">
                        {relatedProject.title}
                      </h3>
                      <p className="text-sm text-gray-600">{relatedProject.category}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
