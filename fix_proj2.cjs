const fs = require('fs');
let code = fs.readFileSync('src/components/PortfolioHome.tsx', 'utf-8');

const replacement = `  {
    id: "proj-2",
    title: "สถานที่ทำงานมหาวิทยาลัยเกษตรศาสตร์",
    description: "รับเหมาจัดสวน ปลูกต้นไม้ และปรับภูมิทัศน์ทั้งหมด",
    fullDetail: \`### มหาวิทยาลัยเกษตรศาสตร์

**ผู้ว่าจ้าง:** บริษัท หจก.จำกัดภูมิพัฒน์ คอนสตร์คชั้นแอนด์ทราฟฟิค
**สถานที่ทำงาน:** มหาวิทยาลัยเกษตรศาสตร์

#### ขอบเขตงานทั้งหมด (Scope of Work)
รับเหมาจัดสวน ปลูกต้นไม้ และดูแลงานเกี่ยวกับการปรับภูมิทัศน์ (Landscape) ทั้งหมด\`,
    category: "บริษัทเอกชน",
    images: [
      "/img2/Pict1.jpg",
      "/img2/Pict2.jpg",
      "/img2/Pict3.jpg",
      "/img2/Pict4.jpg",
      "/img2/Pict5.jpg",
      "/img2/Pict6.jpg",
      "/img2/Pict7.jpg",
      "/img2/Pict8.jpg"
    ],
    tags: ["สวนดาดฟ้า", "Living Wall", "ระบบน้ำหยดอัตโนมัติ", "ไม้มวลเบา"],
    likes: 35,
    likedBy: [],
    comments: [],
    dateString: "10 มิ.ย. 2026"
  },`;

const regex = /\{\s*id:\s*"proj-2",[\s\S]*?dateString:\s*"10 มิ\.ย\. 2026"\s*\},/;
if (regex.test(code)) {
  code = code.replace(regex, replacement);
  // Update local storage version
  code = code.replace(/surapa_projects_v6/g, "surapa_projects_v7");
  code = code.replace(/currentVersion !== "v6"/g, 'currentVersion !== "v7"');
  code = code.replace(/setItem\("surapa_version", "v6"\)/g, 'setItem("surapa_version", "v7")');
  fs.writeFileSync('src/components/PortfolioHome.tsx', code);
  console.log("Updated proj-2 successfully");
} else {
  console.log("Could not find proj-2");
}

