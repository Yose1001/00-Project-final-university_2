# 00-Project-final-university_2 — ระบบจองคิวร้านอาหาร / Restaurant Queue Booking (RMU-IT)

ระบบจองคิวร้านอาหาร (restaurant queue booking) แบบ full-stack — โปรเจคจบมหาวิทยาลัย

| ส่วน | เทคโนโลยี |
|------|-----------|
| **font-end** | Angular 15 (Angular Material, Bootstrap 5, PrimeNG, ng-bootstrap, SweetAlert2) |
| **back-end** | Spring Boot 3.2.5, Spring Data JPA, MySQL 8, OpenPDF / Apache POI, Spring Mail |

ฟีเจอร์: login / register, จัดการผู้ใช้ (manage user), เมนูอาหาร (product), ตะกร้า (cart), รายงาน PDF/Excel

---

## ความต้องการของระบบ (Prerequisites)

- **Java 17–21** (โปรเจคตั้งเป้า Java 17; ทดสอบรันด้วย Temurin 21) — อย่าใช้ JDK ใหม่กว่านี้ เพราะ Lombok/Spring Boot 3.2.5 ยังไม่รองรับ
- **Node.js 18** (Angular 15 ไม่รองรับ Node 20+)
- **MySQL 8** (หรือรันผ่าน Docker)
- **Maven 3.9+**

## การติดตั้งและรัน

### 1) ฐานข้อมูล MySQL
ใช้ Docker (วิธีที่ง่ายที่สุด):
```bash
docker run --name rmu-mysql \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=rmu_it_db \
  -p 3306:3306 -d mysql:8.0
```
> Backend ตั้ง `spring.jpa.hibernate.ddl-auto=update` ไว้ Hibernate จะสร้างตารางให้อัตโนมัติ (ฐานข้อมูลเริ่มต้นว่าง — สมัครสมาชิกก่อนถึงจะ login ได้)

### 2) Backend (Spring Boot) — http://localhost:9091/booking
```bash
cd back-end
mvn clean package -DskipTests
java -jar target/rmu-0.0.1-SNAPSHOT.jar
```

### 3) Frontend (Angular) — http://localhost:4200
```bash
cd font-end
npm install      # ครั้งแรกเท่านั้น
npm start        # = ng serve
```

## ตัวแปรสภาพแวดล้อม (Environment variables)

ค่า credential ไม่ได้ฮาร์ดโค้ดไว้ — กำหนดผ่าน env ก่อนรัน backend ตามต้องการ:

| ตัวแปร | ค่าเริ่มต้น | ใช้ทำอะไร |
|--------|-----------|-----------|
| `DB_USERNAME` | `root` | MySQL username |
| `DB_PASSWORD` | `root` | MySQL password |
| `MAIL_USERNAME` | (sender Gmail) | บัญชีส่งอีเมล |
| `MAIL_PASSWORD` | *(ว่าง)* | Gmail App Password — ต้องตั้งเองถ้าจะใช้ส่งอีเมล |

ตัวอย่าง:
```bash
export MAIL_PASSWORD=your_gmail_app_password
java -jar target/rmu-0.0.1-SNAPSHOT.jar
```
