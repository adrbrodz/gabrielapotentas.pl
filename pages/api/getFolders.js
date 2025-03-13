// pages/api/getFolders.js

import { google } from 'googleapis';

export default async function handler(req, res) {
  const { folderId } = req.query; // Pobieramy folderId z zapytania (możesz ustawić domyślnie)

  if (!folderId) {
    return res.status(400).json({ error: 'Brak folderId w zapytaniu' });
  }

  try {
    const apiKey = "AIzaSyAQTYd0NktPgvMw20UgbSDxhqbcKeiGmug"; // Klucz API z pliku .env.local
    const drive = google.drive({ version: 'v3', auth: apiKey }); // Inicjalizujemy Google Drive API

    // Wykonujemy zapytanie, aby pobrać foldery z określonego folderu
    const response = await drive.files.list({
      q: `'${folderId}' in parents and mimeType='application/vnd.google-apps.folder'`, // Tylko foldery
      fields: 'files(id, name)', // Zwracamy ID i nazwę folderów
    });

    const folders = response.data.files; // Otrzymujemy listę folderów
    res.status(200).json({ folders }); // Zwracamy dane
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Wystąpił błąd podczas pobierania folderów' });
  }
}
