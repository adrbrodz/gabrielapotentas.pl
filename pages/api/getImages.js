import { google } from 'googleapis';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const folderId = req.query.folderId;
    const API_KEY = "AIzaSyAQTYd0NktPgvMw20UgbSDxhqbcKeiGmug";

    const drive = google.drive({ version: 'v3', auth: API_KEY });

    try {
      const response = await drive.files.list({
        q: `'${folderId}' in parents and trashed = false`,
        fields: 'files(id, name, mimeType)',
      });

      const files = response.data.files;

      // Add folderId to each image object
      const filesWithFolderId = files.map(file => ({
        ...file,         // Spread the existing file data
        folderId: folderId  // Add folderId
      }));

      res.status(200).json({ files: filesWithFolderId });
    } catch (error) {
      console.error('Błąd podczas pobierania plików:', error);
      res.status(500).json({ error: 'Wystąpił błąd podczas pobierania plików' });
    }
  } else {
    res.status(405).json({ error: 'Metoda niedozwolona' });
  }
}
