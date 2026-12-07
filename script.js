// بنك الأسئلة (50 سؤالاً)
const questionsBank = [
    {
        q: "تتمثل عمليات الأيض الخلوي بمجموع التحولات الكيميائية التي تحدث في الخلية بمساعدة:",
        options: ["الهرمونات", "الإنزيمات", "الفيتامينات", "الأملاح المعدنية"],
        answer: "الإنزيمات"
    },
    {
        q: "العملية التي تتحلل فيها المواد المعقدة إلى مواد أبسط ويصاحبها عادةً تحرر للطاقة هي:",
        options: ["البناء (Anabolism)", "الهدم (Catabolism)", "التثبيت", "الفسفرة"],
        answer: "الهدم (Catabolism)"
    },
    {
        q: "أين تجري عملية التحلل السكري (Glycolysis)؟",
        options: ["داخل المايتوكوندريا", "في سايتوبلازم الخلية", "في النواة", "في البلاستيدات الخضراء"],
        answer: "في سايتوبلازم الخلية"
    },
    {
        q: "كم جزيئة من الحامض البايروفي تنتج من جزيئة سكر كلوكوز واحدة خلال التحلل السكري؟",
        options: ["جزيئة واحدة", "جزيئتان", "ثلاث جزيئات", "أربع جزيئات"],
        answer: "جزيئتان"
    },
    {
        q: "مقدار الطاقة المستهلكة في عمليتي الفسفرة خلال التحلل السكري هو:",
        options: ["1 ATP", "2 ATP", "4 ATP", "6 ATP"],
        answer: "2 ATP"
    },
    {
        q: "ما مقدار الربح الصافي من الطاقة (ATP) الناتج من التحلل السكري؟",
        options: ["2 ATP", "4 ATP", "12 ATP", "38 ATP"],
        answer: "2 ATP"
    },
    {
        q: "تنشطر جزيئة الفركتوز ثنائي الفوسفات (6C) في التحلل السكري إلى جزيئتين من:",
        options: ["الحامض البايروفي (3C)", "الكليسر ألدهيد المفسفر (3C)", "حامض الليمون (6C)", "أستيل كو-A (2C)"],
        answer: "الكليسر ألدهيد المفسفر (3C)"
    },
    {
        q: "يحصل التخمر الكحولي في الخميرة والنباتات الخضر وبعض البكتيريا عند:",
        options: ["توفر الأوكسجين بكثرة", "غياب أو نقص الأوكسجين", "ارتفاع درجة الحرارة فقط", "وجود الضوء فقط"],
        answer: "غياب أو نقص الأوكسجين"
    },
    {
        q: "في التخمر الكحولي، يتعرض الحامض البايروفي للأكسدة بنزع جزيئة:",
        options: ["H₂O", "O₂", "CO₂", "ATP"],
        answer: "CO₂"
    },
    {
        q: "يحصل التخمر اللبني في بعض أنواع البكتيريا والـ:",
        options: ["خميرة", "عضلات", "نباتات الخضر", "طحالب"],
        answer: "عضلات"
    },
    {
        q: "ما مقدار الطاقة المتحررة من التنفس اللاهوائي؟",
        options: ["2 ATP", "6 ATP", "12 ATP", "24 ATP"],
        answer: "2 ATP"
    },
    {
        q: "أي مما يأتي يُعد مفتاحاً لدورة كريبس؟",
        options: ["الحامض البايروفي", "حامض الليمون", "أستيل كو-A", "الكلوكوز أحادي الفوسفات"],
        answer: "أستيل كو-A"
    },
    {
        q: "أين تحدث دورة كريبس (Krebs Cycle)؟",
        options: ["في السايتوبلازم", "في المايتوكوندريا", "في الغشاء البلازمي", "في الفجوة العصارية"],
        answer: "في المايتوكوندريا"
    },
    {
        q: "ما مقدار الطاقة المتحررة من دورة كريبس الواحدة؟",
        options: ["2 ATP", "6 ATP", "12 ATP", "24 ATP"],
        answer: "12 ATP"
    },
    {
        q: "مقدار الطاقة الناتجة من دورتي كريبس عند أكسدة جزيء غرامي واحد من الكلوكوز أكسدة تامة هو:",
        options: ["6 ATP", "12 ATP", "24 ATP", "38 ATP"],
        answer: "24 ATP"
    },
    {
        q: "المجموع الكلي للطاقة الناتجة من أكسدة جزيء غرامي واحد من سكر الكلوكوز أكسدة تامة في التنفس الهوائي هو:",
        options: ["24 ATP", "32 ATP", "36 ATP", "38 ATP"],
        answer: "38 ATP"
    },
    {
        q: "تعد عملية تثبيت ثنائي أوكسيد الكاربون (CO₂) في النباتات من عمليات:",
        options: ["الهدم", "البناء", "التخمر اللبني", "الانقسام الاختزالي"],
        answer: "البناء"
    },
    {
        q: "يحصل الانقسام المباشر (اللاخيطي) في:",
        options: ["الخلايا العصبية", "البكتريا والطحالب الخضر المزرقة", "الخلايا الجنسية", "المبايض والخصي"],
        answer: "البكتريا والطحالب الخضر المزرقة"
    },
    {
        q: "يتضاعف DNA ويتضاعف الجسيم المركزي في الطور:",
        options: ["التمهيدي", "البيني", "الاستوائي", "النهائي"],
        answer: "البيني"
    },
    {
        q: "تختفي النوية والغشاء النووي في مرحلة متأخرة من الطور:",
        options: ["البيني", "التمهيدي", "الاستوائي", "الانفصالي"],
        answer: "التمهيدي"
    },
    {
        q: "تتعلق الكروموسومات بخيوط المغزل عند خط استواء المغزل بواسطة الجزء المركزي في الطور:",
        options: ["التمهيدي", "الاستوائي", "الانفصالي", "النهائي"],
        answer: "الاستوائي"
    },
    {
        q: "تنفصل الكروموسومات البنوية الناتجة عن الكروماتيدات الشقيقة نحو القطبين في الطور:",
        options: ["التمهيدي", "الاستوائي", "الانفصالي", "النهائي"],
        answer: "الانفصالي"
    },
    {
        q: "تتكون الصفيحة الخلوية في الخلية النباتية في الطور:",
        options: ["التمهيدي", "الاستوائي", "الانفصالي", "النهائي"],
        answer: "النهائي"
    },
    {
        q: "تفرز الصفيحة الخلوية في الخلية النباتية من قبل:",
        options: ["الجسيم المركزي", "بروتوبلاست الخلية", "النوية", "خيوط المغزل"],
        answer: "بروتوبلاست الخلية"
    },
    {
        q: "ينقسم السايتوبلازم في الخلية الحيوانية بواسطة:",
        options: ["الصفيحة الخلوية", "التخصر", "الصفيحة الوسطى", "النجم"],
        answer: "التخصر"
    },
    {
        q: "كم يستغرق الطور التمهيدي في الخلايا البشرية؟",
        options: ["2–6 دقائق", "3–15 دقيقة", "30–60 دقيقة", "60–90 دقيقة"],
        answer: "30–60 دقيقة"
    },
    {
        q: "يصبح انقسام الخلية العصبية نادراً عند البلوغ بسبب:",
        options: ["صغر حجم النواة", "تخصص الخلايا العصبية بصورة نهائية", "غياب الجسيم المركزي", "كثرة الأوكسجين"],
        answer: "تخصص الخلايا العصبية بصورة نهائية"
    },
    {
        q: "تهدف عملية الانقسام الاختزالي إلى المحافظة على عدد ثابت من الكروموسومات خلال:",
        options: ["النمو فقط", "تعاقب الأجيال", "التئام الجروح", "التخمر"],
        answer: "تعاقب الأجيال"
    },
    {
        q: "تظهر الكروموسومات بشكل خيوط طويلة ونحيفة مفردة ذات تثخنات شبيهة بالفصوص أو الخرز في الدور:",
        options: ["القلادي (Leptotene)", "الازدواجي (Zygotene)", "التغلظي (Pachytene)", "الانفراجي (Diplotene)"],
        answer: "القلادي (Leptotene)"
    },
    {
        q: "يحدث الاقتران أو التشابك (Synapsis) ويتكون الثنائي (Bivalent) في الدور:",
        options: ["القلادي", "الازدواجي", "التغلظي", "الحركي"],
        answer: "الازدواجي"
    },
    {
        q: "يحدث التعابر (Crossing Over) بين الكروماتيدات غير الشقيقة في الدور:",
        options: ["القلادي", "الازدواجي", "التغلظي", "الانفراجي"],
        answer: "التغلظي"
    },
    {
        q: "تظهر نقاط الارتباط بين الكروماتيدات غير الشقيقة المسماة بالتصالبات (Chiasmata) في الدور:",
        options: ["الازدواجي", "التغلظي", "الانفراجي", "الحركي"],
        answer: "الانفراجي"
    },
    {
        q: "تتحرك مواقع التصالبات باتجاه نهايات الكروموسومات ويتناقص عددها في الدور:",
        options: ["القلادي", "التغلظي", "الانفراجي", "الحركي"],
        answer: "الحركي"
    },
    {
        q: "يتكون الرباعي (Tetrad) من:",
        options: ["كروماتيدين", "ثلاثة كروماتيدات", "أربعة كروماتيدات", "ستة كروماتيدات"],
        answer: "أربعة كروماتيدات"
    },
    {
        q: "تنفصل الكروموسومات المتماثلة عن بعضها في الطور:",
        options: ["الانفصالي الأول", "الانفصالي الثاني", "الاستوائي الأول", "النهائي الأول"],
        answer: "الانفصالي الأول"
    },
    {
        q: "تنفصل الكروماتيدات الشقيقة عن بعضها نتيجة انفصال الجزأين المركزيين في الطور:",
        options: ["الانفصالي الأول", "الانفصالي الثاني", "التمهيدي الثاني", "النهائي الأول"],
        answer: "الانفصالي الثاني"
    },
    {
        q: "المحصلة النهائية للانقسام الاختزالي هي تكوين:",
        options: ["خليتين ثنائيتي المجموعة الكروموسومية", "أربع خلايا ثنائية المجموعة الكروموسومية", "أربع خلايا أحادية المجموعة الكروموسومية", "خليتين أحاديتي المجموعة الكروموسومية"],
        answer: "أربع خلايا أحادية المجموعة الكروموسومية"
    },
    {
        q: "إذا كانت الخلية الجسمية للإنسان تحتوي على 46 كروموسوماً، فكم عدد الكروماتيدات الكلي في الدور التغلظي؟",
        options: ["23 كروماتيداً", "46 كروماتيداً", "92 كروماتيداً", "184 كروماتيداً"],
        answer: "92 كروماتيداً"
    },
    {
        q: "خلية تحتوي على 20 كروموسوماً في الحالة الثنائية؛ كم عدد الكروموسومات في كل خلية ناتجة بعد الانقسام الاختزالي؟",
        options: ["5 كروموسومات", "10 كروموسومات", "20 كروموسوماً", "40 كروموسوماً"],
        answer: "10 كروموسومات"
    },
    {
        q: "النسيج الذي يتميز بقدرة خلاياه على الانقسام المستمر ويوجد في أجزاء النبات ذات النشاط الانقسامي هو النسيج:",
        options: ["الأساس", "المرستيمي", "الوعائي", "البشرة"],
        answer: "المرستيمي"
    },
    {
        q: "النسيج المرستيمي المسؤول عن استطالة السلاميات وإعادة النمو السريع في الأوراق الناضجة هو:",
        options: ["القمي", "الجانبي", "البيني", "الأساس"],
        answer: "البيني"
    },
    {
        q: "يكون الكمبيوم الوعائي نسيجي الخشب واللحاء الثانويين، ويكون الكمبيوم الفليني نسيج البشرة المحيطة بفعل نشاط النسيج المرستيمي:",
        options: ["القمي", "الجانبي", "البيني", "الوعائي"],
        answer: "الجانبي"
    },
    {
        q: "يمثل النسيج الأساس كتلاً نسيجية داخلية في الجذور والسيقان والأوراق متمثلةً بـ:",
        options: ["الخشب واللحاء", "القشرة واللب والأشعة اللبية", "الخلايا الحارسة فقط", "الألياف والخلايا الصخرية فقط"],
        answer: "القشرة واللب والأشعة اللبية"
    },
    {
        q: "أي الأنسجة الآتية تكون خلاياه حية ورقيقة الجدران وتوجد بينها مسافات بينية؟",
        options: ["الكولنكيمي", "السكلرنكيمي", "البرنكيمي", "الخشب"],
        answer: "البرنكيمي"
    },
    {
        q: "الخلايا البرنكيمية المحتوية على بلاستيدات خضراء تسمى الخلايا:",
        options: ["الصخرية", "الكلورنكيمية", "المرافقة", "الحارسة"],
        answer: "الكلورنكيمية"
    },
    {
        q: "النسيج الذي تكون خلاياه حية ومتطاولة وجدرانها متغلظة بصورة غير منتظمة هو النسيج:",
        options: ["البرنكيمي", "الكولنكيمي", "السكلرنكيمي", "البشرة"],
        answer: "الكولنكيمي"
    },
    {
        q: "خلايا النسيج السكلرنكيمي ميتة ذات جدران متغلظة لاحتوائها على:",
        options: ["السليلوز فقط", "الخشبين أو اللجنين", "الكيوتين", "الفجوات العصارية الكبيرة"],
        answer: "الخشبين أو اللجنين"
    },
    {
        q: "توجد الخلايا الصخرية (الحجرية) بصورة واضحة في بعض الثمار مثل:",
        options: ["العنب", "الكمثرى", "التفاح", "البرتقال"],
        answer: "الكمثرى"
    },
    {
        q: "تتميز القصيبات عن أوعية الخشب بامتلاكها:",
        options: ["نهايات مدببة", "خلايا مرافقة", "بلاستيدات خضراء", "أنابيب منخلية"],
        answer: "نهايات مدببة"
    },
    {
        q: "أي مما يأتي لا يدخل ضمن مكونات نسيج اللحاء؟",
        options: ["الأنابيب المنخلية", "الخلايا المرافقة", "القصيبات", "ألياف اللحاء"],
        answer: "القصيبات"
    }
];

// متغيرات الحالة
let shuffledQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = {};
let timerInterval;
let timeRemaining = 40 * 60; // 40 دقيقة بالثواني
let examSubmitted = false;
let studentInfo = { name: "", group: "" };

const arabicLetters = ["أ", "ب", "ج", "د"];

// منع النقر بالزر الأيمن واختصارات النسخ أثناء الاختبار
document.addEventListener("contextmenu", e => e.preventDefault());
document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && ["c", "u", "s", "p", "a"].includes(e.key.toLowerCase())) {
        e.preventDefault();
    }
});

// خلط المصفوفة عشوائياً (Fisher-Yates Shuffle)
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// بدء الاختبار
document.getElementById("student-form").addEventListener("submit", function (e) {
    e.preventDefault();
    studentInfo.name = document.getElementById("student-name").value.trim();
    studentInfo.group = document.getElementById("student-group").value.trim();

    if (!studentInfo.name || !studentInfo.group) return;

    // تجهيز الأسئلة بترتيب عشوائي وخيارات عشوائية
    shuffledQuestions = shuffleArray(questionsBank).map(item => ({
        q: item.q,
        options: shuffleArray(item.options),
        answer: item.answer
    }));

    document.getElementById("display-student-info").textContent = `الطالب: ${studentInfo.name} | ${studentInfo.group}`;
    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");

    buildPalette();
    renderQuestion();
    startTimer();
});

// المؤقت الزمني (40 دقيقة)
function startTimer() {
    const timerEl = document.getElementById("timer");
    timerInterval = setInterval(() => {
        timeRemaining--;
        const minutes = Math.floor(timeRemaining / 60);
        const seconds = timeRemaining % 60;
        timerEl.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            alert("انتهى الوقت المخصص للاختبار! سيتم تسليم إجاباتك تلقائياً.");
            finishExam();
        }
    }, 1000);
}

// بناء لوحة التنقل السريع
function buildPalette() {
    const paletteGrid = document.getElementById("palette-grid");
    paletteGrid.innerHTML = "";
    for (let i = 0; i < shuffledQuestions.length; i++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "palette-btn";
        btn.textContent = i + 1;
        btn.addEventListener("click", () => {
            currentQuestionIndex = i;
            renderQuestion();
        });
        paletteGrid.appendChild(btn);
    }
}

// تحديث حالة لوحة التنقل وشريط التقدم
function updateUIState() {
    const total = shuffledQuestions.length;
    const answeredCount = Object.keys(userAnswers).length;

    document.getElementById("current-q-num").textContent = currentQuestionIndex + 1;
    document.getElementById("answered-count").textContent = `تمت الإجابة على: ${answeredCount} / ${total}`;
    document.getElementById("progress-fill").style.width = `${((currentQuestionIndex + 1) / total) * 100}%`;

    document.getElementById("prev-btn").disabled = currentQuestionIndex === 0;

    if (currentQuestionIndex === total - 1) {
        document.getElementById("next-btn").classList.add("hidden");
        document.getElementById("submit-btn").classList.remove("hidden");
    } else {
        document.getElementById("next-btn").classList.remove("hidden");
        document.getElementById("submit-btn").classList.add("hidden");
    }

    const paletteBtns = document.querySelectorAll(".palette-btn");
    paletteBtns.forEach((btn, idx) => {
        btn.classList.remove("current", "answered");
        if (userAnswers[idx] !== undefined) {
            btn.classList.add("answered");
        }
        if (idx === currentQuestionIndex) {
            btn.classList.add("current");
        }
    });
}

// عرض السؤال الحالي
function renderQuestion() {
    const currentQ = shuffledQuestions[currentQuestionIndex];
    document.getElementById("question-text").textContent = `${currentQuestionIndex + 1}. ${currentQ.q}`;

    const optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = "";

    currentQ.options.forEach((optText, idx) => {
        const optionDiv = document.createElement("div");
        optionDiv.className = "option-item";
        if (userAnswers[currentQuestionIndex] === optText) {
            optionDiv.classList.add("selected");
        }

        optionDiv.innerHTML = `
            <span class="option-prefix">${arabicLetters[idx]}</span>
            <span>${optText}</span>
        `;

        optionDiv.addEventListener("click", () => {
            userAnswers[currentQuestionIndex] = optText;
            renderQuestion();
        });

        optionsContainer.appendChild(optionDiv);
    });

    updateUIState();
}

// أزرار التنقل
document.getElementById("prev-btn").addEventListener("click", () => {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuestion();
    }
});

document.getElementById("next-btn").addEventListener("click", () => {
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
    }
});

document.getElementById("submit-btn").addEventListener("click", () => {
    const answeredCount = Object.keys(userAnswers).length;
    const unanswered = shuffledQuestions.length - answeredCount;
    const confirmMsg = unanswered > 0
        ? `لديك ${unanswered} سؤالاً لم تُجب عنه بعد. هل أنت متأكد من تسليم الاختبار؟`
        : "هل أنت متأكد من إنهاء الاختبار وتسليم الإجابات؟";

    if (confirm(confirmMsg)) {
        finishExam();
    }
});

// إنهاء الاختبار وحساب الدرجة (كل نقطة 0.2 من 10)
function finishExam() {
    if (examSubmitted) return;
    examSubmitted = true;
    clearInterval(timerInterval);

    let correctCount = 0;
    const reviewContainer = document.getElementById("review-container");
    reviewContainer.innerHTML = "";

    shuffledQuestions.forEach((item, index) => {
        const selected = userAnswers[index];
        const isCorrect = selected === item.answer;
        if (isCorrect) correctCount++;

        const reviewDiv = document.createElement("div");
        reviewDiv.className = `review-item ${isCorrect ? "correct" : "wrong"}`;
        reviewDiv.innerHTML = `
            <div class="review-q">${index + 1}. ${item.q}</div>
            <div class="review-ans">
                إجابتك: <strong>${selected ? selected : "لم تتم الإجابة"}</strong>
                ${!isCorrect ? `<br>الإجابة الصحيحة: <strong class="text-success">${item.answer}</strong>` : " ✅"}
            </div>
        `;
        reviewContainer.appendChild(reviewDiv);
    });

    const totalQuestions = shuffledQuestions.length;
    const finalScore = (correctCount * 0.2).toFixed(1);
    const percentage = Math.round((correctCount / totalQuestions) * 100);

    document.getElementById("result-student-details").textContent = `الطالب: ${studentInfo.name} | ${studentInfo.group}`;
    document.getElementById("final-score").textContent = finalScore;
    document.getElementById("correct-count").textContent = correctCount;
    document.getElementById("wrong-count").textContent = totalQuestions - correctCount;
    document.getElementById("percentage-score").textContent = `${percentage}%`;

    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
}