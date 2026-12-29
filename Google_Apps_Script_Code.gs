// Google Apps Script Web App – Lưu dữ liệu kỳ thi THPT Nguyễn Du vào Google Drive
// Hướng dẫn:
// 1. Truy cập https://script.google.com -> Dự án mới (New project)
// 2. Xóa mã mặc định, dán toàn bộ nội dung tệp này vào Code.gs -> Bấm Lưu
// 3. Bấm Deploy (Triển khai) -> New deployment (Tùy chọn triển khai mới) -> chọn Web app
//    - Execute as: Me (Tôi)
//    - Who has access: Anyone (Bất kỳ ai)
// 4. Sao chép URL Web App có đuôi /exec
// 5. Dán vào const DEFAULT_CLOUD_API_URL = 'URL_CUA_THAY_CO'; trong index.html (hoặc dán trong tab Vercel & Bảo mật của app)

const DATA_FILENAME = 'thpt_nguyen_du_exams_data.json';

function getOrCreateDataFile_() {
  const files = DriveApp.getFilesByName(DATA_FILENAME);
  if (files.hasNext()) return files.next();
  return DriveApp.createFile(DATA_FILENAME, '[]', MimeType.PLAIN_TEXT);
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    const file = getOrCreateDataFile_();
    const raw = file.getBlob().getDataAsString('UTF-8') || '[]';
    const data = JSON.parse(raw);
    return jsonOut_({
      ok: true,
      updatedAt: file.getLastUpdated().toISOString(),
      exams: Array.isArray(data) ? data : (data.exams || [])
    });
  } catch (err) {
    return jsonOut_({ ok: false, error: err.message });
  }
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    const exams = Array.isArray(body) ? body : body.exams;
    if (!Array.isArray(exams)) {
      return jsonOut_({ ok: false, error: 'Dữ liệu exams không hợp lệ' });
    }
    const payload = {
      updatedAt: new Date().toISOString(),
      exams: exams
    };
    const file = getOrCreateDataFile_();
    file.setContent(JSON.stringify(payload));
    return jsonOut_({ ok: true, updatedAt: payload.updatedAt, count: exams.length });
  } catch (err) {
    return jsonOut_({ ok: false, error: err.message });
  }
}
