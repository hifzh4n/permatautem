const fs = require('fs');

let content = fs.readFileSync('src/lib/data.ts', 'utf-8');

const msAdditions = `
        orgChartPage: {
            badge: "Struktur Kepimpinan",
            h1L1: "Carta ",
            h1L2: "Organisasi",
            desc: "Teraju utama Universiti Teknikal Malaysia Melaka bagi memastikan setiap program dan objektif persatuan tercapai dengan jayanya.",
            mtTitle: "Barisan Majlis Tertinggi",
            mtSession: "Sesi Akademik 2025/2026",
            biroTitle: "Biro & Portfolio Exco",
            biroDesc: "Pecahan portfolio eksekutif yang bertanggungjawab memacu aktiviti spesifik persatuan.",
            committeeCount: "Ahli Jawatankuasa",
            joinTitle: "Berpotensi Menjadi Sebahagian Dari Kami?",
            joinDesc: "PERMATA sentiasa mengalu-alukan mahasiswa Terengganu UTeM yang berbakat, komited, dan bersemangat waja untuk menyertai barisan Exco. Peluang pengalaman kepimpinan yang berharga menanti anda!",
            joinBtn: "Sertai Pasukan Exco"
        },
        programmesPage: {
            badge: "Inisiatif PERMATA",
            h1L1: "Aktiviti & ",
            h1L2: "Program Utama",
            desc: "Pelbagai inisiatif khusus direka untuk memberikan nilai tambah kepada mahasiswa Terengganu UTeM, merangkumi pemerkasaan minda, kelestarian emosi, pemeliharaan budaya, hingga ke jalinan rangkaian jangka panjang.",
            readMore: "Selanjutnya",
            ideaTitle: "Ada Idea Menarik Untuk Kami?",
            ideaDesc: "PERMATA sangat mengalu-alukan kertas kerja atau cetusan idea daripada mahasiswa untuk merangka program yang bermanfaat kepada komuniti anak Terengganu di UTeM.",
            ideaBtn: "Hantar Cadangan Kertas Kerja"
        },
`;

const enAdditions = `
        orgChartPage: {
            badge: "Leadership Structure",
            h1L1: "Organization ",
            h1L2: "Chart",
            desc: "The main leadership of Technical University of Malaysia Melaka to ensure every program and association objective is successfully achieved.",
            mtTitle: "High Council Lineup",
            mtSession: "Academic Session 2025/2026",
            biroTitle: "Exco Bureaus & Portfolios",
            biroDesc: "Breakdown of executive portfolios responsible for driving specific association activities.",
            committeeCount: "Committee Members",
            joinTitle: "Potential To Be Part Of Us?",
            joinDesc: "PERMATA always welcomes talented, committed, and strong-willed UTeM Terengganu students to join the Exco lineup. Valuable leadership experience opportunities await you!",
            joinBtn: "Join Exco Team"
        },
        programmesPage: {
            badge: "PERMATA Initiatives",
            h1L1: "Activities & ",
            h1L2: "Core Programs",
            desc: "Various specific initiatives designed to provide added value to UTeM Terengganu students, covering mind empowerment, emotional sustainability, cultural preservation, to long-term networking.",
            readMore: "Read More",
            ideaTitle: "Have an Interesting Idea For Us?",
            ideaDesc: "PERMATA highly welcomes paperwork or ideas from students to frame programs beneficial to the Terengganu community at UTeM.",
            ideaBtn: "Submit Proposal"
        },
`;

content = content.replace('nav: {', msAdditions + '\\n        nav: {');
let startEn = content.indexOf('en: {');
content = content.replace(/(en:\s*\{\s*)(aboutPermata: \{)/, '$1' + enAdditions + '        $2');

fs.writeFileSync('src/lib/data.ts', content);
console.log('Update Complete');
