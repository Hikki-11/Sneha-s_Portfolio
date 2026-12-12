import { PDFDocument, PDFFont, PDFPage, StandardFonts, rgb } from 'pdf-lib';

interface ResumeProjectEntry {
  name: string;
  tech: string;
  bullet: string;
}

interface ResumeSkillRow {
  label: string;
  items: string;
}

const RESUME_DATA = {
  name: 'SNEHA R',
  title: 'Full Stack Developer  |  AI & ML Enthusiast',
  location: 'Madurai, Tamil Nadu, India',
  phone: '+91 6381315310',
  email: 'snehar5310@gmail.com',
  links: 'github.com/sneha-cosmo  |  linkedin.com/in/sneha-r-tech',
  summary:
    'Aspiring Software Developer focused on Full Stack Development and Artificial Intelligence & Machine Learning. Skilled in designing and building dynamic web applications, developing intelligent solutions, and transforming creative ideas into scalable, efficient applications that address real-world challenges.',
  education: {
    institution: 'PSNA College of Engineering and Technology, Dindigul',
    degree: 'B.E. Computer Science and Engineering',
    period: '2024 - 2028',
    cgpa: 'CGPA: 8.72',
  },
  experience: {
    role: 'Designer & Developer',
    organization: 'QixArc',
    period: 'Present',
    summary:
      'Designing and developing responsive web applications and digital interfaces with a focus on usability, performance, and scalable frontend engineering.',
  },
  skills: [
    {
      label: 'Languages:',
      items: 'Java, Python, C, C++',
    },
    {
      label: 'Frontend & Web:',
      items: 'HTML5, CSS3, JavaScript, Bootstrap, Responsive Web Design, DOM Manipulation',
    },
    {
      label: 'Backend & Databases:',
      items: 'Core Java, Spring Boot, JDBC, CRUD Operations, MongoDB, MySQL, Snowflake',
    },
    {
      label: 'AI & Machine Learning:',
      items: 'TensorFlow, Keras, Streamlit, Deep Learning, Computer Vision, Anomaly Detection, Predictive Maintenance',
    },
    {
      label: 'IoT & Cloud:',
      items: 'ESP32, Embedded AI, Sensor Integration, AWS, MongoDB Atlas, Supabase Cloud, Streamlit Cloud',
    },
    {
      label: 'Tools & Concepts:',
      items: 'VS Code, IntelliJ IDEA, Eclipse, Git, GitHub, Google Colab, OOP, Data Structures & Algorithms',
    },
  ] as ResumeSkillRow[],
  projects: [
    {
      name: 'Digital AI Twin',
      tech: 'IoT · Python · AI/ML',
      bullet:
        'Built an AI-powered digital twin platform simulating urban infrastructure with real-time IoT telemetry and prediction engines for traffic, energy, and environmental monitoring.',
    },
    {
      name: 'SafeRoad AI',
      tech: 'Python · TensorFlow · MobileNetV2 · Streamlit',
      bullet:
        'Engineered an AI pothole detection and visual severity analysis system using MobileNetV2 transfer learning, deployed publicly on Streamlit Cloud.',
    },
    {
      name: 'Smart Energy Meter',
      tech: 'ESP32 · LCD · Embedded Systems · IoT',
      bullet:
        'Built a real-time ESP32 metering prototype measuring Current (A), Power (W), and Energy Consumption (kWh) aligned with UN SDG 7.',
    },
    {
      name: 'Cosmo - AI Chatbot Assistant',
      tech: 'HTML · CSS · JavaScript · MongoDB · REST API',
      bullet:
        'Developed a full-stack conversational web assistant integrating REST APIs for dynamic response generation and MongoDB for chat persistence.',
    },
    {
      name: 'Hospital Management System',
      tech: 'Java · JDBC · MongoDB',
      bullet:
        'Architected a Java OOP clinical records and billing application with exception-safe CRUD workflows for patients, doctors, and appointments.',
    },
    {
      name: 'Fruit Store Website',
      tech: 'HTML5 · CSS3 · JavaScript · Bootstrap 5',
      bullet:
        'Built a mobile-first responsive e-commerce storefront with interactive JavaScript components and clean grid layout.',
    },
    {
      name: 'Micro Failure Whisperer & Digital Smell',
      tech: 'Python · TensorFlow · IoT · Embedded AI',
      bullet:
        'Developing multi-sensor deep learning predictive maintenance and gas-leakage anomaly detection pipelines with real-time alerting.',
    },
  ] as ResumeProjectEntry[],
  hackathonsAndWorkshops: [
    'HACKXTREME 26 (24-Hr National Hackathon, KRCE Trichy): Built AI Digital Twin; recognized by Media Wave and shortlisted for an internship.',
    'Smart India Hackathon (SIH): Conceptualized a Disaster Response Drone for emergency rescue and situational awareness.',
    'MSME Technical Presentation: Presented Micro Failure Whisperer & Digital Smell for industrial safety and predictive maintenance.',
    'Workshops: Snowflake Cloud Data Warehousing (1 week) | IoT, Sensor Integration & Embedded Systems (1 month).',
  ],
  achievements:
    'Media Wave Recognition & Internship Shortlist (HACKXTREME 26) | Consistent LeetCode Algorithmic Practice | IEEE Association Member | Ideathons & Collaborative Builds',
  certifications:
    'AWS Gen AI | MongoDB (11 Skill Badges) | Cisco IoT | CSC ADPP (Python, C, C++) | Oracle Academy Java | Snowflake (6 Badges) | IBM Cognitive Class ML with Python | Microsoft Learn Azure AI & Cloud | Livewire Chatbot Internship',
};

function sanitizeWinAnsi(text: string): string {
  return text
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2022/g, '-')
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, ' ');
}

function wrapText(
  text: string,
  font: PDFFont,
  size: number,
  maxWidth: number
): string[] {
  const safe = sanitizeWinAnsi(text);
  const words = safe.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function generateResumePdfBytes(): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle('Sneha R - Resume');
  pdfDoc.setAuthor('Sneha R');
  pdfDoc.setSubject('Full Stack Developer | AI & ML Enthusiast');
  pdfDoc.setCreator('Sneha R Portfolio');

  const regular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const pageWidth = 595.28; // A4 width in pt
  const pageHeight = 841.89; // A4 height in pt
  const marginX = 36;
  const contentWidth = pageWidth - marginX * 2;
  const bottomMargin = 32;

  const dark = rgb(0.06, 0.06, 0.07);
  const bodyColor = rgb(0.18, 0.19, 0.21);
  const muted = rgb(0.36, 0.38, 0.42);
  const ruleColor = rgb(0.75, 0.77, 0.8);

  let page: PDFPage = pdfDoc.addPage([pageWidth, pageHeight]);
  let y = pageHeight - 36;

  const ensureSpace = (needed: number) => {
    if (y - needed < bottomMargin) {
      page = pdfDoc.addPage([pageWidth, pageHeight]);
      y = pageHeight - 38;
    }
  };

  const drawSectionHeading = (label: string) => {
    ensureSpace(26);
    y -= 6;
    page.drawText(sanitizeWinAnsi(label), {
      x: marginX,
      y,
      size: 9,
      font: bold,
      color: dark,
    });
    y -= 4;
    page.drawLine({
      start: { x: marginX, y },
      end: { x: pageWidth - marginX, y },
      thickness: 0.75,
      color: ruleColor,
    });
    y -= 11;
  };

  const drawRightText = (
    text: string,
    yPos: number,
    font: PDFFont,
    size: number,
    color = muted
  ) => {
    const safe = sanitizeWinAnsi(text);
    const w = font.widthOfTextAtSize(safe, size);
    page.drawText(safe, {
      x: pageWidth - marginX - w,
      y: yPos,
      size,
      font,
      color,
    });
  };

  // Header
  page.drawText(RESUME_DATA.name, {
    x: marginX,
    y,
    size: 20,
    font: bold,
    color: dark,
  });
  drawRightText(RESUME_DATA.location, y + 6, regular, 8, muted);
  drawRightText(
    `${RESUME_DATA.phone}  |  ${RESUME_DATA.email}`,
    y - 5,
    regular,
    8,
    bodyColor
  );

  y -= 14;
  page.drawText(sanitizeWinAnsi(RESUME_DATA.title), {
    x: marginX,
    y,
    size: 9.5,
    font: regular,
    color: bodyColor,
  });
  drawRightText(RESUME_DATA.links, y - 1, regular, 7.8, muted);

  y -= 8;
  page.drawLine({
    start: { x: marginX, y },
    end: { x: pageWidth - marginX, y },
    thickness: 1.25,
    color: dark,
  });
  y -= 13;

  // Profile Summary
  const summaryLines = wrapText(RESUME_DATA.summary, regular, 8.3, contentWidth);
  for (const line of summaryLines) {
    page.drawText(line, {
      x: marginX,
      y,
      size: 8.3,
      font: regular,
      color: bodyColor,
    });
    y -= 11;
  }

  // Education
  drawSectionHeading('EDUCATION');
  page.drawText(sanitizeWinAnsi(RESUME_DATA.education.institution), {
    x: marginX,
    y,
    size: 8.8,
    font: bold,
    color: dark,
  });
  drawRightText(RESUME_DATA.education.period, y, regular, 8.2, muted);
  y -= 11;
  page.drawText(sanitizeWinAnsi(RESUME_DATA.education.degree), {
    x: marginX,
    y,
    size: 8.3,
    font: regular,
    color: bodyColor,
  });
  drawRightText(RESUME_DATA.education.cgpa, y, bold, 8.3, dark);
  y -= 10;

  // Experience
  drawSectionHeading('EXPERIENCE');
  page.drawText(
    sanitizeWinAnsi(
      `${RESUME_DATA.experience.organization} - ${RESUME_DATA.experience.role}`
    ),
    {
      x: marginX,
      y,
      size: 8.8,
      font: bold,
      color: dark,
    }
  );
  drawRightText(RESUME_DATA.experience.period, y, regular, 8.2, muted);
  y -= 11;
  const expLines = wrapText(
    RESUME_DATA.experience.summary,
    regular,
    8.1,
    contentWidth
  );
  for (const line of expLines) {
    page.drawText(line, {
      x: marginX,
      y,
      size: 8.1,
      font: regular,
      color: bodyColor,
    });
    y -= 10.5;
  }

  // Technical Skills
  drawSectionHeading('TECHNICAL SKILLS');
  const labelColWidth = 104;
  for (const row of RESUME_DATA.skills) {
    const itemLines = wrapText(
      row.items,
      regular,
      8.0,
      contentWidth - labelColWidth
    );
    ensureSpace(itemLines.length * 10.5 + 3);
    page.drawText(sanitizeWinAnsi(row.label), {
      x: marginX,
      y,
      size: 8.0,
      font: bold,
      color: dark,
    });
    for (let i = 0; i < itemLines.length; i++) {
      page.drawText(itemLines[i], {
        x: marginX + labelColWidth,
        y: y - i * 10.2,
        size: 8.0,
        font: regular,
        color: bodyColor,
      });
    }
    y -= itemLines.length * 10.2 + 2;
  }

  // Projects
  drawSectionHeading('PROJECTS');
  for (const proj of RESUME_DATA.projects) {
    const bulletLines = wrapText(
      `- ${proj.bullet}`,
      regular,
      7.9,
      contentWidth - 6
    );
    ensureSpace(12 + bulletLines.length * 10 + 4);

    // Prevent any overlap between project title and right-aligned tech stack
    const safeName = sanitizeWinAnsi(proj.name);
    const safeTech = sanitizeWinAnsi(proj.tech);
    const nameWidth = bold.widthOfTextAtSize(safeName, 8.6);
    const techWidth = regular.widthOfTextAtSize(safeTech, 7.6);
    const fitsSameLine = nameWidth + techWidth + 16 <= contentWidth;

    page.drawText(safeName, {
      x: marginX,
      y,
      size: 8.6,
      font: bold,
      color: dark,
    });

    if (fitsSameLine) {
      drawRightText(safeTech, y + 0.5, regular, 7.6, muted);
      y -= 10.5;
    } else {
      y -= 9.5;
      page.drawText(safeTech, {
        x: marginX + 4,
        y,
        size: 7.5,
        font: regular,
        color: muted,
      });
      y -= 10;
    }

    for (const line of bulletLines) {
      page.drawText(line, {
        x: marginX + 4,
        y,
        size: 7.9,
        font: regular,
        color: bodyColor,
      });
      y -= 9.8;
    }
    y -= 2.5;
  }

  // Hackathons, Presentations & Workshops
  drawSectionHeading('HACKATHONS, PRESENTATIONS & WORKSHOPS');
  for (const item of RESUME_DATA.hackathonsAndWorkshops) {
    const lines = wrapText(`- ${item}`, regular, 7.9, contentWidth - 4);
    ensureSpace(lines.length * 9.8 + 2);
    for (const line of lines) {
      page.drawText(line, {
        x: marginX + 2,
        y,
        size: 7.9,
        font: regular,
        color: bodyColor,
      });
      y -= 9.8;
    }
    y -= 1.5;
  }

  // Achievements & Certifications
  drawSectionHeading('ACHIEVEMENTS & CERTIFICATIONS');
  const achLines = wrapText(
    `Achievements: ${RESUME_DATA.achievements}`,
    regular,
    7.9,
    contentWidth - 4
  );
  ensureSpace(achLines.length * 9.8 + 4);
  for (const line of achLines) {
    page.drawText(line, {
      x: marginX + 2,
      y,
      size: 7.9,
      font: regular,
      color: bodyColor,
    });
    y -= 9.8;
  }
  y -= 2;

  const certLines = wrapText(
    `Certifications: ${RESUME_DATA.certifications}`,
    regular,
    7.9,
    contentWidth - 4
  );
  ensureSpace(certLines.length * 9.8 + 4);
  for (const line of certLines) {
    page.drawText(line, {
      x: marginX + 2,
      y,
      size: 7.9,
      font: regular,
      color: bodyColor,
    });
    y -= 9.8;
  }

  return pdfDoc.save();
}

function isValidPdfBytes(bytes: Uint8Array): boolean {
  if (bytes.length < 8) return false;
  return (
    bytes[0] === 0x25 && // %
    bytes[1] === 0x50 && // P
    bytes[2] === 0x44 && // D
    bytes[3] === 0x46 && // F
    bytes[4] === 0x2d // -
  );
}

async function getVerifiedResumePdfBlob(resumePath: string): Promise<Blob> {
  try {
    const response = await fetch(resumePath, {
      credentials: 'same-origin',
      cache: 'no-store',
    });
    if (response.ok) {
      const arrayBuffer = await response.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      if (isValidPdfBytes(bytes)) {
        return new Blob([bytes], { type: 'application/pdf' });
      }
    }
  } catch {
    // Fall back to client-side pdf-lib generation
  }

  const generated = await generateResumePdfBytes();
  const copy = new Uint8Array(generated.byteLength);
  copy.set(generated);
  return new Blob([copy], { type: 'application/pdf' });
}

export async function downloadVerifiedResumePdf(
  resumePath = '/SNEHA_RESUME.pdf',
  fileName = 'SNEHA_R_Resume.pdf'
): Promise<void> {
  const blob = await getVerifiedResumePdfBlob(resumePath);
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = fileName;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 4000);
}

export async function openVerifiedResumePdfInNewTab(
  resumePath = '/SNEHA_RESUME.pdf'
): Promise<void> {
  const blob = await getVerifiedResumePdfBlob(resumePath);
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 60_000);
}
