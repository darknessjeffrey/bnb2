// إدارة الشاشة الافتتاحية
window.onload = () => {
    setTimeout(() => {
        const splash = document.getElementById('splash-screen');
        splash.style.opacity = '0';
        setTimeout(() => splash.style.display = 'none', 500);
    }, 1800);
    fillStudents();
};

// تبديل المظهر (Dark/Light)
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
}

// تبديل اللغة
let currentLang = 'ar';
function toggleLang() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    document.body.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('lang-btn').innerText = currentLang === 'ar' ? 'EN' : 'AR';
    
    // قاموس سريع للترجمة
    const ui = {
        ar: { input: "📊 مدخلات البيانات", calc: "تحليل النتائج", report: "📑 التقرير المالي" },
        en: { input: "📊 Data Inputs", calc: "Analyze Data", report: "📑 Financial Report" }
    };
    document.getElementById('t-input').innerText = ui[currentLang].input;
    document.getElementById('b-calc').innerText = ui[currentLang].calc;
    document.getElementById('t-report').innerText = ui[currentLang].report;
}

// الآلة الحاسبة
let exp = "";
const screen = document.getElementById('display');
function inputCalc(v) { exp += v; screen.innerText = exp; }
function clearCalc() { exp = ""; screen.innerText = "0"; }
function backspace() { exp = exp.slice(0, -1); screen.innerText = exp || "0"; }
function solveCalc() {
    try { exp = eval(exp).toString(); screen.innerText = exp; }
    catch { screen.innerText = "Error"; exp = ""; }
}

// فتح وإغلاق النوافذ
function openModal(id) { document.getElementById(id).style.display = 'block'; }
function closeModal(id) { document.getElementById(id).style.display = 'none'; }

// ملء قائمة الطلاب
function fillStudents() {
    const list = document.getElementById('s-list');
    const students = ["ابراهيم مصطفي السيد (قائد الفريق)", " ياسر احمد فتحي", "خلود حمدان السيد", "مريم السعيد احمد", "حبيبه خالد محمد", "فارس اسامه شوقي", "حامدمحمود حامد", "خلود صبحي ابراهيم", "احمد محمد الشربيني", "السيده محمد المغاوري", "الشيماء اشرف احمد", "بلال شريف يوسف ", "تسنيم مجدي عبدالحكيم", "رغد محمدالدسوقي", "نانسي عبد العلي علي", "ندي السيد مصطفي", "نغم المرسي المرسي", "هاله فوده الشحات", "يوسف عصام السيد", "يوسف مصطفي ابراهيم"];    students.forEach((s, i) => {
        const div = document.createElement('div');
        div.className = 'student-item';
        div.innerText = `${i+1}. ${s}`;
        list.appendChild(div);
    });
}

// الحسابات المالية
function calculate() {
    const fixed = parseFloat(document.getElementById('fixed-costs').value) || 0;
    const price = parseFloat(document.getElementById('selling-price').value) || 0;
    const variable = parseFloat(document.getElementById('variable-costs').value) || 0;
    const target = parseFloat(document.getElementById('target-profit').value) || 0;
    const curr = document.getElementById('currency').value;

    if (price <= variable) {
        alert("تنبيه: سعر البيع يجب أن يكون أعلى من التكاليف المتغيرة!");
        return;
    }

    const cm = price - variable;
    const bepUnits = Math.ceil(fixed / cm);
    const bepValue = bepUnits * price;
    const targetSales = Math.ceil((fixed + target) / cm);

    document.getElementById('res-cm').innerText = `${cm.toLocaleString()} ${curr}`;
    document.getElementById('res-bep-units').innerText = `${bepUnits.toLocaleString()} وحدة`;
    document.getElementById('res-bep-value').innerText = `${bepValue.toLocaleString()} ${curr}`;
    document.getElementById('res-target-sales').innerText = `${targetSales.toLocaleString()} وحدة`;

    // نصيحة ذكية
    let advice = bepUnits > 1000 ? "نقطة التعادل بعيدة، حاول خفض التكاليف الثابتة." : "المشروع يمتلك مؤشرات أمان جيدة جداً.";
    document.getElementById('financial-advice').innerText = advice;
    document.getElementById('results').style.display = 'block';
}