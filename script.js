// script.js

// ننتظر حتى يتم تحميل محتوى الصفحة بالكامل قبل تشغيل الكود
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. الحصول على عناصر الواجهة الرسومية ---
    const wordInput = document.getElementById('wordInput');
    const checkBtn = document.getElementById('checkBtn');
    const newWordBtn = document.getElementById('newWordBtn');
    const resultMessage = document.getElementById('resultMessage');
    const encouragementMessage = document.getElementById('encouragementMessage');
    const scoreDisplay = document.getElementById('score');

    // --- 2. إعداد متغيرات البرنامج ---
    let dictionary = []; // مصفوفة لتخزين كلمات القاموس
    let score = 0;       // متغير لتتبع النقاط

    // --- 3. تحميل القاموس ---
    // نستخدم fetch لجلب ملف القاموس النصي
    fetch('dictionary.txt')
        .then(response => {
            // نتأكد أن الطلب ناجح
            if (!response.ok) {
                throw new Error('فشل تحميل ملف القاموس!');
            }
            return response.text(); // نحول محتوى الملف إلى نص
        })
        .then(text => {
            // نقسم النص إلى أسطر (كل سطر يحتوي على كلمة)
            // نزيل الفراغات الزائدة من كل كلمة ونستبعد الأسطر الفارغة
            dictionary = text.split('\n').map(word => word.trim()).filter(word => word.length > 0);
            console.log('تم تحميل القاموس بنجاح.');
        })
        .catch(error => {
            // في حال حدوث خطأ، نعرضه في وحدة التحكم ونخبر المستخدم
            console.error(error);
            resultMessage.textContent = 'عذراً، حدث خط\u0631\u0020أثناء تحميل القاموس!';
            resultMessage.className = 'incorrect';
        });

    // --- 4. وظيفة التحقق من الكلمة ---
    function checkWord() {
        const word = wordInput.value.trim(); // نأخذ الكلمة من حقل الإدخال ونزيل الفراغات

        // التحقق من أن الإدخال هو 3 أحرف عربية بالضبط
        // نستخدم تعبير نمطي (Regex) للتأكد من أن كل الحروف عربية
        const arabicPattern = /^[؀-\u06FF]{3}$/;
        if (!arabicPattern.test(word)) {
            resultMessage.textContent = 'ادخل كلمة من 3 أحرف عربية فقط!';
            resultMessage.className = 'incorrect';
            encouragementMessage.textContent = ''; // إخفاء رسالة التشجيع
            return; // نوقف الدالة هنا
        }

        // التحقق مما إذا كانت الكلمة موجودة في القاموس
        if (dictionary.includes(word)) {
            // في حالة كانت الكلمة صحيحة
            resultMessage.textContent = '✅ كلمة صحيحة!';
            resultMessage.className = 'correct'; // نستخدم اللون الأخضر
            
            score++; // زيادة النقاط
            scoreDisplay.textContent = score; // تحديث عرض النقاط
            
            encouragementMessage.textContent = 'أحسنت! عمل رائع!'; // عرض رسالة تشجيعية

            // تعطيل حقل الإدخال وزر التحقق لمنع إعادة الإرسال
            wordInput.disabled = true;
            checkBtn.disabled = true;

        } else {
            // في حالة كانت الكلمة غير موجودة
            resultMessage.textContent = '❌ كلمة غير موجودة';
            resultMessage.className = 'incorrect'; // نستخدم اللون الأحمر
            encouragementMessage.textContent = 'حاول مرة أخرى!';
        }
    }

    // --- 5. وظيفة إعداد جولة جديدة ---
    function startNewRound() {
        wordInput.value = ''; // إفراغ حقل الإدخال
        resultMessage.textContent = ''; // إفراغ رسالة النتيجة
        encouragementMessage.textContent = ''; // إفراغ رسالة التشجيع

        // تفعيل حقل الإدخال وزر التحقق
        wordInput.disabled = false;
        checkBtn.disabled = false;

        wordInput.focus(); // وضع المؤشر في حقل الإدخال
    }

    // --- 6. ربط الأحداث مع الأزرار ---
    checkBtn.addEventListener('click', checkWord);
    newWordBtn.addEventListener('click', startNewRound);

    // السماح بالضغط على زر "Enter" للتحقق من الكلمة
    wordInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            checkWord();
        }
    });

    // بدء جولة جديدة عند التحميل لأول مرة
    startNewRound();
});
