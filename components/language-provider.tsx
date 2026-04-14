"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "vi";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "hero.greeting": "Hi, I'm",
    "hero.role": "Frontend Developer",
    "hero.description": "Building modern, visually stunning, and highly performant web applications with cutting-edge technologies.",
    "hero.cta": "View My Work",
    "hero.contact": "Contact Me",
    "about.title": "About Me",
    "about.description": "I am a passionate Frontend Developer with a strong foundation in modern web technologies. I specialize in creating responsive, user-friendly, and visually appealing interfaces. With experience in both frontend and backend development, I bring a comprehensive understanding of the entire web development lifecycle.",
    "about.exp": "Years Exp.",
    "about.projects": "Projects",
    "about.companies": "Companies",
    "about.crafting": "Crafting",
    "about.digital": "Digital",
    "about.experiences": "Experiences",
    "about.cleanCode": "Clean Code",
    "about.cleanCodeDesc": "Writing maintainable, scalable, and highly performant code architectures.",
    "about.performance": "Performance",
    "about.performanceDesc": "Optimizing web applications for maximum speed and smooth user interactions.",
    "about.otherSkills": "Other Skills",
    "about.otherSkills.design": "Website UI Design (Figma)",
    "about.otherSkills.graphics": "Menu, Poster, Publication Design (Illustrator, Canva)",
    "about.otherSkills.photo": "Photo Editing (Photoshop)",
    "skills.title": "Tech Stack & Tools",
    "skills.frontend": "Frontend",
    "skills.backend": "Backend & DB",
    "skills.tools": "Tools & DevOps",
    "projects.title": "Featured Projects",
    "projects.shopify.title": "Shopify E-commerce Store",
    "projects.shopify.desc": "Architected and deployed a high-conversion e-commerce platform using Shopify. Engineered custom Liquid templates, optimized UI/UX for seamless mobile experiences, and integrated dynamic product variants to maximize user engagement.",
    "projects.wordpress.title": "Corporate WordPress Website",
    "projects.wordpress.desc": "Developed an enterprise-grade corporate website featuring complex asymmetrical layouts. Implemented custom DOM-based styling, integrated automated form-to-Telegram/Email pipelines, and managed robust VPS hosting via Cloudflare.",
    "projects.telegram.title": "Telegram Management Bot System",
    "projects.telegram.desc": "Engineered a comprehensive internal management system leveraging the Telegram Bot API. Designed a highly modular architecture with secure Role-Based Access Control, session management, and automated Google Workspace synchronization.",
    "projects.role": "Role",
    "projects.tech": "Technologies",
    "projects.features": "Key Features",
    "projects.viewDetails": "View Case Study",
    "projects.close": "Close",
    "projects.telegram.caseStudy": "**Project Overview:** Engineered a comprehensive internal management bot acting as a centralized command center.\n\n**Challenges & Solutions:**\n• Optimized User Flow: Implemented strict input validation to prevent operational errors and ensure data integrity.\n• Data Synchronization: Architected a dual-database system, securely storing data in PostgreSQL while automatically syncing to Google Sheets for easy administrative access.\n• Strict RBAC: Deployed Role-Based Access Control within Telegram topics. Designed distinct keyboard routing and interfaces for standard users versus administrators.\n\n**Role (Solo Developer):** Handled the entire lifecycle including architecture design, coding, bug fixing, deployment, and server configuration.",
    "projects.shopify.caseStudy": "**Project Overview:** Developed a high-conversion e-commerce store on Shopify, focusing on performance and user experience.\n\n**Challenges & Solutions:**\n• Overcoming Theme Limits: Extensively utilized `block.liquid` to render dynamic and highly customized UI components that standard themes couldn't support.\n• Complex Data Mapping: Ensured accurate rendering of complex product variants and synchronized them flawlessly with the cart system.\n• Optimization & Testing: Conducted rigorous end-to-end testing including mock purchases, configured essential third-party apps, and optimized frontend performance.\n\n**Role (Solo Developer):** Managed everything from custom Liquid development and product configuration to custom domain integration and launch.",
    "projects.wordpress.caseStudy": "**Project Overview:** Built an enterprise-grade corporate website featuring a highly complex, asymmetrical design.\n\n**Challenges & Solutions:**\n• Asymmetrical Layouts: Implemented advanced CSS techniques (negative margins, complex transforms) to achieve overlapping, uneven sections while maintaining strict cross-device responsiveness.\n• DOM-based Styling: Solved global styling conflicts on dynamic post pages (which lacked page builders) by writing custom CSS that targeted specific DOM elements via Page IDs.\n• Custom Functionality: Wrote custom JavaScript and modified `functions.php` to render specialized UI components and core business functionalities.\n\n**Role (Solo Developer):** Responsible for the entire frontend development, backend WordPress configuration, and server deployment.",
    "experience.title": "Work Experience",
    "experience.rose.company": "ROSE TRAVEL",
    "experience.rose.time": "03/2025 - 09/2025",
    "experience.rose.role": "Web Developer & Media Specialist",
    "experience.rose.desc1": "Designed and developed the company website from scratch, ensuring responsive design and SEO best practices.",
    "experience.rose.desc2": "Managed hosting infrastructure to ensure smooth and secure website operations.",
    "experience.rose.desc3": "Created graphic design publications and marketing materials for promotional campaigns.",
    "experience.rose.desc4": "Directed, filmed (using DSLR cameras), and edited brand promotional videos.",
    "experience.rose.desc5": "Managed and took primary responsibility for content strategy across social media channels.",
    "experience.smads.company": "SMADS",
    "experience.smads.time": "10/2025 - Present",
    "experience.smads.role": "Fullstack Developer & System Admin",
    "experience.smads.desc1": "Designed comprehensive UI/UX for websites, banners, logos, and media publications using Figma.",
    "experience.smads.desc2": "Developed and deployed e-commerce platforms on Shopify and WordPress (WooCommerce).",
    "experience.smads.desc3": "Built custom Dev tools and Telegram Bots for internal HR management and financial tracking.",
    "experience.smads.desc4": "Administered server systems, managed hosting and domains, ensuring high availability for all company websites.",
    "design.title": "Creative & Design",
    "design.creative": "Creative",
    "design.desc": "Beyond code, I have a deep passion for visual aesthetics, creating intuitive user interfaces, and crafting compelling graphics.",
    "design.figma": "Website UI Design (Figma)",
    "design.figmaDesc": "Crafting pixel-perfect, user-centric interfaces and interactive prototypes.",
    "design.graphics": "Menu, Poster & Publication Design",
    "design.graphicsDesc": "Designing eye-catching marketing materials using Illustrator and Canva.",
    "design.photo": "Photo Editing (Photoshop)",
    "design.photoDesc": "Professional image retouching, color grading, and visual manipulation.",
    "contact.title": "Get In Touch",
    "contact.ready": "Ready to start your next project? Let's connect and create something extraordinary together.",
    "contact.build": "Let's build",
    "contact.something": "something",
    "contact.great": "great.",
    "contact.location": "Location",
    "contact.vietnam": "Vietnam",
    "contact.connect": "Connect with me",
    "contact.marquee": "LET'S COLLABORATE • OPEN FOR WORK • LET'S COLLABORATE • OPEN FOR WORK • ",
    "contact.email": "Email Me",
    "contact.github": "GitHub",
    "contact.facebook": "Facebook",
    "github.popup.title": "Private Repository",
    "github.popup.desc": "My GitHub contains confidential company projects and cannot be made public at this time.",
    "github.popup.close": "Close",
    "footer.bio": "Frontend Developer passionate about building modern, visually stunning, and highly performant web applications.",
    "footer.available": "Available for work",
    "footer.nav": "Navigation",
    "footer.connect": "Connect",
    "footer.designed": "Designed & Built with",
    "footer.rights": "All rights reserved.",
  },
  vi: {
    "nav.home": "Trang chủ",
    "nav.about": "Giới thiệu",
    "nav.skills": "Kỹ năng",
    "nav.projects": "Dự án",
    "nav.contact": "Liên hệ",
    "hero.greeting": "Xin chào, tôi là",
    "hero.role": "Frontend Developer",
    "hero.description": "Xây dựng các ứng dụng web hiện đại, giao diện tuyệt đẹp và hiệu suất cao với các công nghệ tiên tiến nhất.",
    "hero.cta": "Xem Dự Án",
    "hero.contact": "Liên Hệ Ngay",
    "about.title": "Giới Thiệu",
    "about.description": "Tôi là một Frontend Developer đam mê với nền tảng vững chắc về các công nghệ web hiện đại. Tôi chuyên tạo ra các giao diện đáp ứng, thân thiện với người dùng và có tính thẩm mỹ cao. Với kinh nghiệm trong cả phát triển frontend và backend, tôi mang đến sự hiểu biết toàn diện về toàn bộ vòng đời phát triển web.",
    "about.exp": "Năm Kinh Nghiệm",
    "about.projects": "Dự Án",
    "about.companies": "Công Ty",
    "about.crafting": "Kiến Tạo",
    "about.digital": "Trải Nghiệm",
    "about.experiences": "Kỹ Thuật Số",
    "about.cleanCode": "Mã Sạch",
    "about.cleanCodeDesc": "Viết kiến trúc mã nguồn dễ bảo trì, có thể mở rộng và hiệu suất cao.",
    "about.performance": "Hiệu Suất",
    "about.performanceDesc": "Tối ưu hóa ứng dụng web để đạt tốc độ tối đa và tương tác mượt mà.",
    "about.otherSkills": "Kỹ Năng Khác",
    "about.otherSkills.design": "Vẽ giao diện website bằng Figma",
    "about.otherSkills.graphics": "Thiết kế menu, ấn phẩm, poster (Illustrator, Canva)",
    "about.otherSkills.photo": "Chỉnh sửa ảnh (Photoshop)",
    "skills.title": "Công Nghệ & Công Cụ",
    "skills.frontend": "Frontend",
    "skills.backend": "Backend & DB",
    "skills.tools": "Công cụ & DevOps",
    "projects.title": "Dự Án Nổi Bật",
    "projects.shopify.title": "Website Bán Hàng Shopify",
    "projects.shopify.desc": "Thiết kế và triển khai nền tảng thương mại điện tử tối ưu chuyển đổi trên Shopify. Lập trình custom Liquid templates, tối ưu hóa UI/UX cho trải nghiệm di động mượt mà và tích hợp dữ liệu biến thể sản phẩm động.",
    "projects.wordpress.title": "Website Công Ty WordPress",
    "projects.wordpress.desc": "Phát triển website doanh nghiệp cao cấp với bố cục bất đối xứng phức tạp. Triển khai styling DOM tùy chỉnh, tích hợp luồng tự động hóa form-to-Telegram/Email và quản trị hệ thống máy chủ VPS qua Cloudflare.",
    "projects.telegram.title": "Hệ Thống Quản Lý Nội Bộ Telegram Bot",
    "projects.telegram.desc": "Xây dựng hệ thống quản lý nội bộ toàn diện thông qua Telegram Bot API. Thiết kế kiến trúc module hóa cao với phân quyền RBAC bảo mật, quản lý phiên người dùng và đồng bộ hóa tự động với Google Workspace.",
    "projects.role": "Vai trò",
    "projects.tech": "Công nghệ",
    "projects.features": "Tính năng chính",
    "projects.viewDetails": "Xem Chi Tiết",
    "projects.close": "Đóng",
    "projects.telegram.caseStudy": "**Tổng quan dự án:** Xây dựng hệ thống bot Telegram quản lý nội bộ toàn diện, đóng vai trò như một trung tâm điều khiển (command center) cho doanh nghiệp.\n\n**Thách thức & Giải pháp:**\n• Tối ưu hoá luồng hành vi người dùng (User Flow): Thiết lập các bộ xác thực (validation) chặt chẽ để ngăn chặn lỗi thao tác nhầm lẫn.\n• Quản lý dữ liệu đồng bộ: Thiết kế luồng dữ liệu hai chiều, lưu trữ an toàn trong Database và tự động đồng bộ lên Google Sheets để ban quản trị dễ dàng theo dõi.\n• Phân quyền bảo mật (RBAC): Triển khai hệ thống phân quyền nghiêm ngặt theo từng Topic. Thiết kế các Route Menu Keyboard riêng biệt cho User và Admin, đảm bảo tính bảo mật và trải nghiệm cá nhân hóa.\n\n**Vai trò (Solo Developer):** Đảm nhiệm toàn bộ vòng đời phát triển từ việc thiết kế kiến trúc, lập trình, tự fix lỗi, đến deploy và cấu hình server vận hành thực tế.",
    "projects.shopify.caseStudy": "**Tổng quan dự án:** Phát triển website thương mại điện tử trên nền tảng Shopify với mục tiêu tối ưu hóa tỷ lệ chuyển đổi (Conversion Rate).\n\n**Thách thức & Giải pháp:**\n• Vượt qua giới hạn Theme: Do các giao diện custom có nhiều hạn chế, tôi đã can thiệp sâu vào mã nguồn, sử dụng `block.liquid` để render giao diện linh hoạt theo yêu cầu thiết kế.\n• Xử lý dữ liệu phức tạp: Đảm bảo việc đổ dữ liệu sản phẩm và các biến thể (variants) chính xác tuyệt đối, đồng bộ mượt mà với giỏ hàng.\n• Tối ưu & Kiểm thử: Thực hiện tối ưu hóa UI/UX, test luồng mua hàng (mock purchases), cấu hình sản phẩm và tích hợp các ứng dụng (apps) bên thứ ba để tăng tính tiện lợi.\n\n**Vai trò (Solo Developer):** Thực hiện toàn bộ từ code giao diện, cấu hình hệ thống đến việc trỏ domain và đưa website vào hoạt động chính thức.",
    "projects.wordpress.caseStudy": "**Tổng quan dự án:** Xây dựng website doanh nghiệp với yêu cầu thiết kế bất đối xứng (asymmetrical design) mang tính nghệ thuật và độ phức tạp cao.\n\n**Thách thức & Giải pháp:**\n• Bố cục phi tiêu chuẩn: Xử lý các section không đồng đều, nội dung tràn viền hoặc đè lên nhau bằng kỹ thuật CSS nâng cao (margin âm, transform translate). Đảm bảo giao diện vẫn responsive hoàn hảo trên mọi thiết bị.\n• Xử lý xung đột CSS: Tại các trang bài viết không hỗ trợ builder, tôi phải can thiệp CSS trực tiếp vào cây DOM theo từng `Page ID` để tránh làm vỡ giao diện toàn cục.\n• Lập trình chức năng tùy chỉnh: Viết các đoạn mã JavaScript nâng cao và can thiệp vào `functions.php` để render các thành phần UI đặc thù và các tính năng cốt lõi.\n\n**Vai trò (Solo Developer):** Chịu trách nhiệm toàn bộ từ Frontend đến cấu hình Backend WordPress và triển khai Server.",
    "experience.title": "Kinh Nghiệm Làm Việc",
    "experience.rose.company": "CÔNG TY TNHH TM DU LỊCH ROSE TRAVEL",
    "experience.rose.time": "03/2025 - 09/2025",
    "experience.rose.role": "Web Developer & Media Specialist",
    "experience.rose.desc1": "Thiết kế và phát triển website công ty từ con số không, đảm bảo giao diện thân thiện và chuẩn SEO.",
    "experience.rose.desc2": "Quản lý hạ tầng Hosting, đảm bảo website vận hành trơn tru và bảo mật.",
    "experience.rose.desc3": "Thiết kế các ấn phẩm đồ họa phục vụ chiến dịch Marketing (Menu, Poster, v.v.).",
    "experience.rose.desc4": "Trực tiếp lên ý tưởng, quay phim bằng máy ảnh cơ (DSLR) và dựng video quảng bá thương hiệu.",
    "experience.rose.desc5": "Quản lý và chịu trách nhiệm chính về nội dung trên các kênh truyền thông mạng xã hội (Social Media).",
    "experience.smads.company": "CÔNG TY TNHH TRUYỀN THÔNG QUẢNG CÁO SMADS",
    "experience.smads.time": "10/2025 - Nay",
    "experience.smads.role": "Fullstack Developer & System Admin",
    "experience.smads.desc1": "Thiết kế UI/UX toàn diện cho website, banner, logo và các ấn phẩm truyền thông bằng Figma.",
    "experience.smads.desc2": "Lập trình và phát triển các nền tảng thương mại điện tử trên Shopify và WordPress (WooCommerce).",
    "experience.smads.desc3": "Xây dựng các công cụ (Dev tools) và Telegram Bot phục vụ quản lý nhân sự, kiểm soát thu chi nội bộ.",
    "experience.smads.desc4": "Quản trị hệ thống máy chủ (Server Admin), quản lý Hosting, Domain và duy trì hoạt động ổn định cho toàn bộ hệ thống website.",
    "design.title": "Thiết Kế & Sáng Tạo",
    "design.creative": "Sáng tạo",
    "design.desc": "Ngoài code, tôi có niềm đam mê sâu sắc với thẩm mỹ trực quan, tạo ra giao diện người dùng trực quan và thiết kế đồ họa hấp dẫn.",
    "design.figma": "Vẽ giao diện website (Figma)",
    "design.figmaDesc": "Thiết kế giao diện hoàn hảo đến từng pixel và tạo nguyên mẫu tương tác.",
    "design.graphics": "Thiết kế menu, ấn phẩm, poster",
    "design.graphicsDesc": "Thiết kế các ấn phẩm marketing bắt mắt bằng Illustrator và Canva.",
    "design.photo": "Chỉnh sửa ảnh (Photoshop)",
    "design.photoDesc": "Chỉnh sửa hình ảnh chuyên nghiệp, chỉnh màu và xử lý hình ảnh.",
    "contact.title": "Liên Hệ",
    "contact.ready": "Sẵn sàng cho dự án tiếp theo? Hãy kết nối và cùng nhau tạo ra điều phi thường.",
    "contact.build": "Cùng tạo ra",
    "contact.something": "những điều",
    "contact.great": "tuyệt vời.",
    "contact.location": "Vị trí",
    "contact.vietnam": "Việt Nam",
    "contact.connect": "Kết nối với tôi",
    "contact.marquee": "HỢP TÁC CÙNG NHAU • SẴN SÀNG LÀM VIỆC • HỢP TÁC CÙNG NHAU • SẴN SÀNG LÀM VIỆC • ",
    "contact.email": "Gửi Email",
    "contact.github": "GitHub",
    "contact.facebook": "Facebook",
    "github.popup.title": "Dự án bảo mật",
    "github.popup.desc": "GitHub của tôi chứa các dự án bảo mật của công ty nên không thể công khai lúc này.",
    "github.popup.close": "Đóng",
    "footer.bio": "Frontend Developer đam mê xây dựng các ứng dụng web hiện đại, giao diện tuyệt đẹp và hiệu suất cao.",
    "footer.available": "Sẵn sàng làm việc",
    "footer.nav": "Điều Hướng",
    "footer.connect": "Kết Nối",
    "footer.designed": "Thiết kế & Xây dựng với",
    "footer.rights": "Đã đăng ký bản quyền.",
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    const savedLang = localStorage.getItem("language") as Language;
    if (savedLang && (savedLang === "en" || savedLang === "vi")) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLanguage(savedLang);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("language", lang);
  };

  const t = (key: string): string => {
    return (translations[language] as Record<string, string>)[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
