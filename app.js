/**
 * Interactive Geometry Quiz: Parallel Lines & Angles
 * Application Logic Engine
 */

// Question Database
const QUESTIONS = {
    1: {
        number: 1,
        image: "images/q1.png",
        statusText: "โจทย์ระดับเริ่มต้น",
        hint: "สังเกตความสัมพันธ์ของมุมสมนัยและมุมบนเส้นตรง. มุม 105 องศาและมุม 2 อยู่ตำแหน่งเยื้องสมนัยกัน จึงมีขนาดเท่ากัน ส่วนมุม 1 และมุม 105 องศาเป็นมุมประชิดบนเส้นตรงเดียวกัน รวมกันได้ 180 องศา",
        angles: [
            { id: "q1_a1", label: "∠1", correctAnswer: 75 },
            { id: "q1_a2", label: "∠2", correctAnswer: 105 }
        ],
        steps: [
            {
                num: 1,
                desc: "หามุม <strong>∠1</strong>: มุม 105° และ ∠1 เป็นมุมประชิดบนเส้นตรงเดียวกัน (Supplementary Angles) ที่รวมกันได้ 180° เสมอ",
                calc: "∠1 = 180° - 105° = 75°"
            },
            {
                num: 2,
                desc: "หามุม <strong>∠2</strong>: มุม 105° และ ∠2 อยู่ตำแหน่งเดียวกันบนจุดตัดเส้นคู่ขนาน จึงเป็นมุมสมนัย (Corresponding Angles) ที่มีขนาดเท่ากัน",
                calc: "∠2 = 105°"
            }
        ]
    },
    2: {
        number: 2,
        image: "images/q2.png",
        statusText: "โจทย์ระดับเริ่มต้น",
        hint: "พิจารณาสัญลักษณ์หัวลูกศรบนเส้นตรงที่ระบุว่าขนานกัน. มุม 40 องศาคือมุมแหลม. สังเกตมุมแย้งสลับข้างในเพื่อหามุม 2. จากนั้นหาขนาดของมุมป้าน 1 โดยการหักลบออกจากมุมบนเส้นตรง (180 องศา)",
        angles: [
            { id: "q2_a1", label: "∠1", correctAnswer: 140 },
            { id: "q2_a2", label: "∠2", correctAnswer: 40 }
        ],
        steps: [
            {
                num: 1,
                desc: "หามุม <strong>∠2</strong>: มุม 40° และ ∠2 เป็นมุมแย้งภายใน (Alternate Interior Angles) ที่เกิดจากเส้นตรงขนานสองเส้นและมีเส้นตรงเส้นหนึ่งมาตัดผ่าน มุมแย้งภายในจะมีขนาดเท่ากันเสมอ",
                calc: "∠2 = 40°"
            },
            {
                num: 2,
                desc: "หามุม <strong>∠1</strong>: สังเกตว่า ∠1 เป็นมุมประชิดบนเส้นตรงเดียวกันกับมุมแย้ง หรือมุมภายในร่วมข้างเดียวกันกับมุม 40° ซึ่งต้องรวมกันได้ 180° เสมอ",
                calc: "∠1 = 180° - 40° = 140°"
            }
        ]
    },
    3: {
        number: 3,
        image: "images/q3.png",
        statusText: "โจทย์ระดับปานกลาง",
        hint: "มีมุมแหลมหนึ่งมุมคือ 50 องศา. มุม 1 และมุม 50 องศาเป็นมุมแย้งภายในกัน (มีขนาดเท่ากัน) ส่วนมุม 2 และมุม 3 เป็นมุมป้าน. ลองหาความสัมพันธ์ของมุมป้านประชิดบนเส้นตรงเดียวกัน",
        angles: [
            { id: "q3_a1", label: "∠1", correctAnswer: 50 },
            { id: "q3_a2", label: "∠2", correctAnswer: 130 },
            { id: "q3_a3", label: "∠3", correctAnswer: 130 }
        ],
        steps: [
            {
                num: 1,
                desc: "หามุม <strong>∠1</strong>: ∠1 และมุม 50° เป็นมุมแย้งภายใน (Alternate Angles) บนเส้นตัดเดียวกัน ดังนั้นจึงมีขนาดเท่ากัน",
                calc: "∠1 = 50°"
            },
            {
                num: 2,
                desc: "หามุม <strong>∠2</strong>: สังเกตว่า ∠2 เป็นมุมประชิดกับ ∠1 บนเส้นตรงเดียวกัน ดังนั้นผลรวมมุมจึงเท่ากับ 180°",
                calc: "∠2 = 180° - 50° = 130°"
            },
            {
                num: 3,
                desc: "หามุม <strong>∠3</strong>: สังเกตว่า ∠3 อยู่ในตำแหน่งมุมสมนัยและตรงข้ามขนานกัน หรือคำนวณจากมุมประชิดบนเส้นตรงร่วมกับมุม 50° บนเส้นคู่ขนานด้านขวา",
                calc: "∠3 = 180° - 50° = 130°"
            }
        ]
    },
    4: {
        number: 4,
        image: "images/q4.png",
        statusText: "โจทย์ระดับท้าทาย",
        hint: "โจทย์ข้อนี้เกิดจากระบบเส้นขนานสองคู่ตัดกัน (มีสี่เหลี่ยมด้านขนานอยู่ตรงกลาง). สังเกตมุม 25 องศา ซึ่งเป็นมุมแหลม. ทุกๆ มุมแหลมในรูปนี้จะมีขนาดเท่ากันทั้งหมด และมุมป้านทุกมุมจะมีขนาด 180 - 25 องศา",
        angles: [
            { id: "q4_a1", label: "∠1", correctAnswer: 25 },
            { id: "q4_a2", label: "∠2", correctAnswer: 155 },
            { id: "q4_a3", label: "∠3", correctAnswer: 155 },
            { id: "q4_a4", label: "∠4", correctAnswer: 155 },
            { id: "q4_a5", label: "∠5", correctAnswer: 25 }
        ],
        steps: [
            {
                num: 1,
                desc: "ทำความเข้าใจระบบมุม: รูปนี้เกิดจากเส้นขนาน 2 ชุดตัดกัน ทำให้เกิดมุมแหลมที่มีขนาดเท่ากันทั้งหมด และมุมป้านที่มีขนาดเท่ากันทั้งหมด",
                calc: "มุมแหลม = 25° | มุมป้าน = 180° - 25° = 155°"
            },
            {
                num: 2,
                desc: "จำแนกมุมแหลม: มุมแหลมทั้งหมดในรูปนี้ได้แก่ ∠1, ∠5 และมุม 25° ที่กำหนดให้",
                calc: "∠1 = 25° และ ∠5 = 25°"
            },
            {
                num: 3,
                desc: "จำแนกมุมป้าน: มุมป้านทั้งหมดในรูปนี้ได้แก่ ∠2, ∠3 และ ∠4 ซึ่งจะกาง 155°",
                calc: "∠2 = 155°, ∠3 = 155°, ∠4 = 155°"
            }
        ]
    },
    5: {
        number: 5,
        image: "images/q5.png",
        statusText: "โจทย์ระดับประยุกต์ขั้นสูง",
        hint: "แยกพิจารณาทีละซีก!\n- ซีกซ้าย (เส้นตัดเส้นที่ 1): พิจารณามุม 60 องศาเพื่อหาค่าของมุมหมวก 1 และ 2\n- ซีกขวา (เส้นตัดเส้นที่ 2): พิจารณามุม 40 องศาเพื่อหาค่าของมุมหมวก 3, 4 และ 5",
        angles: [
            { id: "q5_a1", label: "1̂", correctAnswer: 120 },
            { id: "q5_a2", label: "2̂", correctAnswer: 60 },
            { id: "q5_a3", label: "3̂", correctAnswer: 40 },
            { id: "q5_a4", label: "4̂", correctAnswer: 140 },
            { id: "q5_a5", label: "5̂", correctAnswer: 140 }
        ],
        steps: [
            {
                num: 1,
                desc: "พิจารณาเส้นตัดซีกซ้าย: มุมแหลมที่กำหนดมาคือ 60°\n- มุม 1̂ และมุม 60° เป็นมุมภายในบนข้างเดียวกันของเส้นตัด จึงรวมกันได้ 180°\n- มุม 2̂ และมุม 60° เป็นมุมแย้งภายใน (Alternate Interior Angles) จึงมีขนาดเท่ากัน",
                calc: "1̂ = 180° - 60° = 120° และ 2̂ = 60°"
            },
            {
                num: 2,
                desc: "พิจารณาเส้นตัดซีกขวา: มุมแหลมที่โจทย์กำหนดคือ 40°\n- มุม 3̂ เป็นมุมแย้งภายใน (Alternate Interior Angle) กับมุม 40°\n- มุม 4̂ ประชิดกับมุม 3̂ บนเส้นตรงขนานด้านล่าง รวมกันกาง 180°\n- มุม 5̂ เป็นมุมภายในร่วมข้างเดียวกันกับมุม 40° บนเส้นคู่ขนานด้านบน รวมกันกาง 180°",
                calc: "3̂ = 40°, 4̂ = 180° - 40° = 140°, 5̂ = 180° - 40° = 140°"
            }
        ]
    },
    6: {
        number: 6,
        image: "images/q6.png",
        statusText: "โจทย์ระดับท้าทาย",
        hint: "มีเส้นขนานและเส้นตัดเป็นคู่ขนานสองฝั่ง (V1 || V2 และ L1 || L2)\n- ที่จุดตัดบนขวา มีมุม 70° (มุมแหลม)\n- มุมแหลมทั้งหมดในจุดตัดของคู่ขนานนี้มีขนาด 70° และมุมป้านทั้งหมดมีขนาด 180° - 70° = 110°",
        angles: [
            { id: "q6_a1", label: "1̂", correctAnswer: 110 },
            { id: "q6_a2", label: "2̂", correctAnswer: 70 },
            { id: "q6_a3", label: "3̂", correctAnswer: 110 },
            { id: "q6_a4", label: "4̂", correctAnswer: 70 },
            { id: "q6_a5", label: "5̂", correctAnswer: 110 }
        ],
        steps: [
            {
                num: 1,
                desc: "ทำความเข้าใจระบบมุมคู่ขนาน: เนื่องจากรูปนี้มีเส้นขนานและเส้นตัดเป็นสองคู่ขนาน ( L1 || L2 และ V1 || V2) มุมแหลมทั้งหมดจะมีขนาดเท่ากันคือ 70° และมุมป้านทั้งหมดรวมกับมุมแหลมได้ 180° เสมอ",
                calc: "มุมแหลม = 70° | มุมป้าน = 180° - 70° = 110°"
            },
            {
                num: 2,
                desc: "หาค่ามุมหมวก 1 และ 2: ที่จุดตัดซ้ายบน มุม 1̂ เป็นมุมป้านจึงมีขนาด 110° และมุม 2̂ เป็นมุมแหลมจึงมีขนาด 70°",
                calc: "1̂ = 110° และ 2̂ = 70°"
            },
            {
                num: 3,
                desc: "หาค่ามุมหมวก 3, 4, และ 5:\n- มุม 3̂ เป็นมุมตรงข้ามเยื้องมุมแหลม (เป็นมุมป้าน) ดังนั้น 3̂ = 110°\n- ที่จุดตัดขวาด้านล่าง มุม 4̂ เป็นมุมสมนัยเยื้องตรงข้าม (มุมแหลม) 4̂ = 70° และมุม 5̂ เป็นมุมภายในร่วมข้างเดียวกัน (มุมป้าน) 5̂ = 110°",
                calc: "3̂ = 110° | 4̂ = 70° | 5̂ = 110°"
            }
        ]
    },
    7: {
        number: 7,
        image: "images/q7.png",
        statusText: "โจทย์ระดับประยุกต์สามเหลี่ยม",
        hint: "มีเส้นขนานแนวนอนหนึ่งคู่ตัดด้วยเส้นตรงสองเส้นที่พบกันที่ยอด 65°\n- พิจารณาเส้นซ้าย: มีมุมแหลมด้านล่างคือ 70°. หามุม 4 (มุมแย้ง), มุม 3 (มุมประชิด), และมุม 6 (มุมตรงข้าม)\n- พิจารณาเส้นขวา: มีมุมแหลมด้านล่างคือ 45°. หามุม 2 (มุมแย้ง), มุม 1 (มุมประชิด), และมุม 5 (มุมตรงข้าม)",
        angles: [
            { id: "q7_a1", label: "1̂", correctAnswer: 135 },
            { id: "q7_a2", label: "2̂", correctAnswer: 45 },
            { id: "q7_a3", label: "3̂", correctAnswer: 110 },
            { id: "q7_a4", label: "4̂", correctAnswer: 70 },
            { id: "q7_a5", label: "5̂", correctAnswer: 135 },
            { id: "q7_a6", label: "6̂", correctAnswer: 110 }
        ],
        steps: [
            {
                num: 1,
                desc: "หามุมสำหรับเส้นตัดซีกซ้าย (อิงจากมุม 70°):\n- มุม 4̂ และมุม 70° เป็นมุมแย้งภายใน (Alternate Interior Angles) ดังนั้น 4̂ = 70°\n- มุม 3̂ เป็นมุมประชิดข้างเดียวกันกับมุม 4̂ บนเส้นตรงขนาน 3̂ = 180° - 70° = 110°\n- มุม 6̂ เป็นมุมบนเส้นตรงเดียวกันกับมุม 70° ด้านล่าง 6̂ = 180° - 70° = 110°",
                calc: "4̂ = 70° | 3̂ = 110° | 6̂ = 110°"
            },
            {
                num: 2,
                desc: "หามุมสำหรับเส้นตัดซีกขวา (อิงจากมุม 45°):\n- มุม 2̂ และมุม 45° เป็นมุมแย้งภายใน ดังนั้น 2̂ = 45°\n- มุม 1̂ เป็นมุมภายในร่วมข้างเดียวกันของเส้นตัด 1̂ = 180° - 45° = 135°\n- มุม 5̂ อยู่บนเส้นตรงเดียวกันกับมุม 45° ด้านล่าง 5̂ = 180° - 45° = 135°",
                calc: "2̂ = 45° | 1̂ = 135° | 5̂ = 135°"
            }
        ]
    },
    8: {
        number: 8,
        image: "images/q8.png",
        statusText: "โจทย์สี่เหลี่ยมด้านขนานในสามเหลี่ยม",
        hint: "รูปนี้มีสี่เหลี่ยมด้านขนานอยู่ตรงกลาง เนื่องจากมีเส้นขนานสองคู่ตัดกัน:\n- คู่นอน: เส้นขนานนอนกลางและนอนล่าง\n- คู่เฉียง: เส้นขนานขอบซ้ายเฉียงขึ้น และเส้นขนานภายในเฉียงขึ้น\n- ใช้คุณสมบัติสี่เหลี่ยมด้านขนาน: มุมตรงข้ามมีขนาดเท่ากัน และมุมประชิดข้างเดียวกันรวมกันได้ 180 องศา",
        angles: [
            { id: "q8_a1", label: "1̂", correctAnswer: 110 },
            { id: "q8_a2", label: "2̂", correctAnswer: 70 },
            { id: "q8_a3", label: "3̂", correctAnswer: 70 },
            { id: "q8_a4", label: "4̂", correctAnswer: 70 },
            { id: "q8_a5", label: "5̂", correctAnswer: 110 }
        ],
        steps: [
            {
                num: 1,
                desc: "พิจารณาคู่ขนานแนวนอนกลางและแนวนอนล่าง:\n- มุมเฉียงซ้ายด้านล่างมีขนาด 70° (แหลม)\n- มุม 4̂ เป็นมุมสมนัย (Corresponding Angle) กับมุม 70° ดังนั้น 4̂ = 70°\n- มุม 1̂ ประชิดติดกับมุม 4̂ บนเส้นตัดเฉียงซ้าย 1̂ = 180° - 70° = 110°",
                calc: "4̂ = 70° และ 1̂ = 180° - 70° = 110°"
            },
            {
                num: 2,
                desc: "พิจารณาสี่เหลี่ยมด้านขนานในกลางรูป (เฉียงขนานกัน):\n- ด้านเฉียงซ้ายขนานกับเส้นเฉียงด้านใน โดยมีมุมแหลมล่างคือ 70°\n- มุม 3̂ เป็นมุมสมนัยกับมุมเฉียงซ้าย 70° ดังนั้น 3̂ = 70°\n- มุม 5̂ และ 3̂ อยู่บนเส้นตรงเดียวกัน ดังนั้น 5̂ = 180° - 70° = 110°\n- ในสี่เหลี่ยมด้านขนาน มุมตรงข้ามย่อมเท่ากัน ดังนั้นมุมป้าน 5̂ ตรงข้ามกับมุมป้าน 1̂ (110°) และมุมแหลม 2̂ ตรงข้ามกับมุมแหลม 70° ด้านล่างซ้าย",
                calc: "3̂ = 70° | 5̂ = 110° | 2̂ = 70°"
            }
        ]
    },
    9: {
        number: 9,
        image: "images/q9.png",
        statusText: "โจทย์ระดับประยุกต์เส้นขนานสามเส้น",
        hint: "มีเส้นตรงแนวนอนขนานกันสามเส้น ตัดด้วยเส้นตรงเส้นหนึ่ง\n- มุมแหลมที่ก้นรูปกว้าง 55°\n- เนื่องจากเส้นทั้งสามขนานกันทั้งหมด มุมแหลมทุกจุดในระบบนี้จึงกาง 55° และมุมป้านทุกจุดกาง 180° - 55° = 125°",
        angles: [
            { id: "q9_a1", label: "1̂", correctAnswer: 55 },
            { id: "q9_a2", label: "2̂", correctAnswer: 125 },
            { id: "q9_a3", label: "3̂", correctAnswer: 55 },
            { id: "q9_a4", label: "4̂", correctAnswer: 125 },
            { id: "q9_a5", label: "5̂", correctAnswer: 55 },
            { id: "q9_a6", label: "6̂", correctAnswer: 125 }
        ],
        steps: [
            {
                num: 1,
                desc: "วิเคราะห์ความสัมพันธ์สามเส้นขนาน: เมื่อเส้นตรงขนานกันสามเส้นถูกตัดด้วยเส้นตรงเส้นเดียว มุมแหลมและมุมป้านทุกจุดจะเท่ากันสอดคล้องกันทุกระดับชั้น",
                calc: "มุมแหลม = 55° | มุมป้าน = 180° - 55° = 125°"
            },
            {
                num: 2,
                desc: "หาค่ามุมแหลม (1̂, 3̂, 5̂):\n- มุม 5̂ เป็นมุมสมนัยเยื้องระดับเดียวกับ 55° ดังนั้น 5̂ = 55°\n- มุม 1̂ และ 3̂ เป็นมุมแหลมแย้งและสมนัยซึ่งกันและกัน ย่อมมีขนาด 55°",
                calc: "1̂ = 55° | 3̂ = 55° | 5̂ = 55°"
            },
            {
                num: 3,
                desc: "หาค่ามุมป้าน (2̂, 4̂, 6̂):\n- ทุกจุดต้องรวมกับมุมแหลมบนเส้นตรงเดียวกันได้ 180° เสมอ",
                calc: "2̂ = 125° | 4̂ = 125° | 6̂ = 125°"
            }
        ]
    }
};

// Global App State
let activeQuestion = 1;
const totalQuestions = Object.keys(QUESTIONS).length;
const solvedQuestions = {}; // format: { 1: true/false, ... }
const userAnswers = {}; // format: { "q1_a1": "75", ... }
let currentTotalScore = 0;
let totalPossibleScore = 0; // Calculated dynamically in DOMContentLoaded
let studentNickname = "";

// DOM Elements
const qImage = document.getElementById("question-image");
const activeQTitle = document.getElementById("active-q-title");
const qStatusText = document.getElementById("q-status-text");
const answersForm = document.getElementById("answers-form");
const hintBox = document.getElementById("hint-box");
const hintContent = document.getElementById("hint-content");
const solutionCard = document.getElementById("solution-card");
const solutionOverlay = document.getElementById("solution-overlay");
const solutionText = document.getElementById("solution-text");
const btnShowHint = document.getElementById("btn-show-hint");
const btnResetInputs = document.getElementById("btn-reset-inputs");
const btnHeaderReset = document.getElementById("btn-header-reset");
const currentScoreEl = document.getElementById("current-score");
const progressPercentEl = document.getElementById("progress-percent");
const questionTabsEl = document.getElementById("question-tabs");
const btnTeacherReveal = document.getElementById("btn-teacher-reveal");
const btnPrevQ = document.getElementById("btn-prev-q");
const btnNextQ = document.getElementById("btn-next-q");

// Welcome & Summary Screen Elements
const welcomeScreen = document.getElementById("welcome-screen");
const summaryScreen = document.getElementById("summary-screen");
const studentNicknameInput = document.getElementById("student-nickname");
const btnStartQuiz = document.getElementById("btn-start-quiz");
const displayNicknameEl = document.getElementById("display-nickname");
const summaryNicknameEl = document.getElementById("summary-nickname");
const summaryScoreEl = document.getElementById("summary-score");
const btnCloseSummary = document.getElementById("btn-close-summary");
const userBadge = document.getElementById("user-badge");

// Initial Setup
document.addEventListener("DOMContentLoaded", () => {
    // Calculate total possible score dynamically
    totalPossibleScore = 0;
    for (let qKey in QUESTIONS) {
        totalPossibleScore += QUESTIONS[qKey].angles.length;
    }
    
    // Set total score in HTML elements
    const totalScoreEl = document.getElementById("total-score");
    if (totalScoreEl) totalScoreEl.textContent = totalPossibleScore;
    const finaleScoreVal = document.getElementById("finale-score-val");
    if (finaleScoreVal) finaleScoreVal.textContent = totalPossibleScore;
    const finaleScoreBadge = document.getElementById("finale-score-badge");
    if (finaleScoreBadge) finaleScoreBadge.textContent = totalPossibleScore;

    // Initialize states
    for (let i = 1; i <= totalQuestions; i++) {
        solvedQuestions[i] = false;
    }
    
    // Bind global click handlers
    btnShowHint.addEventListener("click", toggleHint);
    btnResetInputs.addEventListener("click", resetCurrentInputs);
    if (btnHeaderReset) btnHeaderReset.addEventListener("click", restartQuiz);
    if (btnTeacherReveal) btnTeacherReveal.addEventListener("click", toggleTeacherReveal);
    if (btnPrevQ) btnPrevQ.addEventListener("click", () => switchQuestion(((activeQuestion - 2 + totalQuestions) % totalQuestions) + 1));
    if (btnNextQ) btnNextQ.addEventListener("click", () => switchQuestion((activeQuestion % totalQuestions) + 1));
    
    // Welcome Screen Nickname Submission
    const startQuizHandler = () => {
        const nickname = studentNicknameInput.value.trim();
        if (!nickname) {
            alert("กรุณาระบุชื่อเล่นก่อนเริ่มทำแบบฝึกหัดนะครับ/ค่ะ!");
            if (studentNicknameInput) studentNicknameInput.focus();
            return;
        }
        studentNickname = nickname;
        if (displayNicknameEl) displayNicknameEl.textContent = studentNickname;
        if (welcomeScreen) welcomeScreen.classList.add("hidden");
        if (userBadge) userBadge.style.display = "flex";
    };
    if (btnStartQuiz) btnStartQuiz.addEventListener("click", startQuizHandler);
    if (studentNicknameInput) {
        studentNicknameInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                startQuizHandler();
            }
        });
    }

    // Bind Next Step/Solve Button click handler
    const btnNextSolve = document.getElementById("btn-next-solve");
    if (btnNextSolve) {
        btnNextSolve.addEventListener("click", () => {
            if (activeQuestion < totalQuestions) {
                switchQuestion(activeQuestion + 1);
            } else {
                startConfetti();
                setTimeout(stopConfetti, 5000);
            }
        });
    }
    
    // Bind Summary Screen Close/Review Button
    if (btnCloseSummary) {
        btnCloseSummary.addEventListener("click", () => {
            if (summaryScreen) summaryScreen.classList.add("hidden");
        });
    }
    
    // Bind Tab Click Handlers
    document.querySelectorAll(".nav-tab").forEach(tab => {
        tab.addEventListener("click", (e) => {
            const qNum = parseInt(tab.getAttribute("data-q"));
            switchQuestion(qNum);
        });
    });

    // Render first question
    renderQuestion(activeQuestion);
});

// Render the active question in the console
function renderQuestion(qNum) {
    const qData = QUESTIONS[qNum];
    
    // Enable/disable navigation buttons based on question index
    if (btnPrevQ) btnPrevQ.disabled = qNum === 1;
    if (btnNextQ) btnNextQ.disabled = qNum === totalQuestions;
    
    // Update image and headers
    qImage.src = qData.image;
    activeQTitle.textContent = `โจทย์ข้อที่ ${qNum}`;
    qStatusText.textContent = qData.statusText;
    
    // Reset hint box
    hintBox.classList.add("hidden");
    hintContent.textContent = "";
    
    // Generate inputs dynamically
    answersForm.innerHTML = "";
    
    qData.angles.forEach(angle => {
        const value = userAnswers[angle.id] || "";
        const isAnswerCorrect = value === angle.correctAnswer.toString();
        const isAnswerWrong = value.length >= angle.correctAnswer.toString().length && !isAnswerCorrect;
        
        const row = document.createElement("div");
        row.className = `input-row ${isAnswerCorrect ? 'correct' : ''} ${isAnswerWrong ? 'error' : ''}`;
        
        row.innerHTML = `
            <span class="input-label">${angle.label} =</span>
            <div class="input-wrapper">
                <input 
                    type="text" 
                    pattern="[0-9]*" 
                    inputmode="numeric"
                    class="degree-input ${isAnswerWrong ? 'error' : ''}" 
                    id="${angle.id}" 
                    value="${value}" 
                    placeholder="?"
                    ${isAnswerCorrect ? 'disabled' : ''}
                >
                <span class="degree-unit">องศา</span>
                <span class="feedback-status ${isAnswerCorrect ? 'correct' : ''} ${isAnswerWrong ? 'error' : ''}">
                    ${isAnswerCorrect ? '<i class="fa-solid fa-circle-check"></i>' : (isAnswerWrong ? '<i class="fa-solid fa-circle-xmark text-red"></i>' : '')}
                </span>
            </div>
        `;
        
        answersForm.appendChild(row);
        
        // Listen for input real-time checking
        const inputElement = row.querySelector(".degree-input");
        inputElement.addEventListener("input", (e) => {
            handleInputValidation(e.target, angle.correctAnswer, row);
        });
    });

    // Check if the current question was already solved
    updateSolutionCardStatus(qNum);
}

// Handle real-time user input validation
function handleInputValidation(inputEl, correctVal, rowEl) {
    const rawVal = inputEl.value.trim();
    userAnswers[inputEl.id] = rawVal;
    
    const feedbackStatusEl = rowEl.querySelector(".feedback-status");
    
    // Check if value is mathematically correct
    if (rawVal === correctVal.toString()) {
        inputEl.disabled = true;
        rowEl.classList.add("correct");
        rowEl.classList.remove("error");
        inputEl.classList.remove("error");
        feedbackStatusEl.className = "feedback-status correct";
        feedbackStatusEl.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
        
        // Recalculate score and check if question is fully solved
        recalculateScore();
        checkQuestionCompletion();
    } else {
        inputEl.classList.remove("error");
        rowEl.classList.remove("correct");
        rowEl.classList.remove("error");
        feedbackStatusEl.className = "feedback-status";
        feedbackStatusEl.innerHTML = '';
        
        // Basic non-blocking warning check (if value is complete but wrong)
        if (rawVal.length >= correctVal.toString().length) {
            rowEl.classList.add("error");
            inputEl.classList.add("error");
            feedbackStatusEl.className = "feedback-status error";
            feedbackStatusEl.innerHTML = '<i class="fa-solid fa-circle-xmark text-red"></i>';
        }
    }
}

// Check if all input fields in the active question are correct
function checkQuestionCompletion() {
    const qData = QUESTIONS[activeQuestion];
    let allCorrect = true;
    
    qData.angles.forEach(angle => {
        const value = userAnswers[angle.id] || "";
        if (value !== angle.correctAnswer.toString()) {
            allCorrect = false;
        }
    });
    
    if (allCorrect && !solvedQuestions[activeQuestion]) {
        solvedQuestions[activeQuestion] = true;
        
        // Update nav tab
        const activeTab = document.querySelector(`.nav-tab[data-q="${activeQuestion}"]`);
        if (activeTab) {
            activeTab.classList.add("solved");
            activeTab.querySelector(".tab-status").innerHTML = '<i class="fa-solid fa-circle-check text-green"></i>';
        }
        
        // Update Solution UI
        updateSolutionCardStatus(activeQuestion);
        
        // Recalculate score
        recalculateScore();
        
        // Check if all questions are completed
        const allSolved = Object.values(solvedQuestions).every(Boolean);
        if (allSolved) {
            setTimeout(() => {
                if (summaryNicknameEl) summaryNicknameEl.textContent = studentNickname || "น้องๆ";
                if (summaryScoreEl) summaryScoreEl.textContent = `${currentTotalScore} / ${totalPossibleScore}`;
                if (summaryScreen) summaryScreen.classList.remove("hidden");
                startConfetti();
                // Stop confetti automatically after 10 seconds
                setTimeout(stopConfetti, 10000);
            }, 600);
        }
    }
}

// Recalculate global score
function recalculateScore() {
    let score = 0;
    
    // Sum all correct angles
    for (let qKey in QUESTIONS) {
        const qData = QUESTIONS[qKey];
        qData.angles.forEach(angle => {
            const val = userAnswers[angle.id] || "";
            if (val === angle.correctAnswer.toString()) {
                score++;
            }
        });
    }
    
    currentTotalScore = score;
    currentScoreEl.textContent = currentTotalScore;
    
    // Calculate progress percentage
    const solvedCount = Object.values(solvedQuestions).filter(Boolean).length;
    const progressPercent = Math.round((solvedCount / totalQuestions) * 100);
    progressPercentEl.textContent = `${progressPercent}%`;
}

// Update the Locked / Unlocked state of the solution card
function updateSolutionCardStatus(qNum) {
    const qData = QUESTIONS[qNum];
    const solvedActionArea = document.getElementById("solved-action-area");
    const btnNextSolve = document.getElementById("btn-next-solve");
    
    if (solvedQuestions[qNum]) {
        // Unlock solution
        solutionCard.classList.remove("locked");
        solutionOverlay.classList.add("hidden");
        
        // Inject solution content
        solutionText.innerHTML = "";
        qData.steps.forEach(step => {
            const stepEl = document.createElement("div");
            stepEl.className = "solution-step";
            stepEl.innerHTML = `
                <span class="step-num">ขั้นตอนที่ ${step.num}</span>
                <p>${step.desc}</p>
                <span class="math-calc">${step.calc}</span>
            `;
            solutionText.appendChild(stepEl);
        });
        
        qStatusText.textContent = "เสร็จสิ้นแล้ว";
        qStatusText.className = "q-status-badge success-badge";

        // Show Next Question button
        if (solvedActionArea && btnNextSolve) {
            solvedActionArea.classList.remove("hidden");
            if (qNum < totalQuestions) {
                btnNextSolve.innerHTML = `ทำข้อถัดไป (ข้อที่ ${qNum + 1}) <i class="fa-solid fa-arrow-right"></i>`;
            } else {
                btnNextSolve.innerHTML = `เก่งมาก! ทำครบทุกข้อแล้ว <i class="fa-solid fa-trophy text-gold"></i>`;
            }
        }
    } else {
        // Lock solution
        solutionCard.classList.add("locked");
        solutionOverlay.classList.remove("hidden");
        solutionText.innerHTML = "";
        
        qStatusText.textContent = qData.statusText;
        qStatusText.className = "q-status-badge info-badge";

        // Hide Next Question button
        if (solvedActionArea) {
            solvedActionArea.classList.add("hidden");
        }
    }
}

// Toggle hint display
function toggleHint() {
    const qData = QUESTIONS[activeQuestion];
    
    if (hintBox.classList.contains("hidden")) {
        hintContent.textContent = qData.hint;
        hintBox.classList.remove("hidden");
    } else {
        hintBox.classList.add("hidden");
    }
}

// Reset current question's input fields (only clear those that are not correct yet)
function resetCurrentInputs() {
    const qData = QUESTIONS[activeQuestion];
    qData.angles.forEach(angle => {
        const inputVal = userAnswers[angle.id] || "";
        if (inputVal !== angle.correctAnswer.toString()) {
            userAnswers[angle.id] = "";
        }
    });
    renderQuestion(activeQuestion);
}

// (Celebration overlay removed as per teacher request)

// Switch between questions (tabs)
function switchQuestion(qNum) {
    if (qNum === activeQuestion) return;
    
    // Remove active styling from previous tab
    const prevTab = document.querySelector(`.nav-tab[data-q="${activeQuestion}"]`);
    if (prevTab) prevTab.classList.remove("active");
    
    activeQuestion = qNum;
    
    // Add active styling to new tab and scroll it into view on mobile
    const activeTab = document.querySelector(`.nav-tab[data-q="${activeQuestion}"]`);
    if (activeTab) {
        activeTab.classList.add("active");
        activeTab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
    
    renderQuestion(activeQuestion);
}

// Restart entire quiz
function restartQuiz() {
    stopConfetti();
    
    // Hide summary overlay if visible
    if (summaryScreen) summaryScreen.classList.add("hidden");
    
    // Show welcome screen overlay and reset nickname inputs
    studentNickname = "";
    if (studentNicknameInput) studentNicknameInput.value = "";
    if (welcomeScreen) welcomeScreen.classList.remove("hidden");
    if (userBadge) userBadge.style.display = "none";
    
    // Reset states
    for (let i = 1; i <= totalQuestions; i++) {
        solvedQuestions[i] = false;
        const qData = QUESTIONS[i];
        qData.angles.forEach(angle => {
            userAnswers[angle.id] = "";
        });
    }
    
    // Reset nav bar badges
    document.querySelectorAll(".nav-tab").forEach(tab => {
        tab.classList.remove("solved");
        tab.querySelector(".tab-status").innerHTML = '<i class="fa-regular fa-circle"></i>';
    });
    
    currentTotalScore = 0;
    activeQuestion = 1;
    
    // Reset nav selection active style
    document.querySelectorAll(".nav-tab").forEach(tab => tab.classList.remove("active"));
    const firstTab = document.querySelector(`.nav-tab[data-q="1"]`);
    if (firstTab) {
        firstTab.classList.add("active");
        firstTab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
    
    // Reset teacher button state
    teacherRevealActive = false;
    if (btnTeacherReveal) {
        btnTeacherReveal.innerHTML = '<i class="fa-solid fa-graduation-cap"></i> เฉลยทั้งหมด (สำหรับผู้สอน)';
        btnTeacherReveal.classList.remove("active");
    }
    
    recalculateScore();
    renderQuestion(activeQuestion);
}

// CONFETTI SYSTEM
let confettiInterval;
const confettiColors = ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#ef4444'];

function startConfetti() {
    const container = document.getElementById("confetti-container");
    container.innerHTML = "";
    
    confettiInterval = setInterval(() => {
        const confetti = document.createElement("div");
        confetti.className = "confetti";
        
        // Random style setup
        const left = Math.random() * 100 + "%";
        const size = (Math.random() * 6 + 6) + "px";
        const color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        const animDuration = (Math.random() * 2 + 2) + "s";
        
        confetti.style.left = left;
        confetti.style.width = size;
        confetti.style.height = (parseFloat(size) * 1.5) + "px";
        confetti.style.backgroundColor = color;
        confetti.style.animationDuration = animDuration;
        
        container.appendChild(confetti);
        
        // Cleanup particle
        setTimeout(() => {
            confetti.remove();
        }, parseFloat(animDuration) * 1000);
        
    }, 40);
}

function stopConfetti() {
    clearInterval(confettiInterval);
    const container = document.getElementById("confetti-container");
    if (container) container.innerHTML = "";
}

// Teacher Reveal Functionality
let teacherRevealActive = false;

function toggleTeacherReveal() {
    if (!teacherRevealActive) {
        // Prompt for password
        const password = prompt("กรุณาใส่รหัสผ่านสำหรับผู้สอนเพื่อดูเฉลย:");
        if (password !== "9999") {
            alert("รหัสผ่านไม่ถูกต้อง!");
            return;
        }
        
        teacherRevealActive = true;
        // Fill all correct answers
        for (let qKey in QUESTIONS) {
            solvedQuestions[qKey] = true;
            const qData = QUESTIONS[qKey];
            qData.angles.forEach(angle => {
                userAnswers[angle.id] = angle.correctAnswer.toString();
            });
            
            // Update nav tab
            const tab = document.querySelector(`.nav-tab[data-q="${qKey}"]`);
            if (tab) {
                tab.classList.add("solved");
                tab.querySelector(".tab-status").innerHTML = '<i class="fa-solid fa-circle-check text-green"></i>';
            }
        }
        
        btnTeacherReveal.innerHTML = '<i class="fa-solid fa-rotate-right"></i> รีเซ็ตแบบฝึกหัด';
        btnTeacherReveal.classList.add("active");
        
        recalculateScore();
        renderQuestion(activeQuestion);
        
        // Trigger confetti celebration and show summary screen
        setTimeout(() => {
            if (summaryNicknameEl) summaryNicknameEl.textContent = studentNickname || "ผู้เรียน (โหมดผู้สอน)";
            if (summaryScoreEl) summaryScoreEl.textContent = `${currentTotalScore} / ${totalPossibleScore}`;
            if (summaryScreen) summaryScreen.classList.remove("hidden");
            startConfetti();
            setTimeout(stopConfetti, 10000);
        }, 600);
    } else {
        // Reset everything
        restartQuiz();
        btnTeacherReveal.innerHTML = '<i class="fa-solid fa-graduation-cap"></i> เฉลยทั้งหมด (สำหรับผู้สอน)';
        btnTeacherReveal.classList.remove("active");
        teacherRevealActive = false;
    }
}
