const HEADERS = ['STT', 'Thời gian', 'Họ tên', 'SĐT/ Zalo', 'Độ tuổi bé', 'Gói ưu đãi'];

function ensureHeaders(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow === 0) {
    sheet.appendRow(HEADERS);
    return;
  }

  const currentHeaders = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  const hasHeaders = HEADERS.every((header, index) => currentHeaders[index] === header);
  if (!hasHeaders) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  }
}

function doPost(e) {
  try {
    const activeSpreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const ss = activeSpreadsheet || SpreadsheetApp.openById('1qgi1exZ0bip_WGL6U_FcaLHzPXQawuALQFIPFd2hNH0');
    const sheet = ss.getSheetByName('Pre_Order');
    if (!sheet) {
      throw new Error('Không tìm thấy tab Pre_Order');
    }

    ensureHeaders(sheet);
    const data = JSON.parse(e.postData.contents || '{}');
    const lastRow = sheet.getLastRow();
    const stt = lastRow >= 2 ? lastRow : 1;

    sheet.appendRow([
      stt,
      new Date(),
      data.name || '',
      data.phone || '',
      data.age || '',
      data.package || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok', stt }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function testConnection() {
  const activeSpreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const ss = activeSpreadsheet || SpreadsheetApp.openById('1qgi1exZ0bip_WGL6U_FcaLHzPXQawuALQFIPFd2hNH0');
  const sheet = ss.getSheetByName('Pre_Order');

  if (!sheet) {
    throw new Error('Không tìm thấy tab Pre_Order');
  }

  Logger.log('Kết nối thành công: ' + ss.getName() + ' / ' + sheet.getName());
}

function doGet(e) {
  try {
    const activeSpreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const ss = activeSpreadsheet || SpreadsheetApp.openById('1qgi1exZ0bip_WGL6U_FcaLHzPXQawuALQFIPFd2hNH0');
    const sheet = ss.getSheetByName('Pre_Order');
    if (!sheet) {
      throw new Error('Không tìm thấy tab Pre_Order');
    }

    ensureHeaders(sheet);
    const lastRow = sheet.getLastRow();
    const rows = lastRow >= 2
      ? sheet.getRange(2, 1, lastRow - 1, 6).getValues()
      : [];
    const count = rows.filter((row) => row[2] || row[3]).length;
    const payload = JSON.stringify({ status: 'ok', count });
    const callback = e.parameter.callback || '';

    if (/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
      return ContentService
        .createTextOutput(callback + '(' + payload + ')')
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }

    return ContentService
      .createTextOutput(payload)
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    const payload = JSON.stringify({ status: 'error', message: err.message });
    const callback = e.parameter.callback || '';

    if (/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
      return ContentService
        .createTextOutput(callback + '(' + payload + ')')
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }

    return ContentService
      .createTextOutput(payload)
      .setMimeType(ContentService.MimeType.JSON);
  }
}
