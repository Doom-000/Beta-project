const fs = require('fs');
let code = fs.readFileSync('src/components/PortfolioHome.tsx', 'utf-8');

const replacement = `  {
    id: "proj-3",
    title: "โครงการ PANARA บางปลา 10",
    description: "รับเหมาจัดสวน ปลูกต้นไม้ และปรับภูมิทัศน์ โครงการ PANARA บางปลา 10",
    fullDetail: \`### โครงการ PANARA บางปลา 10

**ผู้ว่าจ้าง:** บริษัท แคลลิสโต้โฮลดิ้ง จำกัด
**สถานที่ทำงาน:** โครงการ PANARA บางปลา 10

#### ขอบเขตงานทั้งหมด (Scope of Work)
รับเหมาจัดสวน ปลูกต้นไม้ และดูแลงานเกี่ยวกับการปรับภูมิทัศน์ (Landscape) ทั้งหมดภายในโครงการ\`,
    category: "บริษัทเอกชน",
    images: [
      "/img3/Pix1.jpg",
      "/img3/Pix2.jpg",
      "/img3/Pix3.jpg",
      "/img3/Pix4.jpg",
      "/img3/Pix5.jpg",
      "/img3/Pix6.jpg",
      "/img3/Pix7.jpg",
      "/img3/Pix8.jpg"
    ],
    tags: ["โครงการหมู่บ้าน", "PANARA", "จัดสวน", "ปรับภูมิทัศน์"],
    likes: 56,
    likedBy: [],
    comments: [
      {
        id: "c1",
        user: "คุณหมอสมชัย",
        text: "สวนสวยมากครับ คนไข้ชอบไปนั่งพักผ่อนกันเยอะเลย",
        date: "2 มิ.ย. 2026"
      }
    ],
    dateString: "1 มิ.ย. 2026"
  },`;

const regex = /\{\s*id:\s*"proj-3",[\s\S]*?dateString:\s*"1 มิ\.ย\. 2026"\s*\},/;
if (regex.test(code)) {
  code = code.replace(regex, replacement);
  // Update local storage version
  code = code.replace(/surapa_projects_v7/g, "surapa_projects_v8");
  code = code.replace(/currentVersion !== "v7"/g, 'currentVersion !== "v8"');
  code = code.replace(/setItem\("surapa_version", "v7"\)/g, 'setItem("surapa_version", "v8")');
  fs.writeFileSync('src/components/PortfolioHome.tsx', code);
  console.log("Updated proj-3 successfully");
} else {
  console.log("Could not find proj-3");
}
