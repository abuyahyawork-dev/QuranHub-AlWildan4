// Quran Surahs List
const QURAN_SURAHS = [
    "Al-Fatihah", "Al-Baqarah", "Ali 'Imran", "An-Nisa'", "Al-Ma'idah", "Al-An'am", "Al-A'raf", "Al-Anfal", "At-Taubah", "Yunus", "Hud", "Yusuf", "Ar-Ra'd", "Ibrahim", "Al-Hijr", "An-Nahl", "Al-Isra'", "Al-Kahf", "Maryam", "Ta-Ha", "Al-Anbiya'", "Al-Hajj", "Al-Mu'minun", "An-Nur", "Al-Furqan", "Asy-Syu'ara'", "An-Naml", "Al-Qashash", "Al-'Ankabut", "Ar-Rum", "Luqman", "As-Sajdah", "Al-Ahzab", "Saba'", "Fathir", "Yasin", "As-Saffat", "Sad", "Az-Zumar", "Ghafir", "Fussilat", "Asy-Syura", "Az-Zukhruf", "Ad-Dukhan", "Al-Jathiyah", "Al-Ahqaf", "Muhammad", "Al-Fath", "Al-Hujurat", "Qaf", "Adh-Dhariyat", "At-Tur", "An-Najm", "Al-Qamar", "Ar-Rahman", "Al-Waqi'ah", "Al-Hadid", "Al-Mujadilah", "Al-Hasyr", "Al-Mumtahanah", "As-Saff", "Al-Jumu'ah", "Al-Munafiqun", "At-Taghabun", "At-Talaq", "At-Tahrim", "Al-Mulk", "Al-Qalam", "Al-Haqqah", "Al-Ma'arij", "Nuh", "Al-Jinn", "Al-Muzzammil", "Al-Muddaththir", "Al-Qiyamah", "Al-Insan", "Al-Mursalat", "An-Naba'", "An-Nazi'at", "Abasa", "At-Takwir", "Al-Infitar", "Al-Mutaffifin", "Al-Insiqaq", "Al-Buruj", "At-Thariq", "Al-A'la", "Al-Ghasyiyah", "Al-Fajr", "Al-Balad", "Asy-Syams", "Al-Lail", "Ad-Duha", "Al-Insyirah", "At-Tin", "Al-'Alaq", "Al-Qadr", "Al-Bayyinah", "Al-Zalzalah", "Al-'Adiyat", "Al-Qari'ah", "At-Takathur", "Al-'Asr", "Al-Humazah", "Al-Fil", "Quraisy", "Al-Ma'un", "Al-Kautsar", "Al-Kafirun", "An-Nasr", "Al-Lahab", "Al-Ikhlas", "Al-Falaq", "An-Nas"
];

// BBLS Description Map
const BBLS_LABELS = {
    'B': 'Baik',
    'BB': 'Baik Benar',
    'BBL': 'Baik Benar Lancar',
    'BBLS': 'Baik Benar Lancar Standar Sanad'
};

// Database Seed Data
const TEACHERS_SEED = [
    { name: "MUHAMMAD RYAAS FATHANAH, S.Pd.", alias: "Ryaas", gender: "IKHWAN", email: "ryaas.fathanah@gmail.com", wa: "6282117883813" },
    { name: "AZMIL UMUR, S.Pd.", alias: "Azmil", gender: "IKHWAN", email: "azmil.umur@gmail.com", wa: "6282211112222" },
    { name: "DWIVANANDA MEIDIO SWALIDRA, B.BA.", alias: "Dwivananda", gender: "IKHWAN", email: "dwivananda.m@gmail.com", wa: "6282233334444" },
    { name: "MUHAMMAD AFRIZAL, S.H.", alias: "Afrizal", gender: "IKHWAN", email: "afrizal.sh@gmail.com", wa: "6282255556666" },
    { name: "MUHAMMAD GEMILANG MUTAQIEN, S.Pd.", alias: "Gemilang", gender: "IKHWAN", email: "gemilang.abuyahya.work@gmail.com", wa: "6282277778888" },
    { name: "YONI PUTRA, Lc.", alias: "Yoni", gender: "IKHWAN", email: "yoni.putra@gmail.com", wa: "6282299990000" },
    { name: "DANI AJRIAN, LC.", alias: "Dani", gender: "IKHWAN", email: "dani.ajrian@gmail.com", wa: "6282311113333" },
    { name: "ATIKAH", alias: "Atikah", gender: "AKHWAT", email: "atikah@gmail.com", wa: "6282344445555" },
    { name: "INDANA ZULFA, BA.", alias: "Indana", gender: "AKHWAT", email: "indana.zulfa@gmail.com", wa: "6282366667777" },
    { name: "JAHRIA ABDULLAH, S.Pd.", alias: "Jahria", gender: "AKHWAT", email: "jahria.a@gmail.com", wa: "6282388889999" },
    { name: "NABILLAH", alias: "Nabillah", gender: "AKHWAT", email: "nabillah@gmail.com", wa: "6282411112222" },
    { name: "NIDA KHOFIYYA PERMATA PUTRI, S.Pd.", alias: "Nida", gender: "AKHWAT", email: "nida.khofiyya@gmail.com", wa: "6282433334444" },
    { name: "NURRAHMANIA, S.Ag.", alias: "Nurrahmania", gender: "AKHWAT", email: "nurrahmania@gmail.com", wa: "6282455556666" },
    { name: "SINDI WAENI, S.Ag.", alias: "Sindi", gender: "AKHWAT", email: "sindi.waeni@gmail.com", wa: "6282477778888" },
    { name: "YUNITA PAMUNGKAS MEMALATASIH, S.Pd.", alias: "Yunita", gender: "AKHWAT", email: "yunita.pamungkas@gmail.com", wa: "6282499990000" }
];

const STUDENTS_SEED = [
    { id: 1, name: "ADIO HAMIZAN KIRAM", grade: "Grade 7", teacherAlias: "Ryaas", bbls: "BBL", lastBblsUpdate: "2026-06-01", targetJuz: 30, mutabaah: {} },
    { id: 2, name: "AFDILNI RAMADAN HASAN", grade: "Grade 7", teacherAlias: "Ryaas", bbls: "BB", lastBblsUpdate: "2026-05-15", targetJuz: 30, mutabaah: {} },
    { id: 3, name: "AHMAD AL GHIFARY", grade: "Grade 7", teacherAlias: "Azmil", bbls: "B", lastBblsUpdate: "2026-06-10", targetJuz: 29, mutabaah: {} },
    { id: 4, name: "AHSAN RAHMAN BIMA", grade: "Grade 7", teacherAlias: "Azmil", bbls: "BBLS", lastBblsUpdate: "2026-04-20", targetJuz: 30, mutabaah: {} },
    { id: 5, name: "ALBAIHAQI FAUZAN RACHMAN", grade: "Grade 7", teacherAlias: "Afrizal", bbls: "BBL", lastBblsUpdate: "2026-05-20", targetJuz: 29, mutabaah: {} },
    { id: 6, name: "ALBY DZAKAHANIF", grade: "Grade 7", teacherAlias: "Afrizal", bbls: "B", lastBblsUpdate: "2026-06-15", targetJuz: 30, mutabaah: {} },
    { id: 7, name: "ALFARIZQI AHMAD TRIMAYDIKA", grade: "Grade 7", teacherAlias: "Ryaas", bbls: "BB", lastBblsUpdate: "2026-06-05", targetJuz: 28, mutabaah: {} },
    { id: 8, name: "ALTAIR MUHAMMAD KEANU", grade: "Grade 7", teacherAlias: "Ryaas", bbls: "BBL", lastBblsUpdate: "2026-06-05", targetJuz: 30, mutabaah: {} },
    { id: 9, name: "ALVARO HAMIZAN KIRAM", grade: "Grade 7", teacherAlias: "Ryaas", bbls: "BBLS", lastBblsUpdate: "2026-05-01", targetJuz: 30, mutabaah: {} },
    { id: 10, name: "DAFFA MAHARDHIKA", grade: "Grade 7", teacherAlias: "Ryaas", bbls: "B", lastBblsUpdate: "2026-06-10", targetJuz: 30, mutabaah: {} },
    { id: 11, name: "HAZEL ADHIRAJASA ZAHID PERMANDHA", grade: "Grade 7", teacherAlias: "Gemilang", bbls: "BBL", lastBblsUpdate: "2026-05-18", targetJuz: 29, mutabaah: {} },
    { id: 12, name: "QASIM THALAL IBRAHIM HUSIN", grade: "Grade 7", teacherAlias: "Ryaas", bbls: "BB", lastBblsUpdate: "2026-06-05", targetJuz: 30, mutabaah: {} },
    { id: 13, name: "RAFFAYE OMAR MILAGRO", grade: "Grade 7", teacherAlias: "Ryaas", bbls: "BBL", lastBblsUpdate: "2026-06-05", targetJuz: 30, mutabaah: {} },
    { id: 14, name: "SHAQUILLE MALIKI JABR", grade: "Grade 7", teacherAlias: "Gemilang", bbls: "B", lastBblsUpdate: "2026-06-12", targetJuz: 30, mutabaah: {} },
    { id: 15, name: "TAQIY AHMAD RAMADHAN", grade: "Grade 7", teacherAlias: "Azmil", bbls: "BBLS", lastBblsUpdate: "2026-05-10", targetJuz: 28, mutabaah: {} },
    { id: 16, name: "ZAEEM VALDEMAR DANESWARA ZULDEKRA", grade: "Grade 7", teacherAlias: "Ryaas", bbls: "BBL", lastBblsUpdate: "2026-06-05", targetJuz: 30, mutabaah: {} }
];

const NASEHAT_SEED = [
    {
        arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
        translation: '"Sebaik-baik kalian adalah orang yang belajar Al-Qur\'an dan mengajarkannya."',
        source: "(HR. Bukhari)"
    },
    {
        arabic: "اقْرَءُوا الْقُرْآنَ فَإِنَّهُ يَأْتِي يَوْمَ الْقِيَامَةِ شَفِيعًا لأَصْحَابِهِ",
        translation: '"Bacalah Al-Qur\'an, karena ia akan datang pada hari kiamat sebagai syafaat bagi pembacanya."',
        source: "(HR. Muslim)"
    },
    {
        arabic: "إِنَّ الَّذِي لَيْسَ فِي جَوْفِهِ شَيْءٌ مِنَ الْقُرْآنِ كَالْبَيْتِ الْخَرِبِ",
        translation: '"Sesungguhnya orang yang di dalam dadanya tidak ada kepingan Al-Qur\'an bagaikan rumah yang runtuh."',
        source: "(HR. Tirmidzi)"
    },
    {
        arabic: "مَنْ قَرَأَ حَرْفًا مِنْ كِتَابِ اللَّهِ فَلَهُ بِهِ حَسَنَةٌ وَالْحَسَنَةُ بِعَشْرِ أَمْثَالِهَا",
        translation: '"Siapa yang membaca satu huruf dari Kitab Allah (Al-Qur\'an) maka baginya satu kebaikan, dan satu kebaikan dilipatgandakan sepuluh kali."',
        source: "(HR. Tirmidzi)"
    }
];

// App State Management
let database = {
    teachers: [],
    students: [],
    nasehat: []
};

let loggedInTeacher = null;
let selectedStudent = null;
let currentNasehatIndex = 0;
let nasehatTimer = null;
let predicateChartInstance = null;
let juzChartInstance = null;

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initDatabase();
    setupNavigation();
    initNasehatSlider();
    initFormSearchableDropdowns(); // Dynamic searchable dropdowns
    initAutocomplete();
    initTeacherDashboard();
    initSpreadsheet();
    renderInfographics();
    updateGlobalStats();
    initParentPortal();
});

// Database LocalStorage Sync
async function initDatabase() {
    const savedDb = localStorage.getItem('komisi_quran_db');
    if (savedDb) {
        database = JSON.parse(savedDb);
    } else {
        database.teachers = [...TEACHERS_SEED];
        database.students = [...STUDENTS_SEED];
        database.nasehat = [...NASEHAT_SEED];
        saveDatabase();
    }

    // Sinkronisasi dinamis dengan spreadsheet DB Murid Quran di background
    await syncWithSpreadsheet();
}

// Fungsi untuk sinkronisasi roster dari Google Sheets secara real-time
async function syncWithSpreadsheet() {
    console.log("Sinkronisasi otomatis dengan Google Sheets...");
    const sheetData = await fetchSpreadsheetData();
    if (sheetData && sheetData.teachers.length > 0) {
        // Update guru
        database.teachers = sheetData.teachers;

        // Merge siswa: pertahankan histori mutabaah harian & predikat bbls
        const mergedStudents = sheetData.students.map(sheetStudent => {
            const existingStudent = database.students.find(s => s.name.toLowerCase() === sheetStudent.name.toLowerCase());
            if (existingStudent) {
                return {
                    ...sheetStudent,
                    bbls: existingStudent.bbls || sheetStudent.bbls,
                    lastBblsUpdate: existingStudent.lastBblsUpdate || sheetStudent.lastBblsUpdate,
                    targetJuz: existingStudent.targetJuz || sheetStudent.targetJuz,
                    mutabaah: existingStudent.mutabaah || {}
                };
            }
            return sheetStudent;
        });

        database.students = mergedStudents;
        saveDatabase();
        
        // Render ulang elemen UI
        if (loggedInTeacher) {
            const updatedTeacher = database.teachers.find(t => t.name.toLowerCase() === loggedInTeacher.name.toLowerCase());
            if (updatedTeacher) {
                loggedInTeacher = updatedTeacher;
                const titlePrefix = loggedInTeacher.gender === 'IKHWAN' ? 'Ustadz' : 'Ustadzah';
                document.getElementById('logged-teacher-name').textContent = `${titlePrefix} ${loggedInTeacher.name}`;
                document.getElementById('logged-teacher-halaqoh').textContent = `Halaqoh ${titlePrefix} ${loggedInTeacher.alias}`;
            }
            renderHalaqohStudents(loggedInTeacher.alias);
            renderReminderTable();
        }
        renderInfographics();
        renderSpreadsheetTable();
        updateGlobalStats();
    }
}

// Fetch data Google Sheets DB Murid Quran
async function fetchSpreadsheetData() {
    const SPREADSHEET_URL = 'https://docs.google.com/spreadsheets/d/1cQyUZ0iI4m0cVx0kpJWUfQsMu_r9R-SYZ2LF_CMroHo/gviz/tq?tqx=out:json';
    try {
        const response = await fetch(SPREADSHEET_URL);
        if (!response.ok) throw new Error('Fetch failed');
        const rawText = await response.text();
        
        const startIdx = rawText.indexOf('{');
        const endIdx = rawText.lastIndexOf('}');
        if (startIdx === -1 || endIdx === -1) throw new Error('Invalid format');
        
        const jsonString = rawText.substring(startIdx, endIdx + 1);
        const data = JSON.parse(jsonString);
        
        if (data.status !== 'ok') throw new Error('API error');
        
        const rows = data.table.rows;
        
        const parsedTeachers = [];
        const parsedStudents = [];
        let currentTeacher = null;
        let studentIdCounter = 1;

        rows.forEach(row => {
            if (!row || !row.c) return;
            
            const teacherVal = row.c[0]?.v;
            const genderVal = row.c[1]?.v;
            const studentVal = row.c[2]?.v;
            const emailVal = row.c[3]?.v;
            const waCell = row.c[4];
            const waVal = waCell ? (waCell.f || waCell.v) : null;

            if (teacherVal && String(teacherVal).trim() !== '') {
                const fullName = String(teacherVal).trim();
                
                // Ambil alias (biasanya kata pertama atau kedua)
                let nameWithoutDegrees = fullName.split(',')[0].trim();
                let nameParts = nameWithoutDegrees.split(' ');
                let alias = nameParts[0];
                if (alias.toUpperCase() === 'MUHAMMAD' && nameParts.length > 1) {
                    alias = nameParts[1];
                }
                alias = alias.charAt(0).toUpperCase() + alias.slice(1).toLowerCase();

                let waFormatted = waVal ? formatPhoneNumber(waVal) : "";

                currentTeacher = {
                    name: fullName,
                    alias: alias,
                    gender: genderVal ? String(genderVal).trim().toUpperCase() : "IKHWAN",
                    email: emailVal ? String(emailVal).trim() : "",
                    wa: waFormatted
                };
                parsedTeachers.push(currentTeacher);
            }

            if (studentVal && String(studentVal).trim() !== '' && currentTeacher) {
                const studentName = String(studentVal).trim();
                parsedStudents.push({
                    id: studentIdCounter++,
                    name: studentName,
                    grade: "Grade 7",
                    teacherAlias: currentTeacher.alias,
                    bbls: "B",
                    lastBblsUpdate: new Date().toISOString().split('T')[0],
                    targetJuz: 30,
                    mutabaah: {}
                });
            }
        });

        return { teachers: parsedTeachers, students: parsedStudents };
    } catch (e) {
        console.error('Gagal mengambil data roster Google Sheets secara real-time:', e);
        return null;
    }
}

function formatPhoneNumber(num) {
    let str = String(num).replace(/[^0-9]/g, '');
    if (str.startsWith('0')) {
        str = '62' + str.substring(1);
    }
    return str;
}

function saveDatabase() {
    localStorage.setItem('komisi_quran_db', JSON.stringify(database));
    updateGlobalStats();
}

// Navigation Tab Management
function setupNavigation() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active-content'));
            
            btn.classList.add('active');
            document.getElementById(targetTab).classList.add('active-content');

            // Trigger re-render of charts if tab is Beranda
            if (targetTab === 'beranda-tab') {
                renderInfographics();
            }
            // Trigger spreadsheet re-render if tab is WPR
            if (targetTab === 'wpr-tab') {
                renderSpreadsheetTable();
            }
        });
    });
}

// Nasehat Rotation (10 seconds)
function initNasehatSlider() {
    const sliderContainer = document.getElementById('nasehat-slider');
    const dotsContainer = document.getElementById('slider-dots');
    
    // Clear and build dots
    dotsContainer.innerHTML = '';
    database.nasehat.forEach((_, idx) => {
        const dot = document.createElement('span');
        dot.className = `dot ${idx === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => {
            clearInterval(nasehatTimer);
            showNasehat(idx);
            startNasehatTimer();
        });
        dotsContainer.appendChild(dot);
    });

    showNasehat(0);
    startNasehatTimer();
}

function showNasehat(index) {
    currentNasehatIndex = index;
    const sliderContainer = document.getElementById('nasehat-slider');
    const item = database.nasehat[index];
    
    sliderContainer.innerHTML = `
        <div class="nasehat-item active">
            <p class="arabic-text">${item.arabic}</p>
            <p class="translation-text">${item.translation}</p>
            <p class="source-text">${item.source}</p>
        </div>
    `;

    // Update dots
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, idx) => {
        if (idx === index) dot.classList.add('active');
        else dot.classList.remove('active');
    });
}

function startNasehatTimer() {
    nasehatTimer = setInterval(() => {
        let nextIndex = (currentNasehatIndex + 1) % database.nasehat.length;
        showNasehat(nextIndex);
    }, 10000); // 10 seconds interval
}

// Autocomplete Login Guru
function initAutocomplete() {
    const input = document.getElementById('teacher-name-input');
    const dropdown = document.getElementById('autocomplete-suggestions');
    const loginBtn = document.getElementById('teacher-login-btn');

    input.addEventListener('input', () => {
        const val = input.value.trim().toLowerCase();
        dropdown.innerHTML = '';
        
        if (val.length === 0) {
            dropdown.style.display = 'none';
            return;
        }

        const matches = database.teachers.filter(teacher => 
            teacher.name.toLowerCase().includes(val) || 
            teacher.alias.toLowerCase().includes(val)
        );

        if (matches.length === 0) {
            dropdown.style.display = 'none';
            return;
        }

        matches.forEach(teacher => {
            const item = document.createElement('div');
            item.className = 'autocomplete-item';
            item.textContent = teacher.name;
            item.addEventListener('click', () => {
                input.value = teacher.name;
                dropdown.style.display = 'none';
            });
            dropdown.appendChild(item);
        });

        dropdown.style.display = 'block';
    });

    // Close suggestions on clicking outside
    document.addEventListener('click', (e) => {
        if (e.target !== input && e.target !== dropdown) {
            dropdown.style.display = 'none';
        }
    });

    loginBtn.addEventListener('click', () => {
        const nameVal = input.value.trim();
        const passwordVal = document.getElementById('teacher-password-input').value.trim();
        const errorMsg = document.getElementById('login-error-msg');
        
        const teacher = database.teachers.find(t => t.name.toLowerCase() === nameVal.toLowerCase());
        
        if (!teacher) {
            errorMsg.textContent = "Nama pengampu tidak terdaftar!";
            errorMsg.style.display = "flex";
            return;
        }
        
        if (passwordVal !== "komisiquran123") {
            errorMsg.textContent = "Password yang Anda masukkan salah!";
            errorMsg.style.display = "flex";
            return;
        }
        
        errorMsg.style.display = "none";
        loginTeacher(teacher);
    });
}

function loginTeacher(teacher) {
    loggedInTeacher = teacher;
    document.getElementById('teacher-login-area').style.display = 'none';
    document.getElementById('teacher-dashboard-area').style.display = 'block';

    const titlePrefix = teacher.gender === 'IKHWAN' ? 'Ustadz' : 'Ustadzah';
    document.getElementById('logged-teacher-name').textContent = `${titlePrefix} ${teacher.name}`;
    document.getElementById('logged-teacher-halaqoh').textContent = `Halaqoh ${titlePrefix} ${teacher.alias}`;

    renderHalaqohStudents(teacher.alias);
    renderReminderTable();
}

// Teacher logout
document.getElementById('teacher-logout-btn').addEventListener('click', () => {
    loggedInTeacher = null;
    selectedStudent = null;
    document.getElementById('teacher-dashboard-area').style.display = 'none';
    document.getElementById('teacher-login-area').style.display = 'block';
    document.getElementById('teacher-name-input').value = '';
    document.getElementById('teacher-password-input').value = '';
    document.getElementById('login-error-msg').style.display = 'none';
});

// Render Halaqoh students in teacher panel
function renderHalaqohStudents(teacherAlias) {
    const listContainer = document.getElementById('halaqoh-students-list');
    listContainer.innerHTML = '';

    const myStudents = database.students.filter(s => s.teacherAlias === teacherAlias);

    if (myStudents.length === 0) {
        listContainer.innerHTML = '<p style="color: var(--text-muted); font-style: italic; padding: 1rem;">Tidak ada siswa di halaqoh Anda.</p>';
        document.getElementById('mutabaah-form-card').style.opacity = '0.5';
        document.getElementById('mutabaah-form-card').style.pointerEvents = 'none';
        return;
    }

    document.getElementById('mutabaah-form-card').style.opacity = '1';
    document.getElementById('mutabaah-form-card').style.pointerEvents = 'all';

    myStudents.forEach((student, index) => {
        const btn = document.createElement('button');
        btn.className = `student-select-btn ${selectedStudent && selectedStudent.id === student.id ? 'active' : ''}`;
        if (!selectedStudent && index === 0) {
            btn.className += ' active';
            selectStudent(student);
        }

        btn.innerHTML = `
            <span>${student.name}</span>
            <span class="student-mini-badge">${student.bbls}</span>
        `;

        btn.addEventListener('click', () => {
            document.querySelectorAll('.student-select-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectStudent(student);
        });

        listContainer.appendChild(btn);
    });
}

function selectStudent(student) {
    selectedStudent = student;
    document.getElementById('active-student-name').textContent = student.name;
    document.getElementById('active-student-meta').textContent = `${student.grade} - Halaqoh ${student.teacherAlias}`;
    
    // Set BBLS badge with full label
    const bblsBadge = document.getElementById('active-student-bbls');
    const bblsDesc = BBLS_LABELS[student.bbls] || student.bbls;
    bblsBadge.textContent = `Kinerja: ${student.bbls} (${bblsDesc})`;
    
    // Update BBLS select in form
    document.getElementById('bbls-select').value = student.bbls;

    // Load existing mutabaah for selected date
    loadStudentMutabaahForDate();
}

// Load mutabaah details when date or student changes
function loadStudentMutabaahForDate() {
    if (!selectedStudent) return;
    
    const dateVal = document.getElementById('date-select').value;
    const mutabaahDay = selectedStudent.mutabaah[dateVal];

    // Reset Form to default values
    document.getElementById('attendance-select').value = "Hadir";
    document.getElementById('adab-select').value = "A";

    document.getElementById('ziyadah-enable').checked = true;
    document.getElementById('ziyadah-juz').value = '';
    document.getElementById('ziyadah-surat').value = '';
    document.getElementById('ziyadah-ayat').value = '';
    document.getElementById('ziyadah-result').value = '';
    document.getElementById('ziyadah-inputs').style.opacity = '1';
    document.getElementById('ziyadah-result-row').style.opacity = '1';

    document.getElementById('murojaah-enable').checked = true;
    document.getElementById('murojaah-type').value = 'Murojaah';
    document.getElementById('murojaah-juz').value = '';
    document.getElementById('murojaah-surat').value = '';
    document.getElementById('murojaah-ayat').value = '';
    document.getElementById('murojaah-result').value = '';
    document.getElementById('murojaah-inputs').style.opacity = '1';
    document.getElementById('murojaah-result-row').style.opacity = '1';

    if (mutabaahDay) {
        document.getElementById('attendance-select').value = mutabaahDay.attendance || 'Hadir';
        document.getElementById('adab-select').value = mutabaahDay.adab || 'A';

        // Load Ziyadah setoran
        if (mutabaahDay.ziyadah) {
            document.getElementById('ziyadah-enable').checked = mutabaahDay.ziyadah.submitted;
            document.getElementById('ziyadah-juz').value = mutabaahDay.ziyadah.juz ? 'Juz ' + mutabaahDay.ziyadah.juz : '';
            document.getElementById('ziyadah-surat').value = mutabaahDay.ziyadah.surat || '';
            document.getElementById('ziyadah-ayat').value = mutabaahDay.ziyadah.ayat || '';
            document.getElementById('ziyadah-result').value = mutabaahDay.ziyadah.result || '';
            toggleZiyadahInputs(mutabaahDay.ziyadah.submitted);
        }

        // Load Murojaah setoran
        if (mutabaahDay.murojaah) {
            document.getElementById('murojaah-enable').checked = mutabaahDay.murojaah.submitted;
            document.getElementById('murojaah-type').value = mutabaahDay.murojaah.type || 'Murojaah';
            document.getElementById('murojaah-juz').value = mutabaahDay.murojaah.juz ? 'Juz ' + mutabaahDay.murojaah.juz : '';
            document.getElementById('murojaah-surat').value = mutabaahDay.murojaah.surat || '';
            document.getElementById('murojaah-ayat').value = mutabaahDay.murojaah.ayat || '';
            document.getElementById('murojaah-result').value = mutabaahDay.murojaah.result || '';
            toggleMurojaahInputs(mutabaahDay.murojaah.submitted);
        }
    }
}

// Toggle enabled states of ziyadah and murojaah inputs
function toggleZiyadahInputs(enabled) {
    const fields = document.getElementById('ziyadah-inputs');
    const result = document.getElementById('ziyadah-result-row');
    if (enabled) {
        fields.style.opacity = '1';
        fields.style.pointerEvents = 'all';
        result.style.opacity = '1';
        result.style.pointerEvents = 'all';
    } else {
        fields.style.opacity = '0.4';
        fields.style.pointerEvents = 'none';
        result.style.opacity = '0.4';
        result.style.pointerEvents = 'none';
    }
}

function toggleMurojaahInputs(enabled) {
    const fields = document.getElementById('murojaah-inputs');
    const result = document.getElementById('murojaah-result-row');
    if (enabled) {
        fields.style.opacity = '1';
        fields.style.pointerEvents = 'all';
        result.style.opacity = '1';
        result.style.pointerEvents = 'all';
    } else {
        fields.style.opacity = '0.4';
        fields.style.pointerEvents = 'none';
        result.style.opacity = '0.4';
        result.style.pointerEvents = 'none';
    }
}

function initTeacherDashboard() {
    const ziyadahSwitch = document.getElementById('ziyadah-enable');
    const murojaahSwitch = document.getElementById('murojaah-enable');
    const dateSelect = document.getElementById('date-select');
    const saveBtn = document.getElementById('save-mutabaah-btn');

    ziyadahSwitch.addEventListener('change', () => {
        toggleZiyadahInputs(ziyadahSwitch.checked);
    });

    murojaahSwitch.addEventListener('change', () => {
        toggleMurojaahInputs(murojaahSwitch.checked);
    });

    dateSelect.addEventListener('change', () => {
        loadStudentMutabaahForDate();
        renderReminderTable();
    });

    saveBtn.addEventListener('click', () => {
        if (!selectedStudent || !loggedInTeacher) return;

        const dateVal = dateSelect.value;
        const attendance = document.getElementById('attendance-select').value;
        const adab = document.getElementById('adab-select').value;
        const bblsVal = document.getElementById('bbls-select').value;

        // Collect Ziyadah
        const ziyadahSubmit = document.getElementById('ziyadah-enable').checked;
        const ziyadahJuzRaw = document.getElementById('ziyadah-juz').value;
        const ziyadahJuz = ziyadahJuzRaw.replace(/[^0-9]/g, '');
        const ziyadahSurat = document.getElementById('ziyadah-surat').value.trim();
        const ziyadahAyat = document.getElementById('ziyadah-ayat').value.trim();
        const ziyadahResult = document.getElementById('ziyadah-result').value;

        // Collect Murojaah
        const murojaahSubmit = document.getElementById('murojaah-enable').checked;
        const murojaahType = document.getElementById('murojaah-type').value;
        const murojaahJuzRaw = document.getElementById('murojaah-juz').value;
        const murojaahJuz = murojaahJuzRaw.replace(/[^0-9]/g, '');
        const murojaahSurat = document.getElementById('murojaah-surat').value.trim();
        const murojaahAyat = document.getElementById('murojaah-ayat').value.trim();
        const murojaahResult = document.getElementById('murojaah-result').value;

        // Form Validation for active submissions
        if (attendance === 'Hadir') {
            if (ziyadahSubmit && (!ziyadahSurat || !ziyadahAyat)) {
                alert('Tolong lengkapi nama Surat dan Ayat untuk Setoran Ziyadah.');
                return;
            }
            if (murojaahSubmit && (!murojaahSurat || !murojaahAyat)) {
                alert('Tolong lengkapi nama Surat dan Ayat untuk Setoran Murojaah/Rabth.');
                return;
            }
        }

        // Save data to state
        const studentIndex = database.students.findIndex(s => s.id === selectedStudent.id);
        if (studentIndex !== -1) {
            // Update student record
            database.students[studentIndex].bbls = bblsVal;
            database.students[studentIndex].lastBblsUpdate = new Date().toISOString().split('T')[0];

            if (!database.students[studentIndex].mutabaah) {
                database.students[studentIndex].mutabaah = {};
            }

            database.students[studentIndex].mutabaah[dateVal] = {
                attendance,
                adab,
                ziyadah: {
                    submitted: ziyadahSubmit,
                    juz: ziyadahJuz,
                    surat: ziyadahSurat,
                    ayat: ziyadahAyat,
                    result: ziyadahResult
                },
                murojaah: {
                    submitted: murojaahSubmit,
                    type: murojaahType,
                    juz: murojaahJuz,
                    surat: murojaahSurat,
                    ayat: murojaahAyat,
                    result: murojaahResult
                }
            };

            // Save to local storage
            saveDatabase();
            
            // Re-render select list badge and select student to refresh
            renderHalaqohStudents(loggedInTeacher.alias);
            renderReminderTable();

            // Send to Google Sheets if Web App URL is configured
            const webappUrl = localStorage.getItem('komisi_quran_webapp_url');
            if (webappUrl) {
                const payload = {
                    studentName: database.students[studentIndex].name,
                    date: dateVal,
                    attendance: attendance,
                    adab: adab,
                    bbls: bblsVal,
                    ziyadah: {
                        submitted: ziyadahSubmit,
                        juz: ziyadahJuz,
                        surat: ziyadahSurat,
                        ayat: ziyadahAyat,
                        result: ziyadahResult
                    },
                    murojaah: {
                        submitted: murojaahSubmit,
                        type: murojaahType,
                        juz: murojaahJuz,
                        surat: murojaahSurat,
                        ayat: murojaahAyat,
                        result: murojaahResult
                    }
                };

                fetch(webappUrl, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: {
                        'Content-Type': 'text/plain'
                    },
                    body: JSON.stringify(payload)
                })
                .then(() => {
                    alert(`Mutabaah harian untuk ${selectedStudent.name} pada ${dateVal} berhasil disimpan secara lokal dan disinkronkan ke Google Sheet!`);
                })
                .catch(err => {
                    console.error("Gagal sinkronisasi Google Sheets:", err);
                    alert(`Mutabaah disimpan secara lokal, namun gagal mengirim ke Google Sheet (Cek koneksi internet atau URL Anda).`);
                });
            } else {
                alert(`Mutabaah harian untuk ${selectedStudent.name} pada ${dateVal} berhasil disimpan secara lokal.`);
            }
        }
    });
}

// Teacher Reminder Table
function renderReminderTable() {
    const tbody = document.getElementById('reminder-tbody');
    tbody.innerHTML = '';

    const dateVal = document.getElementById('date-select').value;

    database.teachers.forEach(teacher => {
        // Find if this teacher has filled mutabaah for ALL their students for this date
        const myStudents = database.students.filter(s => s.teacherAlias === teacher.alias);
        
        let hasUnfilled = false;
        if (myStudents.length === 0) {
            return; // skip if no students
        }

        // Check if any student lacks mutabaah for this date
        const unfilledStudents = myStudents.filter(s => !s.mutabaah || !s.mutabaah[dateVal]);
        if (unfilledStudents.length > 0) {
            hasUnfilled = true;
        }

        if (hasUnfilled) {
            const tr = document.createElement('tr');
            
            const titlePrefix = teacher.gender === 'IKHWAN' ? 'Ustadz' : 'Ustadzah';
            
            // Generate message template for WhatsApp
            const message = `Assalamualaikum ${titlePrefix} ${teacher.alias}, mohon untuk segera melengkapi input mutabaah harian santri Halaqoh Anda untuk tanggal ${dateVal}. Terima kasih.`;
            const encodedMsg = encodeURIComponent(message);
            const waLink = `https://wa.me/${teacher.wa}?text=${encodedMsg}`;
            
            // Generate email template
            const emailSubject = encodeURIComponent(`[Reminder] Mutabaah Harian Halaqoh - Tanggal ${dateVal}`);
            const emailBody = encodeURIComponent(`Assalamualaikum ${titlePrefix} ${teacher.name},\n\nMengingatkan kembali untuk mengisi mutabaah harian bagi santri halaqoh Anda untuk tanggal ${dateVal} di Portal Komisi Al Quran.\n\nSyukran Jazilan.`);
            const emailLink = `mailto:${teacher.email}?subject=${emailSubject}&body=${emailBody}`;

            tr.innerHTML = `
                <td style="font-weight: 600;">${titlePrefix} ${teacher.name}</td>
                <td>${teacher.wa || '-'}</td>
                <td>${teacher.email || '-'}</td>
                <td>
                    <a href="${waLink}" target="_blank" class="btn-wa-reminder" ${teacher.wa ? '' : 'style="opacity: 0.5; pointer-events: none;"'}>
                        <i class="fa-brands fa-whatsapp"></i> WA
                    </a>
                    <a href="${emailLink}" class="btn-email-reminder" ${teacher.email ? '' : 'style="opacity: 0.5; pointer-events: none;"'}>
                        <i class="fa-regular fa-envelope"></i> Email
                    </a>
                </td>
            `;
            tbody.appendChild(tr);
        }
    });

    if (tbody.children.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="4" style="text-align: center; color: var(--accent-green); font-weight: 700; padding: 1.5rem;">
                    <i class="fa-solid fa-circle-check"></i> Semua Ustadz & Ustadzah sudah mengisi mutabaah hari ini!
                </td>
            </tr>
        `;
    }
}

// ==========================================
// SPREADSHEET REKAP WPR TAB
// ==========================================
function initSpreadsheet() {
    const syncBtn = document.getElementById('sync-sheet-btn');
    const saveUrlBtn = document.getElementById('save-webapp-url-btn');
    const urlInput = document.getElementById('webapp-url-input');

    // Load saved Web App URL
    const savedUrl = localStorage.getItem('komisi_quran_webapp_url');
    if (savedUrl && urlInput) {
        urlInput.value = savedUrl;
    }

    if (syncBtn) {
        syncBtn.addEventListener('click', () => {
            renderSpreadsheetTable();
            alert('Data disinkronkan dengan state mutabaah terbaru.');
        });
    }

    if (saveUrlBtn && urlInput) {
        saveUrlBtn.addEventListener('click', () => {
            const url = urlInput.value.trim();
            localStorage.setItem('komisi_quran_webapp_url', url);
            alert('URL Web App Google Apps Script berhasil disimpan!');
        });
    }
}

function renderSpreadsheetTable() {
    const tbody = document.getElementById('wpr-tbody');
    tbody.innerHTML = '';

    database.students.forEach((student, index) => {
        const tr = document.createElement('tr');
        
        // Col: Number (الرقم)
        const tdNum = document.createElement('td');
        tdNum.textContent = index + 1;
        tr.appendChild(tdNum);

        // Col: Name (الاسم)
        const tdName = document.createElement('td');
        tdName.className = 'cell-student-name';
        tdName.textContent = student.name;
        tr.appendChild(tdName);

        // Col: Grade
        const tdGrade = document.createElement('td');
        tdGrade.textContent = student.grade || '';
        tr.appendChild(tdGrade);

        // Col: Guru Halaqah
        const tdGuru = document.createElement('td');
        tdGuru.textContent = student.teacherAlias;
        // Highlight logged in teacher halaqoh rows in green (WPR Excel look)
        if (loggedInTeacher && student.teacherAlias === loggedInTeacher.alias) {
            tdGuru.className = 'cell-highlight-green';
        }
        tr.appendChild(tdGuru);

        // Daily Mutabaah columns: 14-Apr, 15-Apr, 16-Apr, 17-Apr
        const days = ['14-Apr', '15-Apr', '16-Apr', '17-Apr'];
        days.forEach(day => {
            const tdDay = document.createElement('td');
            const mutabaahDay = student.mutabaah[day];
            if (mutabaahDay) {
                // If present: H (Hadir), I (Izin), S (Sakit)
                if (mutabaahDay.attendance === 'Hadir') {
                    tdDay.textContent = 'H';
                    tdDay.className = 'td-hadir';
                } else if (mutabaahDay.attendance === 'Izin') {
                    tdDay.textContent = 'I';
                    tdDay.className = 'td-izin';
                } else if (mutabaahDay.attendance === 'Sakit') {
                    tdDay.textContent = 'S';
                    tdDay.className = 'td-sakit';
                }
            } else {
                tdDay.textContent = ''; // empty
            }
            tr.appendChild(tdDay);
        });

        // Murojaah/Tahsin: Surat \ Ayat, Result
        const tdMurojaahDetail = document.createElement('td');
        const tdMurojaahResult = document.createElement('td');
        // Let's grab the latest murojaah entry if any exists
        const murojaahEntry = getLatestSetoran(student, 'murojaah');
        if (murojaahEntry) {
            tdMurojaahDetail.textContent = `${murojaahEntry.surat} ${murojaahEntry.ayat ? 'ay. ' + murojaahEntry.ayat : ''}`;
            tdMurojaahResult.textContent = murojaahEntry.result || 'A';
        } else {
            tdMurojaahDetail.textContent = '';
            tdMurojaahResult.textContent = '';
        }
        tr.appendChild(tdMurojaahDetail);
        tr.appendChild(tdMurojaahResult);

        // Hifdz/Hafalan: Surat \ Ayat, Result
        const tdHifdzDetail = document.createElement('td');
        const tdHifdzResult = document.createElement('td');
        const hifdzEntry = getLatestSetoran(student, 'ziyadah');
        if (hifdzEntry) {
            tdHifdzDetail.textContent = `${hifdzEntry.surat} ${hifdzEntry.ayat ? 'ay. ' + hifdzEntry.ayat : ''}`;
            tdHifdzResult.textContent = hifdzEntry.result || 'A';
        } else {
            tdHifdzDetail.textContent = '';
            tdHifdzResult.textContent = '';
        }
        tr.appendChild(tdHifdzDetail);
        tr.appendChild(tdHifdzResult);

        // Adab
        const tdAdab = document.createElement('td');
        const latestMutabaahDate = Object.keys(student.mutabaah).sort().pop();
        if (latestMutabaahDate && student.mutabaah[latestMutabaahDate]) {
            tdAdab.textContent = student.mutabaah[latestMutabaahDate].adab || 'A';
        } else {
            tdAdab.textContent = '';
        }
        tr.appendChild(tdAdab);

        tbody.appendChild(tr);
    });
}

function getLatestSetoran(student, type) {
    if (!student.mutabaah) return null;
    const sortedDates = Object.keys(student.mutabaah).sort();
    
    for (let i = sortedDates.length - 1; i >= 0; i--) {
        const date = sortedDates[i];
        const entry = student.mutabaah[date];
        if (entry && entry[type] && entry[type].submitted) {
            return entry[type];
        }
    }
    return null;
}

// ==========================================
// INFOGRAPHICS & STATISTICS (BERANDA)
// ==========================================
function updateGlobalStats() {
    document.getElementById('stats-teachers-count').textContent = database.teachers.length;
    document.getElementById('stats-students-count').textContent = database.students.length;
    
    // Count setoran today (using 17-Apr as the proxy for today/current day in WPR timeline)
    let totalSetoran = 0;
    const activeDate = '17-Apr';
    database.students.forEach(s => {
        const day = s.mutabaah[activeDate];
        if (day) {
            if (day.ziyadah?.submitted) totalSetoran++;
            if (day.murojaah?.submitted) totalSetoran++;
        }
    });
    document.getElementById('stats-setoran-count').textContent = totalSetoran;
}

function renderInfographics() {
    // 1. Predicate distribution (B, BB, BBL, BBLS)
    const predicates = { B: 0, BB: 0, BBL: 0, BBLS: 0 };
    database.students.forEach(student => {
        if (predicates[student.bbls] !== undefined) {
            predicates[student.bbls]++;
        }
    });

    const predicateCtx = document.getElementById('predicateChart').getContext('2d');
    if (predicateChartInstance) predicateChartInstance.destroy();
    
    predicateChartInstance = new Chart(predicateCtx, {
        type: 'doughnut',
        data: {
            labels: [
                'B (Baik)', 
                'BB (Baik Benar)', 
                'BBL (Baik Benar Lancar)', 
                'BBLS (Baik Benar Lancar Standar Sanad)'
            ],
            datasets: [{
                data: [predicates.B, predicates.BB, predicates.BBL, predicates.BBLS],
                backgroundColor: ['#4C7654', '#979E35', '#b5bc50', '#222222'],
                borderWidth: 1,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        font: { size: 9 },
                        boxWidth: 12
                    }
                }
            }
        }
    });

    // 2. Juz Progress Chart
    const juzCounts = { 'Juz 30': 0, 'Juz 29': 0, 'Juz 28': 0, 'Lainnya': 0 };
    database.students.forEach(student => {
        if (student.targetJuz === 30) juzCounts['Juz 30']++;
        else if (student.targetJuz === 29) juzCounts['Juz 29']++;
        else if (student.targetJuz === 28) juzCounts['Juz 28']++;
        else juzCounts['Lainnya']++;
    });

    const juzCtx = document.getElementById('juzChart').getContext('2d');
    if (juzChartInstance) juzChartInstance.destroy();

    juzChartInstance = new Chart(juzCtx, {
        type: 'bar',
        data: {
            labels: Object.keys(juzCounts),
            datasets: [{
                label: 'Jumlah Siswa',
                data: Object.values(juzCounts),
                backgroundColor: '#4C7654',
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { stepSize: 1 }
                }
            }
        }
    });
}

// ==========================================
// PORTAL WALI MURID (PEMANTAUAN ORANG TUA)
// ==========================================
function initParentPortal() {
    const input = document.getElementById('parent-student-search');
    const dropdown = document.getElementById('parent-student-suggestions');

    input.addEventListener('input', () => {
        const val = input.value.trim().toLowerCase();
        dropdown.innerHTML = '';
        
        if (val.length === 0) {
            dropdown.style.display = 'none';
            return;
        }

        const matches = database.students.filter(student => 
            student.name.toLowerCase().includes(val)
        );

        if (matches.length === 0) {
            dropdown.style.display = 'none';
            return;
        }

        matches.forEach(student => {
            const item = document.createElement('div');
            item.className = 'autocomplete-item';
            item.textContent = student.name;
            item.addEventListener('click', () => {
                input.value = student.name;
                dropdown.style.display = 'none';
                renderParentStudentDetails(student);
            });
            dropdown.appendChild(item);
        });

        dropdown.style.display = 'block';
    });

    // Close suggestions on clicking outside
    document.addEventListener('click', (e) => {
        if (e.target !== input && e.target !== dropdown) {
            dropdown.style.display = 'none';
        }
    });

    // Listen to Enter key inside search
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const val = input.value.trim();
            const student = database.students.find(s => s.name.toLowerCase() === val.toLowerCase());
            if (student) {
                dropdown.style.display = 'none';
                renderParentStudentDetails(student);
            }
        }
    });
}

function renderParentStudentDetails(student) {
    document.getElementById('parent-student-details-area').style.display = 'block';
    
    // Set basic student info
    document.getElementById('parent-student-name').textContent = student.name;
    document.getElementById('parent-student-meta').textContent = `${student.grade} - Halaqoh Ustadz/ah ${student.teacherAlias}`;
    
    // Set BBLS with full label description
    const bblsDesc = BBLS_LABELS[student.bbls] || student.bbls;
    document.getElementById('parent-student-bbls').textContent = `${student.bbls} (${bblsDesc})`;

    // Get latest successful setoran info
    const latestZiyadah = getLatestSetoran(student, 'ziyadah');
    const latestMurojaah = getLatestSetoran(student, 'murojaah');

    document.getElementById('parent-student-latest-hifdz').textContent = latestZiyadah 
        ? `QS. ${latestZiyadah.surat} (Ayat ${latestZiyadah.ayat || '-'}, Juz ${latestZiyadah.juz})` 
        : 'Belum ada rekaman setoran';
        
    document.getElementById('parent-student-latest-murojaah').textContent = latestMurojaah 
        ? `QS. ${latestMurojaah.surat} (Ayat ${latestMurojaah.ayat || '-'}, Juz ${latestMurojaah.juz})` 
        : 'Belum ada rekaman murojaah';

    // 17-Apr is used as today's proxy date from the WPR sheet
    const activeDate = '17-Apr';
    document.getElementById('parent-today-date-title').textContent = `Progres Hari Ini (${activeDate} 2026)`;

    const todayMutabaah = student.mutabaah[activeDate];

    const ziyadahIcon = document.getElementById('parent-ziyadah-status-icon');
    const ziyadahDesc = document.getElementById('parent-ziyadah-status-desc');
    const murojaahIcon = document.getElementById('parent-murojaah-status-icon');
    const murojaahDesc = document.getElementById('parent-murojaah-status-desc');
    const attendanceDesc = document.getElementById('parent-attendance-status-desc');

    if (todayMutabaah) {
        // Set Ziyadah today status
        if (todayMutabaah.ziyadah && todayMutabaah.ziyadah.submitted) {
            ziyadahIcon.className = 'status-indicator-parent status-icon-check';
            ziyadahIcon.innerHTML = '<i class="fa-solid fa-check"></i>';
            ziyadahDesc.innerHTML = `<strong>Sudah Setor</strong> (Juz ${todayMutabaah.ziyadah.juz || '-'}, QS. ${todayMutabaah.ziyadah.surat} ${todayMutabaah.ziyadah.ayat ? 'ay. ' + todayMutabaah.ziyadah.ayat : ''} - Nilai: ${todayMutabaah.ziyadah.result})`;
        } else {
            ziyadahIcon.className = 'status-indicator-parent status-icon-x';
            ziyadahIcon.innerHTML = '<i class="fa-solid fa-xmark"></i>';
            ziyadahDesc.innerHTML = `<span style="color: var(--accent-rose); font-weight: 700;">Belum Setor</span> (Siswa belum menyetorkan ziyadah hari ini)`;
        }

        // Set Murojaah today status
        if (todayMutabaah.murojaah && todayMutabaah.murojaah.submitted) {
            murojaahIcon.className = 'status-indicator-parent status-icon-check';
            murojaahIcon.innerHTML = '<i class="fa-solid fa-check"></i>';
            murojaahDesc.innerHTML = `<strong>Sudah Setor</strong> (Tipe: ${todayMutabaah.murojaah.type || 'Murojaah'}, Juz ${todayMutabaah.murojaah.juz || '-'}, QS. ${todayMutabaah.murojaah.surat} ${todayMutabaah.murojaah.ayat ? 'ay. ' + todayMutabaah.murojaah.ayat : ''} - Nilai: ${todayMutabaah.murojaah.result})`;
        } else {
            murojaahIcon.className = 'status-indicator-parent status-icon-x';
            murojaahIcon.innerHTML = '<i class="fa-solid fa-xmark"></i>';
            murojaahDesc.innerHTML = `<span style="color: var(--accent-rose); font-weight: 700;">Belum Setor</span> (Siswa belum menyetorkan murojaah hari ini)`;
        }

        // Attendance & Adab
        attendanceDesc.innerHTML = `Kehadiran: <strong>${todayMutabaah.attendance}</strong> | Adab: <strong>${todayMutabaah.adab || 'A'}</strong>`;
    } else {
        // No mutabaah entry at all for this date
        ziyadahIcon.className = 'status-indicator-parent status-icon-x';
        ziyadahIcon.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        ziyadahDesc.innerHTML = `<span style="color: var(--accent-rose); font-weight: 700;">Belum Setor</span> (Siswa belum menyetorkan ziyadah hari ini)`;

        murojaahIcon.className = 'status-indicator-parent status-icon-x';
        murojaahIcon.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        murojaahDesc.innerHTML = `<span style="color: var(--accent-rose); font-weight: 700;">Belum Setor</span> (Siswa belum menyetorkan murojaah hari ini)`;

        attendanceDesc.innerHTML = `Belum ada catatan absensi & adab untuk hari ini.`;
    }

    // Render read-only history table for parent
    const historyTbody = document.getElementById('parent-history-tbody');
    historyTbody.innerHTML = '';

    const days = ['14-Apr', '15-Apr', '16-Apr', '17-Apr'];
    days.forEach(day => {
        const tr = document.createElement('tr');
        const mutabaahDay = student.mutabaah[day];

        // Col: Date
        const tdDate = document.createElement('td');
        tdDate.style.fontWeight = '700';
        tdDate.textContent = `${day} 2026`;
        tr.appendChild(tdDate);

        // Col: Kehadiran
        const tdAttend = document.createElement('td');
        if (mutabaahDay) {
            tdAttend.textContent = mutabaahDay.attendance;
            if (mutabaahDay.attendance === 'Hadir') tdAttend.className = 'td-hadir';
            else if (mutabaahDay.attendance === 'Izin') tdAttend.className = 'td-izin';
            else if (mutabaahDay.attendance === 'Sakit') tdAttend.className = 'td-sakit';
        } else {
            tdAttend.textContent = '-';
        }
        tr.appendChild(tdAttend);

        // Col: Ziyadah
        const tdZiyadah = document.createElement('td');
        if (mutabaahDay && mutabaahDay.ziyadah && mutabaahDay.ziyadah.submitted) {
            tdZiyadah.innerHTML = `<span style="color: var(--accent-green); font-weight: 600;"><i class="fa-solid fa-circle-check"></i> QS. ${mutabaahDay.ziyadah.surat} (${mutabaahDay.ziyadah.ayat}) [Juz ${mutabaahDay.ziyadah.juz}]</span>`;
        } else {
            tdZiyadah.innerHTML = `<span style="color: var(--accent-rose); font-weight: 600;"><i class="fa-solid fa-circle-xmark"></i> Belum Setor</span>`;
        }
        tr.appendChild(tdZiyadah);

        // Col: Murojaah
        const tdMurojaah = document.createElement('td');
        if (mutabaahDay && mutabaahDay.murojaah && mutabaahDay.murojaah.submitted) {
            tdMurojaah.innerHTML = `<span style="color: var(--accent-green); font-weight: 600;"><i class="fa-solid fa-circle-check"></i> (${mutabaahDay.murojaah.type}) QS. ${mutabaahDay.murojaah.surat} (${mutabaahDay.murojaah.ayat})</span>`;
        } else {
            tdMurojaah.innerHTML = `<span style="color: var(--accent-rose); font-weight: 600;"><i class="fa-solid fa-circle-xmark"></i> Belum Setor</span>`;
        }
        tr.appendChild(tdMurojaah);

        // Col: Adab
        const tdAdab = document.createElement('td');
        tdAdab.textContent = mutabaahDay ? (mutabaahDay.adab || 'A') : '-';
        tr.appendChild(tdAdab);

        historyTbody.appendChild(tr);
    });
}

// Populate Dropdowns dynamically (Juz & Surat)
const JUZ_TO_SURAHS = {
    1: ["Al-Fatihah", "Al-Baqarah"],
    2: ["Al-Baqarah"],
    3: ["Al-Baqarah", "Ali 'Imran"],
    4: ["Ali 'Imran", "An-Nisa'"],
    5: ["An-Nisa'"],
    6: ["An-Nisa'", "Al-Ma'idah"],
    7: ["Al-Ma'idah", "Al-An'am"],
    8: ["Al-An'am", "Al-A'raf"],
    9: ["Al-A'raf", "Al-Anfal"],
    10: ["Al-Anfal", "At-Taubah"],
    11: ["At-Taubah", "Yunus", "Hud"],
    12: ["Hud", "Yusuf"],
    13: ["Yusuf", "Ar-Ra'd", "Ibrahim"],
    14: ["Al-Hijr", "An-Nahl"],
    15: ["Al-Isra'", "Al-Kahf"],
    16: ["Al-Kahf", "Maryam", "Ta-Ha"],
    17: ["Al-Anbiya'", "Al-Hajj"],
    18: ["Al-Mu'minun", "An-Nur", "Al-Furqan"],
    19: ["Al-Furqan", "Asy-Syu'ara'", "An-Naml"],
    20: ["An-Naml", "Al-Qashash", "Al-'Ankabut"],
    21: ["Al-'Ankabut", "Ar-Rum", "Luqman", "As-Sajdah", "Al-Ahzab"],
    22: ["Al-Ahzab", "Saba'", "Fathir", "Yasin"],
    23: ["Yasin", "As-Saffat", "Sad", "Az-Zumar"],
    24: ["Az-Zumar", "Ghafir", "Fussilat"],
    25: ["Fussilat", "Asy-Syura", "Az-Zukhruf", "Ad-Dukhan", "Al-Jathiyah"],
    26: ["Al-Ahqaf", "Muhammad", "Al-Fath", "Al-Hujurat", "Qaf", "Adh-Dhariyat"],
    27: ["Adh-Dhariyat", "At-Tur", "An-Najm", "Al-Qamar", "Ar-Rahman", "Al-Waqi'ah", "Al-Hadid"],
    28: ["Al-Mujadilah", "Al-Hasyr", "Al-Mumtahanah", "As-Saff", "Al-Jumu'ah", "Al-Munafiqun", "At-Taghabun", "At-Talaq", "At-Tahrim"],
    29: ["Al-Mulk", "Al-Qalam", "Al-Haqqah", "Al-Ma'arij", "Nuh", "Al-Jinn", "Al-Muzzammil", "Al-Muddaththir", "Al-Qiyamah", "Al-Insan", "Al-Mursalat"],
    30: ["An-Naba'", "An-Nazi'at", "Abasa", "At-Takwir", "Al-Infitar", "Al-Mutaffifin", "Al-Insiqaq", "Al-Buruj", "At-Thariq", "Al-A'la", "Al-Ghasyiyah", "Al-Fajr", "Al-Balad", "Asy-Syams", "Al-Lail", "Ad-Duha", "Al-Insyirah", "At-Tin", "Al-'Alaq", "Al-Qadr", "Al-Bayyinah", "Al-Zalzalah", "Al-'Adiyat", "Al-Qari'ah", "At-Takathur", "Al-'Asr", "Al-Humazah", "Al-Fil", "Quraisy", "Al-Ma'un", "Al-Kautsar", "Al-Kafirun", "An-Nasr", "Al-Lahab", "Al-Ikhlas", "Al-Falaq", "An-Nas"]
};

function initFormSearchableDropdowns() {
    // Ziyadah Setup
    setupSearchableDropdown(
        'ziyadah-juz', 
        'ziyadah-juz-suggestions', 
        () => Array.from({length: 30}, (_, i) => `Juz ${i + 1}`),
        (selected) => {
            const juzNum = selected.replace(/[^0-9]/g, '');
            const suratInput = document.getElementById('ziyadah-surat');
            const allowedSurahs = JUZ_TO_SURAHS[juzNum] || [];
            if (suratInput.value && !allowedSurahs.includes(suratInput.value)) {
                suratInput.value = '';
            }
        }
    );

    setupSearchableDropdown(
        'ziyadah-surat',
        'ziyadah-surat-suggestions',
        () => {
            const juzInputVal = document.getElementById('ziyadah-juz').value;
            const juzNum = juzInputVal.replace(/[^0-9]/g, '');
            if (juzNum && JUZ_TO_SURAHS[juzNum]) {
                return JUZ_TO_SURAHS[juzNum];
            }
            return QURAN_SURAHS;
        }
    );

    // Murojaah Setup
    setupSearchableDropdown(
        'murojaah-juz', 
        'murojaah-juz-suggestions', 
        () => Array.from({length: 30}, (_, i) => `Juz ${i + 1}`),
        (selected) => {
            const juzNum = selected.replace(/[^0-9]/g, '');
            const suratInput = document.getElementById('murojaah-surat');
            const allowedSurahs = JUZ_TO_SURAHS[juzNum] || [];
            if (suratInput.value && !allowedSurahs.includes(suratInput.value)) {
                suratInput.value = '';
            }
        }
    );

    setupSearchableDropdown(
        'murojaah-surat',
        'murojaah-surat-suggestions',
        () => {
            const juzInputVal = document.getElementById('murojaah-juz').value;
            const juzNum = juzInputVal.replace(/[^0-9]/g, '');
            if (juzNum && JUZ_TO_SURAHS[juzNum]) {
                return JUZ_TO_SURAHS[juzNum];
            }
            return QURAN_SURAHS;
        }
    );
}

function setupSearchableDropdown(inputId, suggestionsId, getOptionsFn, onSelectFn) {
    const input = document.getElementById(inputId);
    const dropdown = document.getElementById(suggestionsId);

    const showOptions = () => {
        const val = input.value.trim().toLowerCase();
        const options = getOptionsFn();
        dropdown.innerHTML = '';
        
        const filtered = options.filter(opt => 
            opt.toLowerCase().includes(val)
        );

        if (filtered.length === 0) {
            dropdown.style.display = 'none';
            return;
        }

        filtered.forEach(opt => {
            const item = document.createElement('div');
            item.className = 'autocomplete-item';
            item.textContent = opt;
            item.addEventListener('click', () => {
                input.value = opt;
                dropdown.style.display = 'none';
                if (onSelectFn) onSelectFn(opt);
                
                input.dispatchEvent(new Event('input'));
                input.dispatchEvent(new Event('change'));
            });
            dropdown.appendChild(item);
        });

        dropdown.style.display = 'block';
    };

    input.addEventListener('focus', showOptions);
    input.addEventListener('click', (e) => {
        e.stopPropagation();
        showOptions();
    });

    input.addEventListener('input', showOptions);

    document.addEventListener('click', (e) => {
        if (e.target !== input && e.target !== dropdown) {
            dropdown.style.display = 'none';
        }
    });
}
