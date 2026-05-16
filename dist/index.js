function calculateRodCutting() {
    // 1. قراءة المدخلات وتحويلها لمصفوفة أرقام
    const pricesInputEl = document.getElementById("prices");
    if (!pricesInputEl) {
        console.error("العنصر 'prices' غير موجود في واجهة الـ HTML");
        return;
    }
    const inputVal = pricesInputEl.value;
    // تنظيف المدخلات وتحويلها إلى أرقام
    const priceInput = inputVal
        .split(/[\s,]+/)
        .map(Number)
        .filter((x) => !isNaN(x) && x > 0);
    if (priceInput.length === 0) {
        alert("الرجاء إدخال أسعار صحيحة!");
        return;
    }
    // إضافة 0 في البداية لأن السعر للطول 0 هو 0 دائماً
    const price = [0, ...priceInput];
    const n = priceInput.length; // طول القضيب الإجمالي هو عدد الأسعار المدخلة
    // 2. مصفوفات البرمجة الديناميكية
    const dp = new Array(n + 1).fill(0);
    const cuts = new Array(n + 1).fill(0); // لتتبع مكان القطع المثالي
    // 3. بناء الحل من الأسفل للأعلى (Bottom-Up)
    for (let i = 1; i <= n; i++) {
        let maxVal = -Infinity;
        for (let j = 1; j <= i; j++) {
            if (price[j] + dp[i - j] > maxVal) {
                maxVal = price[j] + dp[i - j];
                cuts[i] = j; // تخزين طول أول قطعة تم قطعها لتحقيق هذا الربح
            }
        }
        dp[i] = maxVal;
    }
    // 4. استخراج الأطوال الناتجة عن التقطيع المثالي
    let tempN = n;
    const chosenPieces = [];
    while (tempN > 0) {
        chosenPieces.push(cuts[tempN]);
        tempN -= cuts[tempN];
    }
    // 5. عرض النتائج في الواجهة
    const resultCardEl = document.getElementById("resultCard");
    const maxProfitEl = document.getElementById("maxProfit");
    const cutsNeededEl = document.getElementById("cutsNeeded");
    if (resultCardEl && maxProfitEl && cutsNeededEl) {
        resultCardEl.style.display = "block";
        maxProfitEl.innerHTML = `<strong>أقصى ربح ممكن:</strong> ${dp[n]} وحدة نقدية`;
        cutsNeededEl.innerHTML = `<strong>الأطوال الناتجة:</strong> ${chosenPieces.join(" + ")} (مجموع الأطوال = ${n})`;
    }
    // 6. رسم القضيب بشكل تفاعلي ومقسّم
    visualizeRod(chosenPieces, n);
}
// دالة لتوليد ألوان عشوائية متناسقة للقطع
function getRandomColor() {
    const colors = [
        "#34495e",
        "#2980b9",
        "#8e44ad",
        "#e67e22",
        "#d35400",
        "#16a085",
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}
function visualizeRod(pieces, totalLength) {
    const container = document.getElementById("visualRod");
    if (!container) {
        console.error("العنصر 'visualRod' غير موجود في واجهة الـ HTML");
        return;
    }
    container.innerHTML = ""; // تنظيف الرسم السابق
    pieces.forEach((piece) => {
        const pieceDiv = document.createElement("div");
        pieceDiv.className = "rod-piece";
        // حساب النسبة المئوية لعرض القطعة بناءً على طولها
        const widthPercentage = (piece / totalLength) * 100;
        pieceDiv.style.width = `${widthPercentage}%`;
        pieceDiv.style.backgroundColor = getRandomColor();
        pieceDiv.innerText = `طول ${piece}`;
        container.appendChild(pieceDiv);
    });
}
// إتاحة الدالة للنطاق العام ليتمكن الـ HTML من قراءتها
window.calculateRodCutting = calculateRodCutting;
export {};
