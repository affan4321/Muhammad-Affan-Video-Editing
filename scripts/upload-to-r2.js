const fs = require('fs');
const path = require('path');
const { S3Client, PutObjectCommand, ListObjectsV2Command } = require('@aws-sdk/client-s3');

const PROJECTS_DIR = path.join(__dirname, '..', 'projects');
const BUCKET_NAME = process.env.R2_BUCKET_NAME || 'muhammad-affan-video-editing';

const s3Client = new S3Client({
  region: 'auto',
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
});

async function uploadFile(key, filePath) {
  const fileContent = fs.readFileSync(filePath);
  
  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key,
    Body: fileContent,
    ContentType: getContentType(key),
  });

  await s3Client.send(command);
  console.log(`✓ Uploaded: ${key}`);
}

function getContentType(filename) {
  const ext = path.extname(filename).toLowerCase();
  const contentTypes = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.mp4': 'video/mp4',
    '.json': 'application/json',
  };
  return contentTypes[ext] || 'application/octet-stream';
}

async function uploadProject(projectDir) {
  const projectJsonPath = path.join(PROJECTS_DIR, projectDir, 'project.json');
  
  if (!fs.existsSync(projectJsonPath)) {
    console.log(`Skipping ${projectDir}: no project.json found`);
    return;
  }

  const project = JSON.parse(fs.readFileSync(projectJsonPath, 'utf8'));
  const projectPath = path.join(PROJECTS_DIR, projectDir);

  console.log(`\nUploading project: ${project.title}`);

  // Upload project.json
  await uploadFile(`projects/${project.slug}/project.json`, projectJsonPath);

  // Upload cover
  const coverPath = path.join(projectPath, project.cover);
  if (fs.existsSync(coverPath)) {
    await uploadFile(`projects/${project.slug}/${project.cover}`, coverPath);
  }

  // Upload thumbnail
  const thumbnailPath = path.join(projectPath, project.thumbnail);
  if (fs.existsSync(thumbnailPath)) {
    await uploadFile(`projects/${project.slug}/${project.thumbnail}`, thumbnailPath);
  }

  // Upload gallery images
  if (project.gallery && project.gallery.length > 0) {
    const galleryDir = path.join(projectPath, 'gallery');
    for (const image of project.gallery) {
      const imagePath = path.join(galleryDir, image);
      if (fs.existsSync(imagePath)) {
        await uploadFile(`projects/${project.slug}/gallery/${image}`, imagePath);
      }
    }
  }

  // Upload videos
  if (project.videos) {
    const videosDir = path.join(projectPath, 'videos');
    if (project.videos.preview) {
      const previewPath = path.join(videosDir, project.videos.preview);
      if (fs.existsSync(previewPath)) {
        await uploadFile(`projects/${project.slug}/videos/${project.videos.preview}`, previewPath);
      }
    }
    if (project.videos.showcase) {
      const showcasePath = path.join(videosDir, project.videos.showcase);
      if (fs.existsSync(showcasePath)) {
        await uploadFile(`projects/${project.slug}/videos/${project.videos.showcase}`, showcasePath);
      }
    }
  }
}

async function uploadIndex() {
  const indexPath = path.join(PROJECTS_DIR, 'index.json');
  if (fs.existsSync(indexPath)) {
    await uploadFile('projects/index.json', indexPath);
    console.log('✓ Uploaded: projects/index.json');
  }
}

async function main() {
  console.log('Uploading projects to Cloudflare R2...');

  if (!fs.existsSync(PROJECTS_DIR)) {
    console.log('No projects directory found');
    return;
  }

  const projectDirs = fs.readdirSync(PROJECTS_DIR, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name)
    .filter(name => name !== 'sample-project'); // Skip sample

  for (const projectDir of projectDirs) {
    await uploadProject(projectDir);
  }

  await uploadIndex();
  console.log('\n✓ All projects uploaded successfully');
}

main().catch(console.error);
