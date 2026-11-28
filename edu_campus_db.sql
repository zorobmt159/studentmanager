-- ============================================================
-- CampusHub - Hệ thống quản lý sinh viên & lớp học
-- Database mới: edu_campus_db (SQL Server)
-- Tài khoản kết nối mặc định: sa / 123456
-- ============================================================

IF DB_ID(N'edu_campus_db') IS NULL
BEGIN
    CREATE DATABASE [edu_campus_db];
END
GO

USE [edu_campus_db];
GO

-- Bảng lớp học
IF OBJECT_ID(N'dbo.classes', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.classes (
        id UNIQUEIDENTIFIER NOT NULL CONSTRAINT PK_classes PRIMARY KEY DEFAULT NEWID(),
        class_name NVARCHAR(255) NOT NULL CONSTRAINT UQ_classes_class_name UNIQUE
    );
END
GO

-- Bảng sinh viên
IF OBJECT_ID(N'dbo.students', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.students (
        id UNIQUEIDENTIFIER NOT NULL CONSTRAINT PK_students PRIMARY KEY DEFAULT NEWID(),
        student_code NVARCHAR(255) NULL,
        full_name NVARCHAR(255) NULL,
        email NVARCHAR(255) NULL,
        phone NVARCHAR(255) NULL,
        class_name NVARCHAR(255) NULL
    );
END
GO

-- Thêm dữ liệu lớp học mẫu (không ghi đè nếu đã tồn tại)
DECLARE @SeedClasses TABLE (class_name NVARCHAR(255));
INSERT INTO @SeedClasses (class_name) VALUES
    (N'SE2025-01'),
    (N'SE2025-02'),
    (N'AI2025-01'),
    (N'DS2025-01'),
    (N'UX2025-01');

INSERT INTO dbo.classes (id, class_name)
SELECT NEWID(), sc.class_name
FROM @SeedClasses sc
WHERE NOT EXISTS (
    SELECT 1 FROM dbo.classes c WHERE LOWER(c.class_name) = LOWER(sc.class_name)
);
GO

-- Thêm dữ liệu sinh viên mẫu (16 hồ sơ mới)
DECLARE @SeedStudents TABLE (
    student_code NVARCHAR(255),
    full_name NVARCHAR(255),
    email NVARCHAR(255),
    phone NVARCHAR(255),
    class_name NVARCHAR(255)
);

INSERT INTO @SeedStudents (student_code, full_name, email, phone, class_name) VALUES
    (N'HV2501', N'Nguyễn Hoàng Nam',     N'nam.nh2501@campushub.edu.vn',   N'0912345001', N'SE2025-01'),
    (N'HV2502', N'Trần Ngọc Mai',        N'mai.tn2502@campushub.edu.vn',   N'0912345002', N'SE2025-01'),
    (N'HV2503', N'Lê Quang Vinh',        N'vinh.lq2503@campushub.edu.vn',  N'0912345003', N'SE2025-01'),
    (N'HV2504', N'Phạm Thanh Trúc',      N'truc.pt2504@campushub.edu.vn',  N'0912345004', N'SE2025-01'),
    (N'HV2505', N'Vũ Đức Anh',           N'anh.vd2505@campushub.edu.vn',   N'0912345005', N'SE2025-02'),
    (N'HV2506', N'Đặng Minh Thư',        N'thu.dm2506@campushub.edu.vn',   N'0912345006', N'SE2025-02'),
    (N'HV2507', N'Bùi Tuấn Kiệt',        N'kiet.bt2507@campushub.edu.vn',  N'0912345007', N'SE2025-02'),
    (N'HV2508', N'Hoàng Phương Nhi',     N'nhi.hp2508@campushub.edu.vn',   N'0912345008', N'AI2025-01'),
    (N'HV2509', N'Đỗ Bảo Long',          N'long.db2509@campushub.edu.vn',  N'0912345009', N'AI2025-01'),
    (N'HV2510', N'Ngô Gia Hân',          N'han.ng2510@campushub.edu.vn',   N'0912345010', N'AI2025-01'),
    (N'HV2511', N'Dương Nhật Minh',      N'minh.dn2511@campushub.edu.vn',  N'0912345011', N'AI2025-01'),
    (N'HV2512', N'Tạ Khánh Linh',        N'linh.tk2512@campushub.edu.vn',  N'0912345012', N'DS2025-01'),
    (N'HV2513', N'Lý Quốc Bảo',          N'bao.lq2513@campushub.edu.vn',   N'0912345013', N'DS2025-01'),
    (N'HV2514', N'Châu Thảo Vy',         N'vy.ct2514@campushub.edu.vn',    N'0912345014', N'DS2025-01'),
    (N'HV2515', N'Trịnh Hải Đăng',       N'dang.th2515@campushub.edu.vn',  N'0912345015', N'UX2025-01'),
    (N'HV2516', N'Mai Quỳnh Anh',        N'anh.mq2516@campushub.edu.vn',   N'0912345016', N'UX2025-01');

INSERT INTO dbo.students (id, student_code, full_name, email, phone, class_name)
SELECT NEWID(), ss.student_code, ss.full_name, ss.email, ss.phone, ss.class_name
FROM @SeedStudents ss
WHERE NOT EXISTS (
    SELECT 1 FROM dbo.students s WHERE LOWER(s.student_code) = LOWER(ss.student_code)
);
GO

SELECT COUNT(*) AS TotalClasses FROM dbo.classes;
SELECT COUNT(*) AS TotalStudents FROM dbo.students;
GO
