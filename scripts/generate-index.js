const fs = require('fs');
const path = require('path');

const PROJECTS_DIR = path.join(__dirname, '..', 'projects');
const INDEX_PATH = path.join(PROJECTS_DIR, 'index.json');

function generateIndex() {
  console.log('Generating project index...');

  if (!fs.existsSync(PROJECTS_DIR)) {
    fs.mkdirSync(PROJECTS_DIR, { recursive: true });
  }

  const projectDirs = fs.readdirSync(PROJECTS_DIR, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name)
    .filter(name => name !== 'sample-project'); // Skip sample

  const projects = [];

  for (const projectDir of projectDirs) {
    const projectJsonPath = path.join(PROJECTS_DIR, projectDir, 'project.json');
    
    if (fs.existsSync(projectJsonPath)) {
      const project = JSON.parse(fs.readFileSync(projectJsonPath, 'utf8'));
      
      // Convert relative asset paths to full URLs
      const baseUrl = 'https://videoassets.smaffan.com/projects';
      const projectWithUrls = {
        ...project,
        cover: `${baseUrl}/${project.slug}/${project.cover}`,
        thumbnail: `${baseUrl}/${project.slug}/${project.thumbnail}`,
        gallery: project.gallery?.map(img => `${baseUrl}/${project.slug}/gallery/${img}`) || [],
        videos: project.videos ? {
          preview: project.videos.preview ? `${baseUrl}/${project.slug}/videos/${project.videos.preview}` : undefined,
          showcase: project.videos.showcase ? `${baseUrl}/${project.slug}/videos/${project.videos.showcase}` : undefined,
        } : undefined,
      };

      projects.push(projectWithUrls);
      console.log(`✓ Added: ${project.title}`);
    }
  }

  const index = {
    projects,
    lastUpdated: new Date().toISOString(),
  };

  fs.writeFileSync(INDEX_PATH, JSON.stringify(index, null, 2));
  console.log(`\n✓ Generated index with ${projects.length} projects`);
}

generateIndex();
