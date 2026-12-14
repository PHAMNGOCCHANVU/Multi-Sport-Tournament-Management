# Hệ thống Quản lý Giải đấu Đa môn Thể thao (Multi-Sport Community Tournament Management)

Hệ thống quản lý và tổ chức giải đấu thể thao đa môn **hoàn toàn miễn phí**, phục vụ nhóm người dùng là công chức, viên chức và dân văn phòng (quy mô 50–200 VĐV/giải), triển khai trên **Google Sheets & Google Apps Script (V8)**.

## 1. Phương pháp luận & Lộ trình SDLC

Dự án áp dụng triết lý **DDD → Database-Centric Design → DOP + Functional Design** (chi tiết tại [document_v0.md](file:///D:/Multi-Sport%20Tournament%20Management/docs/requirements/document_v0.md) và [SDLC.md](file:///D:/Multi-Sport%20Tournament%20Management/docs/requirements/SDLC.md)):

| Phase | Nội dung | Tài liệu | Trạng thái |
|---|---|---|---|
| Phase 1 | Business Requirements Specification (chốt `OD-01`–`OD-18`) | [BRS_v1.md](file:///D:/Multi-Sport%20Tournament%20Management/docs/requirements/BRS_v1.md) | Hoàn tất (v1.3) |
| Phase 2 | Hoàn thiện Mô hình Miền DDD & Invariants | [DDD_Domain_Model_v1.md](file:///D:/Multi-Sport%20Tournament%20Management/docs/architect/DDD_Domain_Model_v1.md) | Hoàn tất (v1.0) |
| Phase 3 | Đặc tả 14 Use Cases (4 kênh) & 18 Kịch bản Kiểm thử (`AC-01`–`AC-12`) | [Use_Cases_And_AC_v1.md](file:///D:/Multi-Sport%20Tournament%20Management/docs/specs/Use_Cases_And_AC_v1.md) | Hoàn tất (v1.0) |
| Phase 4 | Thiết kế Kiến trúc Dữ liệu Logic (ERD & Data Dictionary 17 bảng) | [Logical_Data_Architecture_v1.md](file:///D:/Multi-Sport%20Tournament%20Management/docs/architect/Logical_Data_Architecture_v1.md) | Hoàn tất (v1.0) |
| Phase 5 | Thiết kế Cấu trúc Google Sheets (`Staging` – `Write Sheets` – `Read Views`) | — | Tiếp theo |
| Phase 6–7 | Triển khai Apps Script & Kiểm thử | `src/`, `tests/` | Chuẩn bị môi trường |

## 2. Cấu trúc Thư mục Dự án

```text
Multi-Sport Tournament Management/
├── docs/
│   ├── requirements/       # BRS_v1.md, SDLC.md, document_v0.md
│   ├── architect/          # DDD_Domain_Model_v1.md, Logical_Data_Architecture_v1.md
│   └── specs/              # Use_Cases_And_AC_v1.md
├── src/                    # Mã nguồn Google Apps Script (rootDir của clasp)
│   └── appsscript.json     # Manifest cấu hình GAS V8 & Web App
├── tests/
│   ├── unit/               # Unit tests (Vitest) cho các hàm thuần DOP/FP
│   └── e2e/                # Integration / Scenario tests (AC-01..AC-12)
├── .clasp.json.example     # Mẫu cấu hình liên kết Script ID (copy thành .clasp.json)
├── .claspignore            # Chỉ đẩy mã nguồn hợp lệ trong src/ lên Google Apps Script
├── .gitignore              # Loại trừ node_modules, .clasp.json, .clasprc.json, .env...
├── package.json            # Scripts test & clasp
└── vitest.config.mjs       # Cấu hình Vitest chạy trên Node.js
```

## 3. Cài đặt Môi trường & Chạy Kiểm thử (Node.js + Vitest)

Yêu cầu **Node.js >= 20** (đã kiểm thử với Node v26).

```powershell
# 1. Cài đặt devDependencies (vitest, @google/clasp, @types/google-apps-script)
npm install

# 2. Chạy toàn bộ test
npm test

# 3. Chạy riêng unit test hoặc e2e test hoặc chế độ watch
npm run test:unit
npm run test:e2e
npm run test:watch
```

## 4. Kết nối Google Apps Script với `clasp`

1. Bật **Google Apps Script API** tại <https://script.google.com/home/usersettings>.
2. Đăng nhập tài khoản Google qua `clasp`:
   ```powershell
   npx clasp login
   ```
3. Tạo hoặc sao chép file `.clasp.json` từ [`.clasp.json.example`](file:///D:/Multi-Sport%20Tournament%20Management/.clasp.json.example), sau đó thay `"YOUR_GOOGLE_APPS_SCRIPT_ID_HERE"` bằng **Script ID** thực tế của project Google Apps Script (lấy trong *Project Settings → Script ID* trên trình soạn thảo Apps Script của Master Sheet).
   > **Lưu ý bảo mật:** File `.clasp.json` và `.clasprc.json` đã được đưa vào `.gitignore` để tránh lộ Script ID và OAuth token lên Git.
4. Kiểm tra danh sách file sẽ đẩy lên GAS (được lọc bởi [`.claspignore`](file:///D:/Multi-Sport%20Tournament%20Management/.claspignore)) và đồng bộ code:
   ```powershell
   npm run clasp:status
   npm run clasp:push
   ```

## 5. Quy ước Tương thích Mã nguồn giữa GAS V8 & Vitest

Vì lõi **DOP/Functional (`04_Domain`)** chạy trực tiếp trên cả **Google Apps Script V8** (không hỗ trợ `import`/`export` ES Modules) lẫn **Node.js / Vitest** khi kiểm thử tự động, mọi file `.js` trong `src/` dùng cú pháp tương thích hai môi trường ở cuối file:

```javascript
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    // export các pure functions để Vitest import
  };
}
```
