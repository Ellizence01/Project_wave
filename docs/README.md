# WaveWatch — GitHub Pages edition

เวอร์ชันเว็บไซต์ Static (HTML, CSS และ JavaScript) ที่แปลงจาก Flask WaveWatch V5 โดยคงหน้าโครงงานและ Dashboard เดิม ไม่ต้องเปิดเครื่องเซิร์ฟเวอร์ ไม่ต้องติดตั้ง Python และไม่ต้องใช้ `app.py` เพื่อแสดงเว็บไซต์

## เปิดใช้งานผ่าน GitHub (ไม่ต้องใช้ Terminal)
1. แตกไฟล์ ZIP บนเครื่อง **ครั้งเดียว** เพื่อเอาไฟล์ขึ้น GitHub (หรือใช้เครื่องมืออัปโหลดไฟล์ตามที่สะดวก)
2. สร้าง public repository ใหม่ (เช่น `wavewatch`) หรือใช้ repository เดิม โดยสำรองเวอร์ชัน Flask ก่อน
3. ในแท็บ Code เลือก Add file → Upload files แล้วอัปโหลด **เนื้อหาภายใน ZIP ทั้งหมด** (ไม่ใช่อัปโหลดไฟล์ ZIP อย่างเดียว) ให้ `index.html` อยู่ที่ root ของ repository และเก็บโฟลเดอร์ `projectwave/` กับ `static/` ไว้ตามเดิม
4. กด Commit changes
5. ไปที่ Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main → /(root) → Save (หากสาขาหลักชื่ออื่นให้เลือกสาขานั้น)
6. รอ GitHub แสดง URL ที่หน้า Settings → Pages จากนั้นเปิด URL ดังกล่าว หน้า Dashboard อยู่ที่ `/projectwave/` ภายใต้ URL ของเว็บไซต์

**โครงสร้างไฟล์**
```
index.html
projectwave/
  index.html
static/
  home.css
  home.js
  style.css
  main.js
  wave-data.js
.nojekyll
README.md
```

## ข้อมูลสาธิต
- ค่าคลื่น 120 ช่วงเวลาและชุดอ้างอิง 1,000 ค่าต่อทุ่น มาจากตัวสร้างข้อมูลจำลองใน app.py เดิม (8 ทุ่น; ชุดข้อมูลเดิมแบบ deterministic)
- JavaScript คำนวณ P90/P95/P99 ด้วยเกณฑ์เดิม และคำนวณเวลาเริ่ม/สิ้นสุดให้สิ้นสุดที่ช่วง 3 ชั่วโมงล่าสุดในประเทศไทยทุกครั้งเมื่อเปิดหรือรีเฟรชหน้า
- นาฬิกาเวลาไทยอัปเดตทุกวินาที ส่วนค่าคลื่นยังเป็นข้อมูลจำลองชุดเดิม ไม่ใช่คลื่นจริงหรือการพยากรณ์
- ไม่มี Python backend หรือ endpoint `/api/demo-wave` แล้ว; การแสดงข้อมูลของ Dashboard ทำในเบราว์เซอร์
- หากต้องการใส่รูปทีม ให้เพิ่มไฟล์ภาพ `member1.jpg`, `member2.jpg`, `advisor.jpg` ลงใน `static/` (หากไม่มีรูปจะใช้ชื่อย่อ)
- ถ้าต้องการเชื่อมโมเดล Python หรืออัปเดตข้อมูลจริงในอนาคต ต้องใช้บริการ backend หรือ workflow สำหรับเตรียมข้อมูลที่เผยแพร่เป็นไฟล์ static แยกต่างหาก
