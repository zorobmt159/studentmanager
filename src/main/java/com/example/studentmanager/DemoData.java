package com.example.studentmanager;

import java.util.List;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import com.example.studentmanager.entity.Student;
import com.example.studentmanager.repository.StudentRepository;

@Component
@org.springframework.core.annotation.Order(0)
@ConditionalOnProperty(name = "app.demo.seed", havingValue = "true")
public class DemoData implements ApplicationRunner {
    private final StudentRepository repository;
    private final JdbcTemplate jdbc;

    public DemoData(StudentRepository repository, JdbcTemplate jdbc) {
        this.repository = repository;
        this.jdbc = jdbc;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        jdbc.execute("CREATE TABLE IF NOT EXISTS demo_seed (id INT PRIMARY KEY)");
        if (jdbc.queryForObject("SELECT COUNT(*) FROM demo_seed WHERE id = 4", Integer.class) > 0) return;
        if (repository.count() == 0) {
            repository.saveAll(List.of(
                new Student("HV2501", "Nguyễn Hoàng Nam", "nam.nh2501@campushub.edu.vn", "0912345001", "SE2025-01"),
                new Student("HV2502", "Trần Ngọc Mai", "mai.tn2502@campushub.edu.vn", "0912345002", "SE2025-01"),
                new Student("HV2503", "Lê Quang Vinh", "vinh.lq2503@campushub.edu.vn", "0912345003", "SE2025-01"),
                new Student("HV2504", "Phạm Thanh Trúc", "truc.pt2504@campushub.edu.vn", "0912345004", "SE2025-01"),
                new Student("HV2505", "Vũ Đức Anh", "anh.vd2505@campushub.edu.vn", "0912345005", "SE2025-02"),
                new Student("HV2506", "Đặng Minh Thư", "thu.dm2506@campushub.edu.vn", "0912345006", "SE2025-02"),
                new Student("HV2507", "Bùi Tuấn Kiệt", "kiet.bt2507@campushub.edu.vn", "0912345007", "SE2025-02"),
                new Student("HV2508", "Hoàng Phương Nhi", "nhi.hp2508@campushub.edu.vn", "0912345008", "AI2025-01"),
                new Student("HV2509", "Đỗ Bảo Long", "long.db2509@campushub.edu.vn", "0912345009", "AI2025-01"),
                new Student("HV2510", "Ngô Gia Hân", "han.ng2510@campushub.edu.vn", "0912345010", "AI2025-01"),
                new Student("HV2511", "Dương Nhật Minh", "minh.dn2511@campushub.edu.vn", "0912345011", "AI2025-01"),
                new Student("HV2512", "Tạ Khánh Linh", "linh.tk2512@campushub.edu.vn", "0912345012", "DS2025-01"),
                new Student("HV2513", "Lý Quốc Bảo", "bao.lq2513@campushub.edu.vn", "0912345013", "DS2025-01"),
                new Student("HV2514", "Châu Thảo Vy", "vy.ct2514@campushub.edu.vn", "0912345014", "DS2025-01"),
                new Student("HV2515", "Trịnh Hải Đăng", "dang.th2515@campushub.edu.vn", "0912345015", "UX2025-01"),
                new Student("HV2516", "Mai Quỳnh Anh", "anh.mq2516@campushub.edu.vn", "0912345016", "UX2025-01")
            ));
        }
        jdbc.update("INSERT INTO demo_seed (id) VALUES (4)");
    }
}
