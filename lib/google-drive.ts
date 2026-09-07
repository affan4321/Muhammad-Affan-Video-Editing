import { google } from 'googleapis';

// Initialize Google Drive API with service account
const credentials = JSON.parse(
  process.env.GOOGLE_SERVICE_ACCOUNT_CREDENTIALS || '{}'
);

const auth = new google.auth.GoogleAuth({
  credentials,
  scopes: ['https://www.googleapis.com/auth/drive.readonly'],
});

const drive = google.drive({ version: 'v3', auth });

// Server-side functions to fetch Drive metadata (minimal bandwidth)
export async function listDriveFiles(folderId: string): Promise<any[]> {
  try {
    const response = await drive.files.list({
      q: `'${folderId}' in parents and trashed=false`,
      fields: 'files(id, name, mimeType, size)',
    });

    return response.data.files || [];
  } catch (error) {
    console.error('Error listing Drive files:', error);
    return [];
  }
}

export async function getDriveFile(fileId: string): Promise<any | null> {
  try {
    const response = await drive.files.get({
      fileId,
      fields: 'id, name, mimeType, size',
    });

    return response.data;
  } catch (error) {
    console.error('Error getting Drive file:', error);
    return null;
  }
}

// Client-side URL generators (these bypass Vercel proxy - no bandwidth cost)
export function getDirectDownloadUrl(fileId: string): string {
  return `https://drive.google.com/uc?export=view&id=${fileId}`;
}

export function getDriveThumbnailUrl(fileId: string): string {
  return `https://lh3.googleusercontent.com/d/${fileId}=w800-h600`;
}

export function getDriveVideoUrl(fileId: string): string {
  return `https://drive.google.com/uc?export=download&id=${fileId}`;
}
