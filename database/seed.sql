USE local_life_booking;

INSERT INTO users (username, password_hash, name, role, avatar) VALUES
('admin', '$2a$10$demo.hash.for.resume.project', '林店长', 'owner', 'https://api.dicebear.com/8.x/initials/svg?seed=LY');

INSERT INTO services (name, category, duration, price, status, description) VALUES
('深层肩颈放松', '健康护理', 60, 199, 'active', '适合久坐办公人群的肩颈舒缓护理。'),
('日常通勤美甲', '美容护理', 90, 268, 'active', '包含基础修形、护理和单色/跳色款式。'),
('证件照精修套餐', '摄影服务', 45, 158, 'active', '拍摄、选片、精修、电子版交付。');

INSERT INTO customers (name, phone, level, visits, last_visit) VALUES
('陈悦', '13800001111', 'vip', 9, '2026-06-03'),
('王宁', '13900002222', 'regular', 4, '2026-06-02'),
('赵敏', '13700003333', 'new', 1, '2026-06-01');

INSERT INTO staff (name, role, phone, skills, status) VALUES
('林店长', 'owner', '13600001111', JSON_ARRAY('运营', '审核'), 'active'),
('周技师', 'staff', '13600002222', JSON_ARRAY('肩颈', '按摩'), 'active'),
('许美甲', 'staff', '13600003333', JSON_ARRAY('美甲', '护理'), 'active');
