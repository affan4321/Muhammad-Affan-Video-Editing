const fs = require('fs');
const path = require('path');

const PROJECTS_DIR = path.join(__dirname, '..', 'projects');

function validateProject(projectPath) {
  const projectJsonPath = path.join(projectPath, 'project.json');
  
  if (!fs.existsSync(projectJsonPath)) {
    throw new Error(`Missing project.json in ${projectPath}`);
  }

  const project = JSON.parse(fs.readFileSync(projectJsonPath, 'utf8'));

  // Required fields
  const requiredFields = ['title', 'slug', 'category', 'tags', 'year', 'description', 'featured', 'cover', 'thumbnail'];
  
  for (const field of requiredFields) {
    if (!project[field]) {
      throw new Error(`Missing required field: ${field} in ${projectPath}`);
    }
  }

  // Check if assets exist
  const coverPath = path.join(projectPath, project.cover);
  const thumbnailPath = path.join(projectPath, project.thumbnail);

  if (!fs.existsSync(coverPath)) {
    throw new Error(`Missing cover image: ${coverPath}`);
  }

  if (!fs.existsSync(thumbnailPath)) {
    throw new Error(`Missing thumbnail image: ${thumbnailPath}`);
  }

  // Validate gallery images if specified
  if (project.gallery && project.gallery.length > 0) {
    const galleryDir = path.join(projectPath, 'gallery');
    for (const image of project.gallery) {
      const imagePath = path.join(galleryDir, image);
      if (!fs.existsSync(imagePath)) {
        throw new Error(`Missing gallery image: ${imagePath}`);
      }
    }
  }

  // Validate videos if specified
  if (project.videos) {
    const videosDir = path.join(projectPath, 'videos');
    if (project.videos.preview) {
      const previewPath = path.join(videosDir, project.videos.preview);
      if (!fs.existsSync(previewPath)) {
        throw new Error(`Missing preview video: ${previewPath}`);
      }
    }
    if (project.videos.showcase) {
      const showcasePath = path.join(videosDir, project.videos.showcase);
      if (!fs.existsSync(showcasePath)) {
        throw new Error(`Missing showcase video: ${showcasePath}`);
      }
    }
  }

  console.log(`✓ Validated: ${project.title}`);
  return project;
}

function main() {
  console.log('Validating project metadata...');

  if (!fs.existsSync(PROJECTS_DIR)) {
    console.log('No projects directory found');
    return;
  }

  const projectDirs = fs.readdirSync(PROJECTS_DIR, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name)
    .filter(name => name !== 'sample-project'); // Skip sample

  const projects = [];

  for (const projectDir of projectDirs) {
    const projectPath = path.join(PROJECTS_DIR, projectDir);
    try {
      const project = validateProject(projectPath);
      projects.push(project);
    } catch (error) {
      console.error(`✗ Error validating ${projectDir}:`, error.message);
      process.exit(1);
    }
  }

  console.log(`\n✓ All ${projects.length} projects validated successfully`);
}

main();
