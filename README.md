# Quản lý sinh viên – Spring Boot & SQL Server

Ứng dụng quản lý sinh viên xây dựng bằng **Java 17 / Spring Boot 3.3 / Spring Data JPA / SQL Server**.

## 1. Khởi tạo Database (SQL Server)
1. Mở SSMS hoặc dùng `sqlcmd` kết nối SQL Server (`localhost:1433`, tài khoản `sa` / mật khẩu `123456`).
2. Chạy file `edu_campus_db.sql` để tạo database `edu_campus_db`, hai bảng `dbo.classes`, `dbo.students` và nạp sẵn 5 lớp cùng 16 sinh viên mẫu (`HV2501` – `HV2516`).

```powershell
sqlcmd -S "localhost,1433" -U sa -P 123456 -C -f 65001 -i edu_campus_db.sql
```

## 2. Chạy ứng dụng
Chạy trực tiếp file `RUN.bat` hoặc bằng PowerShell:

```powershell
$env:SPRING_PROFILES_ACTIVE='sqlserver'
.\mvnw.cmd spring-boot:run
```

## 3. Đường dẫn
- Giao diện quản lý sinh viên: `http://localhost:8081/students`
- Swagger UI (Test API): `http://localhost:8081/swagger-ui.html`
- REST API sinh viên: `http://localhost:8081/api/students`

## 4. Kiểm thử
```powershell
.\mvnw.cmd test
```
