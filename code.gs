/**
 * Google Apps Script for Komisi Al Quran Website Integration
 * 
 * CARA MENGGUNAKAN:
 * 1. Buka Google Spreadsheet data murid Anda di Google Sheets.
 * 2. Pada menu atas, klik "Extensions" (Ekstensi) -> "Apps Script".
 * 3. Hapus semua kode bawaan di editor, lalu paste seluruh kode dari file ini.
 * 4. Klik ikon Simpan (disket) di bagian atas editor.
 * 5. Klik tombol "Deploy" di kanan atas -> pilih "New deployment".
 * 6. Klik ikon gir (Select type) -> pilih "Web app".
 * 7. Konfigurasi Deployment:
 *    - Description: "Sync Mutabaah Komisi Quran"
 *    - Execute as: "Me" (Email Anda)
 *    - Who has access: "Anyone" (Siapa saja - agar website lokal bisa mengirim data)
 * 8. Klik "Deploy". Anda mungkin akan diminta memberikan izin akses (Authorize access) ke Google Drive/Sheets.
 *    - Klik "Authorize access" -> Pilih Akun Google Anda -> Klik "Advanced" -> Klik "Go to Untitled project (unsafe)" -> Klik "Allow".
 * 9. Salin URL Web App yang diberikan (berakhiran /exec).
 * 10. Buka website lokal Anda di tab "Rekap WPR", paste URL tersebut di kolom "URL Web App", lalu klik "Simpan URL".
 * 
 * Sekarang, setiap kali Anda menyimpan mutabaah di website, data akan ter-update di Google Sheets secara real-time!
 */

function doGet(e) {
  return ContentService.createTextOutput("Koneksi Berhasil! Web App Komisi Al Quran aktif dan berjalan dengan lancar. Silakan masukkan URL ini pada menu konfigurasi di tab Rekap WPR website Anda.")
    .setMimeType(ContentService.MimeType.TEXT);
}

function doPost(e) {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
  
  try {
    // Parse data JSON yang dikirimkan website
    const requestData = JSON.parse(e.postData.contents);
    const studentName = requestData.studentName;
    const dateVal = requestData.date; // e.g. "17-Apr"
    const attendance = requestData.attendance; // "Hadir", "Izin", "Sakit"
    const adab = requestData.adab; // "A", "B", dll.
    const bbls = requestData.bbls; // "B", "BB", "BBL", "BBLS"
    
    const ziyadah = requestData.ziyadah || {};
    const murojaah = requestData.murojaah || {};

    // Hubungkan ke spreadsheet aktif
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheets()[0]; // Ambil sheet pertama
    
    const lastRow = sheet.getLastRow();
    const lastColumn = sheet.getLastColumn();
    
    if (lastRow < 2) {
      return ContentService.createTextOutput(JSON.stringify({
        status: "error",
        message: "Spreadsheet kosong atau tidak memiliki baris data."
      })).setMimeType(ContentService.MimeType.JSON)
         .setHeaders(headers);
    }

    // Ambil baris pertama (Header kolom) dan kolom Nama Siswa (Kolom C / 3)
    const headerRow = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
    const studentNames = sheet.getRange(2, 3, lastRow - 1, 1).getValues();

    // Cari baris siswa yang dicocokkan namanya
    let studentRowIndex = -1;
    for (let i = 0; i < studentNames.length; i++) {
      if (studentNames[i][0].toString().trim().toLowerCase() === studentName.trim().toLowerCase()) {
        studentRowIndex = i + 2; // Offset index 0 + header row 1
        break;
      }
    }

    if (studentRowIndex === -1) {
      return ContentService.createTextOutput(JSON.stringify({
        status: "error",
        message: "Siswa dengan nama '" + studentName + "' tidak ditemukan di spreadsheet."
      })).setMimeType(ContentService.MimeType.JSON)
         .setHeaders(headers);
    }

    // 1. Update Predikat BBLS (Kolom F / 6)
    sheet.getRange(studentRowIndex, 6).setValue(bbls);

    // 2. Cari kolom tanggal absensi (Kolom H, I, J, K)
    let attendanceColIndex = -1;
    for (let j = 0; j < headerRow.length; j++) {
      if (headerRow[j].toString().trim().toLowerCase() === dateVal.trim().toLowerCase()) {
        attendanceColIndex = j + 1;
        break;
      }
    }

    if (attendanceColIndex !== -1) {
      let attChar = '';
      if (attendance === 'Hadir') attChar = 'H';
      else if (attendance === 'Izin') attChar = 'I';
      else if (attendance === 'Sakit') attChar = 'S';
      sheet.getRange(studentRowIndex, attendanceColIndex).setValue(attChar);
    }

    // 3. Update Murojaah Details (Kolom L / 12 dan M / 13)
    if (murojaah.submitted) {
      const murojaahText = murojaah.surat + " " + (murojaah.ayat ? "ay. " + murojaah.ayat : "");
      sheet.getRange(studentRowIndex, 12).setValue(murojaahText);
      sheet.getRange(studentRowIndex, 13).setValue(murojaah.result || "");
    }

    // 4. Update Ziyadah Details (Kolom N / 14 dan O / 15)
    if (ziyadah.submitted) {
      const ziyadahText = ziyadah.surat + " " + (ziyadah.ayat ? "ay. " + ziyadah.ayat : "");
      sheet.getRange(studentRowIndex, 14).setValue(ziyadahText);
      sheet.getRange(studentRowIndex, 15).setValue(ziyadah.result || "");
    }

    // 5. Update Adab (Kolom P / 16)
    sheet.getRange(studentRowIndex, 16).setValue(adab);

    // Kembalikan respon sukses
    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "Data " + studentName + " berhasil disinkronkan ke Google Sheet!"
    })).setMimeType(ContentService.MimeType.JSON)
       .setHeaders(headers);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON)
       .setHeaders(headers);
  }
}

// Menangani permintaan OPTIONS (CORS preflight) dari browser
function doOptions(e) {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
  return ContentService.createTextOutput("")
    .setHeaders(headers);
}
