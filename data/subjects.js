/* ============================================================
   ملف المحتوى — كل المنهج في ملف واحد
   ============================================================
   كل مادة: { id, name, icon, doc, note, los: [...] }
   كل LO:   { id, code, week, title, outcome, subCodes[], concepts[], skills[],
              essentialQuestion, summary[], note, questions:{easy,medium,hard} }
   كل سؤال: { q, answer, hint }

   - id ثابت ومربوط بيه التقدم، متغيّرش.
   - اكتب المعادلات والأرقام جوه [[ ]] عشان تتكتب من الشمال لليمين صح.
   - الملف مكتوب JSON جوه سطر window.STUDY_DATA = ... عشان يفتح من غير سيرفر.
   ============================================================ */
window.STUDY_DATA = {
  "meta": {
    "student": "مازن",
    "grade": "الصف الحادي عشر",
    "term": "الترم الأول",
    "sourceNote": "المحتوى مستخرج من ملفات الـ LO الرسمية للمواد الستة (Term 1). الكود والعنوان والأسبوع والمفاهيم والمهارات والسؤال الكبير منقولة من المستند، والملخصات والأسئلة مكتوبة على أساسها."
  },
  "subjects": [
    {
      "id": "chem",
      "name": "الكيمياء",
      "icon": "flask",
      "doc": "Chemistry: Grade 2, Semester 1 — Change, Equilibrium and Cycles",
      "los": [
        {
          "id": "chem-2-01",
          "code": "CH.2.01",
          "week": "Week 01 - Week 02",
          "title": "تنقية إمداد المياه",
          "outcome": "Outline the purification of the water supply. Describe two different processes whereby sea water can be converted into drinkable water.",
          "concepts": [
            "Solutions and aqueous solutions",
            "Solubility of salts (temperature impact) and solubility curves",
            "Quantitative analysis: ppm, molarity, molality, normality, mole fraction, mass percentage, TDS",
            "The different ion percentages which the human body needs daily",
            "Resins; EDTA (including ion exchange); electrodialysis; reverse osmosis",
            "Dissolved oxygen (DO); qualitative analysis"
          ],
          "skills": [
            "Use simple distillation to separate soluble salt; use filtration to separate insoluble salt",
            "Use carbon to remove tastes and colors",
            "Calculate rates of chlorination to disinfect the water",
            "Compare between chemical, biological and physical treatment",
            "Determine the concentration of solutes by different methods",
            "Compare between qualitative and quantitative analysis",
            "Use analytical equipment correctly and interpret the analytical data"
          ],
          "essentialQuestion": "How can you get pure drinkable water?",
          "summary": [
            "الماء الصالح للشرب بيتنقى على مراحل: إزالة العوالق بالترسيب والفلترة، بعدين الكربون النشط لطعم ولون وروائح، وبعدها التطهير بالكلور بتركيز محسوب.",
            "تحلية مياه البحر بتتعمل بطريقتين أساسيتين: التقطير (تبخير وتكثيف) أو الترشيح العكسي (reverse osmosis) اللي بيدفع الماء عبر غشاء يمنع الأملاح، وفيه كمان electrodialysis وتبادل أيوني بالراتنجات.",
            "التركيز بيتقاس بوحدات مختلفة: ppm و TDS للملوحة، ومولارية/molality/normality/mole fraction/mass % في التحليل الكمي للمحاليل.",
            "التحليل النوعي (qualitative) بيقول إيه الموجود، والكمي (quantitative) بيقول كام — وكل واحد له أدواته."
          ],
          "questions": {
            "easy": [
              {
                "q": "إيه الفرق بين الفلترة والتبخير في تنقية الماء، وكل واحد بيشيل إيه؟",
                "answer": "الفلترة بتشيل المواد الصلبة غير الذائبة. التبخير (التقطير) بيشيل الأملاح الذائبة، لأن الماء بيتبخر ويسيب الملح ورا.",
                "hint": "واحد بيشتغل على العوالق، والتاني على الأملاح الذائبة.",
                "options": [
                  "الفلترة بتشيل المواد غير الذائبة، والتبخير بيشيل الأملاح الذائبة",
                  "الفلترة بتشيل الأملاح الذائبة، والتبخير بيشيل العوالق",
                  "الاتنين بيشيلوا الميكروبات بس",
                  "الفلترة للغازات والتبخير للسوائل"
                ],
                "correct": 0
              }
            ],
            "medium": [
              {
                "q": "عينة ماء TDS بتاعها [[350 ppm]]. عايز تحولها لـ mass percentage. اشرح الخطوات.",
                "answer": "[[ppm]] معناها جزء من المليون بالكتلة، يعني [[1 ppm = 0.0001%]]. إذن [[350 ppm = 0.035%]] كتلة/كتلة. الخطوة: اقسم على [[10000]].",
                "hint": "1% = 10,000 ppm.",
                "accept": [
                  "0.035",
                  "0.035%",
                  "0.035 %"
                ]
              }
            ],
            "hard": [
              {
                "q": "قارن بين التقطير والترشيح العكسي لتحلية مياه البحر من ناحية الطاقة والمخلفات، وقول إمتى تختار كل واحد.",
                "answer": "التقطير بيستهلك طاقة حرارية عالية جدًا وبيعمل مخلفات مركزة، لكنه بيدي ماء نقي جدًا ومش بيتأثر بالملوثات العضوية. الترشيح العكسي أقل طاقة بكتير لكنه محتاج ضغط عالي وصيانة أغشية وتخلص من المحلول الملحي المركز. عمليًا RO بيتفضل في محطات التحلية الكبيرة، والتقطير بيظهر لما تكون فيه طاقة حرارية رخيصة متاحة.",
                "hint": "فكر في الطاقة، الأغشية، والمحلول الملحي الراجع."
              }
            ]
          }
        },
        {
          "id": "chem-2-02",
          "code": "CH.2.02",
          "week": "Week 03 - Week 04",
          "title": "الماء كمذيب، والمواد الذائبة فيه",
          "outcome": "Demonstrate that water is a good solvent, that it contains different varieties of dissolved substances, and identify environmental sources and the effect on water purity.",
          "concepts": [
            "Water in the environment: properties and types",
            "Measuring density, conductivity, pH, boiling points",
            "Effect of solutes on physical properties",
            "Colligative properties: elevation in B.P., depression in F.P., osmotic pressure"
          ],
          "skills": [
            "Identify naturally occurring dissolved and suspended materials in water sources (mineral salts, oxygen, organic matter)",
            "Describe pollutants, their origins and the chemical interactions that make them harmful (metal compounds, sewage, nitrates and phosphates from fertilizers and detergents, harmful microbes)",
            "Develop a chemical explanation for the role of beneficial chemicals in water (e.g. oxygen and mineral salts for aquatic life)"
          ],
          "essentialQuestion": "Why do we add ethylene glycol to water in car's radiator?",
          "summary": [
            "الماء مذيب قوي بسبب قطبيته، فبيذيب أملاح معدنية وأكسجين ومادة عضوية، وده اللي بيخلي تنقيته تحدي.",
            "المواد الذائبة بتغيّر الخواص الفيزيائية: الكثافة والتوصيل الكهربي و pH ودرجة الغليان — وده اللي بنقيس بيه جودة الماء.",
            "الخواص الجامعة (colligative) بتعتمد على عدد الجزيئات مش نوعها: رفع درجة الغليان، خفض درجة التجمد، والضغط الأسموزي. ده سبب إضافة ethylene glycol لرادياتير العربية.",
            "ملوثات الماء ليها مصادر مختلفة: معادن ثقيلة، صرف صحي، نترات وفوسفات من الأسمدة والمنظفات، وميكروبات — وكلها بتتفاعل كيميائيًا وبتضر."
          ],
          "questions": {
            "easy": [
              {
                "q": "ليه بنضيف ethylene glycol لماء رادياتير العربية؟",
                "answer": "لأنه بيخفض درجة تجمد الماء (depression in F.P.) وبيرفع درجة غليانه (elevation in B.P.)، فالماء بيفضل سائل في الحر والبرد.",
                "hint": "فكر في الخواص الجامعة.",
                "options": [
                  "لأنه بيخفض درجة تجمد الماء وبيرفع درجة غليانه",
                  "لأنه بيزود كثافة الماء",
                  "لأنه بيقلل ذوبانية الأملاح",
                  "لأنه بيمنع صدأ الحديد بس"
                ],
                "correct": 0
              }
            ],
            "medium": [
              {
                "q": "لو عايز تعرف إذا كانت عينة ماء فيها أملاح ذائبة ولا لأ، إيه قياسين تقدر تعملهم ويأكدوا؟",
                "answer": "قياس التوصيل الكهربي (conductivity) — بيزيد بوجود أيونات — وقياس درجة الغليان أو التجمد — بتتغير بسبب المواد الذائبة. ممكن كمان TDS.",
                "hint": "الأيونات بتوصل الكهربا."
              }
            ],
            "hard": [
              {
                "q": "شرح كيميائيًا ليه النترات والفوسفات من الأسمدة خطيرة على الماء حتى لو مش سامة مباشرة للإنسان؟",
                "answer": "النترات والفوسفات مغذيات للنبات والطحالب. زيادتها بتعمل eutrophication: نمو طحالب كثيف، وبعد موتها بكتيريا بتستهلك الأكسجين الذائب (DO) فينخفض، وده بيقتل الأسماك والكائنات المائية. النترات كمان بتتحول في الجسم لنيتريت وبتأثر على نقل الأكسجين في الدم.",
                "hint": "ابدأ من الأكسجين الذائب."
              }
            ]
          }
        },
        {
          "id": "chem-2-03",
          "code": "CH.2.03",
          "week": "Week 05 - Week 06",
          "title": "خواص الأحماض والقواعد وتحضير الأملاح",
          "outcome": "Describe characteristic properties of acids and bases and preparation of salts.",
          "concepts": [
            "Acids: nature of acids, acid strength, pH scale",
            "Polyprotic acid",
            "Bases",
            "Acid-base properties of salts",
            "Effect of structure on acid-base properties, including acid-base properties of oxides",
            "The Lewis acid-base model"
          ],
          "skills": [
            "Describe techniques used in preparation, separation and purification of salts (precipitation and titration, reactions of acids with metals, insoluble bases and insoluble carbonates)",
            "State the general rules of solubility for common salts (nitrates, chlorides, sulfates, carbonates, hydroxides, Group I cations, ammonium salts)",
            "Suggest a method of preparing a given salt from suitable starting materials",
            "Solve acid-base problems"
          ],
          "essentialQuestion": "How do acids, bases and salts affect our lives?",
          "summary": [
            "الحمض بيدي أيونات هيدروجين [[H⁺]] (بروتون)، والقاعدة بتستقبلها؛ وقوة الحمض بتتقاس بدرجة تفككه مش بتركيزه، و pH مقياس لوغاريتمي لتركيز [[H⁺]].",
            "الأملاح بتتحضر بتفاعل حمض مع فلز أو قاعدة غير ذائبة أو كربونات، أو بمعايرة (titration) أو ترسيب، وبعدها فصل وتنقية.",
            "قواعد الذوبان بتحدد لو الملح هيترسب ولا هيفضل ذائب: النترات وكل أملاح الصوديوم والبوتاسيوم والأمونيوم ذائبة، والكربونات والهيدروكسيدات غالبًا غير ذائبة.",
            "نموذج Lewis بيعرّف الحمض كمانح إلكترونات (acceptor) والقاعدة كمانح إلكترونات، وده بيوسع تعريف الأحماض لأكاسيد زي [[CO₂]] و [[SO₃]]."
          ],
          "questions": {
            "easy": [
              {
                "q": "إيه اللي بيحصل لـ pH لما نضيف قاعدة لمحلول حمضي؟",
                "answer": "الـ pH بيزيد (المحلول بيبقى أقل حمضية) لأن القاعدة بتقلل تركيز [[H⁺]] بالمعادلة [[H⁺ + OH⁻ → H₂O]].",
                "hint": "الـ pH والحموضة في اتجاهين متعاكسين.",
                "options": [
                  "الـ pH بيزيد والمحلول يبقى أقل حمضية",
                  "الـ pH بيقل والمحلول يبقى أكثر حمضية",
                  "الـ pH ثابت لأن الاتزان",
                  "الـ pH بيزيد وبعدين يرجع زي ما كان"
                ],
                "correct": 0
              }
            ],
            "medium": [
              {
                "q": "عايز تحضر ملح [[BaSO₄]]. إيه الطريقة المناسبة وليه مش هنستخدم تفاعل حمض مع فلز؟",
                "answer": "بنستخدم ترسيب: محلول باريوم ذائب (زي [[BaCl₂]]) + محلول كبريتات ذائب (زي [[Na₂SO₄]])، فيترسب [[BaSO₄]] ونفلتره ونغسله. مش بنستخدم فلز لأن الباريوم فلز نشط جدًا بيتفاعل مع الماء، وكمان مش هنقدر نتحكم في ناتج نضيف.",
                "hint": "قاعدة ذوبان الكبريتات: الباريوم غير ذائب."
              }
            ],
            "hard": [
              {
                "q": "اشرح ليه الحمض متعدد البروتون (polyprotic) زي [[H₃PO₄]] بيتفكك على مراحل، وليه [[Ka₁]] أكبر من [[Ka₂]] و [[Ka₃]]؟",
                "answer": "كل مرحلة تفكك بتشيل بروتون من أيون سالب أكتر، فالشحنة السالبة بتزيد والجذب للبروتون التالي بيقوى، فالتفكك بيصعب. كذلك الحجم والشحنة بيقللوا استقرار الأنيون الناتج. لذلك [[Ka₁ > Ka₂ > Ka₃]] وكل مرحلة بتبقى أضعف.",
                "hint": "فكر في الشحنة السالبة المتزايدة."
              }
            ]
          }
        },
        {
          "id": "chem-2-04",
          "code": "CH.2.04",
          "week": "Week 07 - Week 08",
          "title": "العوامل المؤثرة على سرعة التفاعل",
          "outcome": "Describe the effect of concentration, pressure, surface area, temperature and catalysis (including enzymes) on the rates of reactions and explain these effects in terms of collisions between reacting particles.",
          "concepts": [
            "Rate of chemical reaction",
            "Order",
            "Molecularity",
            "Law of mass action",
            "Determination of rate of reaction"
          ],
          "skills": [
            "Determine the rate of a chemical reaction by monitoring change of concentration of reactant or product",
            "Determine the rate by measuring the volume of gas evolved",
            "Determine the rate by measuring change in pH",
            "Determine the rate by measuring change of weight of the reactants"
          ],
          "essentialQuestion": "Why does food spoil outside the fridge on hot days?",
          "summary": [
            "سرعة التفاعل بتزيد بزيادة التركيز والضغط (للغازات) ومساحة السطح، وبرفع درجة الحرارة، وبوجود حفاز.",
            "التفسير في نظرية التصادم: التفاعل بيحصل لما الجزيئات تتصادم بطاقة كافية (activation energy) وباتجاه مناسب. أي عامل بيزود عدد التصادمات الفعّالة بيزود السرعة.",
            "قانون فعل الكتلة بيربط السرعة بتركيزات المتفاعلات: [[rate = k[A]^m[B]^n]]، والرتبة (order) بتتحدد تجريبيًا مش من المعادلة.",
            "سرعة التفاعل بنقيسها بمتابعة تغير التركيز أو حجم غاز متصاعد أو pH أو تغير الوزن."
          ],
          "questions": {
            "easy": [
              {
                "q": "ليه الأكل بيفسد أسرع في الصيف؟",
                "answer": "الحرارة العالية بتزود سرعة التفاعلات الكيميائية وتفاعلات الإنزيمات والبكتيريا، لأن عدد الجزيئات اللي عندها طاقة أكبر من طاقة التنشيط بيزيد.",
                "hint": "الحرارة والتصادمات.",
                "options": [
                  "الحرارة بتزود عدد الجزيئات اللي عندها طاقة أكبر من طاقة التنشيط",
                  "الحرارة بتقلل طاقة التنشيط نفسها",
                  "الحرارة بتزود تركيز المتفاعلات",
                  "الحرارة بتشتغل كحفاز"
                ],
                "correct": 0
              }
            ],
            "medium": [
              {
                "q": "مسحوق [[CaCO₃]] بيتفاعل مع حمض أسرع من قطعة [[CaCO₃]] بنفس الكتلة. فسّر.",
                "answer": "المسحوق مساحة سطحه أكبر بكتير، فعدد الجزيئات المعرضة للحمض في نفس اللحظة أكبر، وبالتالي عدد التصادمات الفعّالة بيزيد وسرعة التفاعل تزيد.",
                "hint": "مساحة السطح."
              }
            ],
            "hard": [
              {
                "q": "لو تجربة قياس السرعة بتتغير فيها درجة الحرارة، إزاي تصمم التجربة بحيث تقيس تأثير التركيز بس؟",
                "answer": "بثبّت كل المتغيرات التانية: نفس درجة الحرارة (حمام مائي أو ثرموستات)، نفس حجم المحلول ونفس كتلة المادة الصلبة ونفس مساحة سطحها، ونفس الحفاز. أغيّر تركيز مادة واحدة بس وأقيس السرعة الابتدائية عند نفس الزمن، وكرر كل تجربة مرتين على الأقل.",
                "hint": "متغير مستقل واحد بس."
              }
            ]
          }
        },
        {
          "id": "chem-2-05",
          "code": "CH.2.05",
          "week": "Week 09 - Week 10",
          "title": "الحفازات وطاقة التنشيط",
          "outcome": "Explain how catalysts (transition metals, nanoparticles, and biological enzymes) lower activation energy and increase reaction rates, and suggest a suitable method for investigating the effect of a given variable on reaction rate.",
          "concepts": [
            "Catalyst",
            "Activation energy",
            "Activated molecules",
            "Effects of different variables on the rate of chemical reaction"
          ],
          "skills": [
            "Interpret data obtained from experiments concerned with rate of reaction",
            "Suggest a suitable method for investigating the effect of a given variable on the rate of the reaction"
          ],
          "essentialQuestion": "How does the catalyst impact our life?",
          "summary": [
            "الحفاز بيقلل طاقة التنشيط عن طريق مسار تفاعل بديل، فعدد الجزيئات اللي تقدر تتفاعل بيزيد وسرعة التفاعل تزيد.",
            "الحفاز مش بيتستهلك في التفاعل ومش بيغيّر موضع الاتزان ولا قيمة ثابت الاتزان، بس بيوصل للاتزان أسرع.",
            "أنواع الحفازات: فلزات انتقالية (مثل [[Pt]] و [[Ni]])، جسيمات نانوية بمساحة سطح ضخمة، وإنزيمات بيولوجية عالية التخصص.",
            "لتجربة تأثير متغير على السرعة: نغيّر متغير واحد بس ونثبّت الباقي، ونقيس السرعة الابتدائية بنفس الطريقة في كل تجربة."
          ],
          "questions": {
            "easy": [
              {
                "q": "هل الحفاز بيزيد كمية الناتج النهائية؟ وضح.",
                "answer": "لأ. الحفاز بيقرّب النظام من الاتزان أسرع بس، لكن كمية الناتج عند الاتزان بتحددها الظروف (تركيزات، حرارة، ضغط) وثابت الاتزان.",
                "hint": "فرق بين السرعة والاتزان.",
                "options": [
                  "لأ، بيقرّب النظام من الاتزان أسرع بس",
                  "أيوه، بيزود كمية الناتج عند الاتزان",
                  "أيوه، بيغيّر قيمة ثابت الاتزان",
                  "لأ، بيقلل سرعة التفاعل"
                ],
                "correct": 0
              }
            ],
            "medium": [
              {
                "q": "إزاي تقيس تأثير مساحة سطح حفاز صلب على سرعة تفاعل؟",
                "answer": "أستخدم نفس الكتلة من الحفاز بأحجام حبيبات مختلفة (بودرة ناعمة، حبيبات، قطعة واحدة)، ونفس تركيز المتفاعلات ونفس الحرارة، وأقيس حجم الغاز المتصاعد كل [[10 ثواني]] وأرسم الحجم مع الزمن.",
                "hint": "نفس الكتلة، مساحة مختلفة."
              }
            ],
            "hard": [
              {
                "q": "منحنى طاقة لتفاعل: طاقة التنشيط الأمامية [[120 kJ/mol]] والخلفية [[60 kJ/mol]]. إيه نوع التفاعل الحراري؟ وإيه تأثير حفاز بيقلل طاقة التنشيط [[40 kJ/mol]]؟",
                "answer": "[[ΔH = 120 − 60 = +60 kJ/mol]] يعني تفاعل ماص للحرارة. الحفاز بيقلل طاقة التنشيط الأمامية والخلفية بنفس المقدار ([[80]] و [[20]])، فالاتزان مش بيتغير لكن الوصول ليه بيبقى أسرع.",
                "hint": "ΔH = Ea(f) − Ea(r)."
              }
            ]
          }
        },
        {
          "id": "chem-2-06",
          "code": "CH.2.06",
          "week": "Week 11 - Week 12",
          "title": "التفاعل العكسي والاتزان الديناميكي ومبدأ لوشاتلييه",
          "outcome": "Explain the meaning of reversible reaction, dynamic equilibrium, and state Le Châtelier's Principle. Apply these concepts to predict the change that will occur when a stress is applied to a system at equilibrium.",
          "concepts": [
            "Chemical equilibria; reversible reactions; dynamic equilibrium",
            "Factors affecting chemical equilibria",
            "Equilibrium graphing",
            "Equilibrium constants (Kc, Kp)",
            "The Haber process",
            "The Contact process"
          ],
          "skills": [
            "Illustrate and explain whether changes in concentration, pressure or temperature or the presence of a catalyst affect the value of the equilibrium constant",
            "Deduce expressions for equilibrium constants in terms of concentrations (Kc) and partial pressures (Kp)",
            "Calculate the values of equilibrium constants from appropriate data",
            "Calculate the quantities present at equilibrium, given appropriate data"
          ],
          "essentialQuestion": "How does equilibrium impact our daily life?",
          "summary": [
            "الاتزان الديناميكي: التفاعل الأمامي والعكسي بيحصلوا بنفس السرعة، فالتركيزات ثابتة لكن التفاعل مش واقف.",
            "مبدأ لوشاتلييه: لو أثّرنا على نظام في اتزان (تركيز، ضغط، حرارة)، النظام بيقاوم التغيير وبيتحرك في الاتجاه اللي يقلله.",
            "ثابت الاتزان [[Kc]] بيتغير بالحرارة بس؛ الضغط والتركيز والحفاز بيغيّروا الموضع مش قيمة K.",
            "تطبيقات صناعية: عملية هابر لتصنيع الأمونيا (حرارة وضغط عاليين وحفاز حديد) وعملية التلامس لحمض الكبريتيك."
          ],
          "questions": {
            "easy": [
              {
                "q": "لو زوّدنا تركيز المتفاعلات في نظام في اتزان، الاتزان بيتحرك فين؟",
                "answer": "ناحية النواتج (الاتجاه الأمامي) لتقليل الزيادة، فكمية النواتج بتزيد لحد اتزان جديد.",
                "hint": "النظام بيقاوم الزيادة.",
                "options": [
                  "ناحية النواتج لحد اتزان جديد",
                  "ناحية المتفاعلات",
                  "مش بيتحرك، بس K بتتغير",
                  "الاتزان بيتوقف"
                ],
                "correct": 0
              }
            ],
            "medium": [
              {
                "q": "للتفاعل [[N₂ + 3H₂ ⇌ 2NH₃]] (طارد للحرارة)، إيه الظروف اللي تزود الناتج؟",
                "answer": "ضغط عالي (بيقلل عدد المولات الغازية من 4 لـ 2)، وحرارة منخفضة (التفاعل طارد)، وزياادة تركيز المتفاعلات وسحب الأمونيا. الحفاز بيسرّع الوصول للاتزان بس. عمليًا بنستخدم حرارة متوسطة (~[[450°C]]) لأن الحرارة المنخفضة بطيئة جدًا.",
                "hint": "عدّ مولات الغاز على كل ناحية."
              }
            ],
            "hard": [
              {
                "q": "اكتب تعبير [[Kc]] للتفاعل [[2SO₂ + O₂ ⇌ 2SO₃]]، وقول إيه اللي يحصل لقيمة K لو رفعنا الضغط.",
                "answer": "[[Kc = [SO₃]² / ([SO₂]²[O₂])]]. رفع الضغط بيزود الناتج (ناحية مولات أقل) لكنه مش بيغيّر قيمة [[Kc]] نفسها، لأن K بتعتمد على درجة الحرارة بس.",
                "hint": "K ثابت عند حرارة ثابتة."
              }
            ]
          }
        },
        {
          "id": "chem-2-07",
          "code": "CH.2.07",
          "week": "Week 13 - Week 14",
          "title": "الأحماض الضعيفة والمحاليل المنظمة و Ksp",
          "outcome": "Explain qualitatively the extent of dissociation of strong and weak acids and bases. Use the common ion effect to explain buffers in terms of pH, Ka, pKa, Kw and Ksp. Calculate related quantities.",
          "concepts": [
            "Ionic equilibria",
            "Brønsted-Lowry theory of acids and bases",
            "Acid dissociation constants, Ka and the use of pKa",
            "The ionic product of water, Kw",
            "pH: choice of pH indicators",
            "Buffer solutions",
            "Solubility product, Ksp",
            "The common ion effect"
          ],
          "skills": [
            "Calculate [H⁺] and pH values for strong and weak acids and strong bases",
            "Explain the choice of suitable indicators for acid-base titrations",
            "Describe the changes in pH during acid-base titrations and explain them in terms of acid and base strengths",
            "Use equations to illustrate the common ion effect",
            "Explain how buffer solutions control pH, including the role of HCO₃⁻ in blood",
            "Calculate the pH of buffer solutions, given appropriate data",
            "Explain and illustrate the use of solubility product Ksp and calculate it from concentrations and vice versa"
          ],
          "essentialQuestion": "How could you analyze the data of water treatment?",
          "summary": [
            "الحمض القوي بيتفكك تمامًا، والضعيف بيتفكك جزئيًا وله ثابت تفكك [[Ka]] (و [[pKa = -log Ka]]). الماء نفسه له [[Kw = [H⁺][OH⁻] = 10⁻¹⁴]] عند [[25°C]].",
            "المحلول المنظم (buffer) بيتكون من حمض ضعيف مع ملحه أو قاعدة ضعيفة مع ملحها، وبيقاوم تغير الـ pH؛ في الدم [[H₂CO₃/HCO₃⁻]] هو المنظم الأساسي.",
            "تأثير الأيون المشترك (common ion) بيقلل ذوبانية الملح أو تفكك الحمض الضعيف؛ و [[Ksp]] بيوصف ذوبانية الأملاح قليلة الذوبان.",
            "اختيار الدليل (indicator) بيتوقف على مدى تغير pH عند نقطة التكافؤ، وده بيتأثر بقوة الحمض والقاعدة."
          ],
          "questions": {
            "easy": [
              {
                "q": "إيه معنى [[pH = 3]] بالنسبة لتركيز [[H⁺]]؟",
                "answer": "[[[H⁺] = 10⁻³ mol/L]]، يعني محلول حمضي.",
                "hint": "pH = −log[H⁺].",
                "accept": [
                  "10^-3",
                  "10⁻³",
                  "0.001",
                  "1e-3",
                  "10-3"
                ]
              }
            ],
            "medium": [
              {
                "q": "ليه بنضيف [[CH₃COONa]] مع [[CH₃COOH]] لعمل محلول منظم؟",
                "answer": "الملح بيدي أيون [[CH₃COO⁻]] المشترك، وده بيمنع تفكك الحمض الضعيف أكتر وبيخلق خزان أيونات: لو أضفنا حمض، الأنيونات بتعادله؛ ولو أضفنا قاعدة، الحمض الضعيف بيعادلها، فالـ pH بيتغير قليل جدًا.",
                "hint": "الأيون المشترك + زوج حمض/قاعدة."
              }
            ],
            "hard": [
              {
                "q": "ملح [[MX₂]] له [[Ksp = 1.8 × 10⁻⁶]]. احسب ذوبانيته بالمول/لتر.",
                "answer": "لو الذوبانية [[s]]: [[Ksp = (s)(2s)² = 4s³]]، إذن [[s³ = 1.8×10⁻⁶ ÷ 4 = 4.5×10⁻⁷]]، و [[s ≈ 7.7×10⁻³ mol/L]].",
                "hint": "كل مول بيدي مول M²⁺ و2 مول X⁻.",
                "accept": [
                  "7.7e-3",
                  "0.0077",
                  "7.7×10⁻³",
                  "7.7x10^-3",
                  "7.7"
                ]
              }
            ]
          }
        }
      ],
      "sample": false
    },
    {
      "id": "phys",
      "name": "الفيزياء",
      "icon": "atom",
      "doc": "Physics L.O. 1st Term Grade 11 — 2020",
      "note": "الملف ده هو اللي انت بعته، ومكتوب عليه 2020. فيه عنوانين مكررين (3 و4 Direct Current Circuits، و6 و7 Magnetic Fields & Forces)، ومفيش أكواد ولا أسابيع مطبوعة. راجعه على قائمة مدرستك.",
      "los": [
        {
          "id": "phys-1",
          "code": "LO 1",
          "title": "قانون الجذب العام",
          "outcome": "Determine the gravitational force between bodies, deduce the factors affecting gravitational field intensity, and calculate orbital and escape velocities of satellites.",
          "concepts": [
            "Newton's Law of Universal Gravitation",
            "Gravitation constant",
            "Gravitational field",
            "Field force",
            "Inverse square law",
            "Launching velocity of satellites",
            "Orbital velocity of satellites",
            "Escape velocity of a satellite"
          ],
          "skills": [
            "Determine the gravitational force between any two bodies, celestial or earthly",
            "Deduce the factors affecting the gravitational field intensity at a point",
            "Use universal gravitation to explain why g near Earth is 9.8 m/s²",
            "Calculate the ratio between the gravitational field strength on two different planets",
            "Calculate the escape velocity for different planets",
            "Calculate the orbital velocity of a satellite at a certain height",
            "Compare the free fall acceleration on Earth and on the Moon"
          ],
          "summary": [
            "قانون الجذب العام: [[F = G m₁m₂ / r²]]، والقوة بتتناسب عكسيًا مع مربع المسافة (inverse square law).",
            "شدة المجال الجاذبي [[g = GM / r²]]، وبتقل مع الارتفاع؛ و g على سطح الأرض [[9.8 m/s²]].",
            "سرعة المدار [[v = √(GM / r)]]، وسرعة الإفلات [[v_esc = √(2GM / R)]] — الإفلات أكبر من المدار بجزر 2.",
            "الأقمار الصناعية: سرعة الإطلاق لازم توصل لسرعة الإفلات عشان الجسم يخرج من مجال الأرض."
          ],
          "questions": {
            "easy": [
              {
                "q": "لو المسافة بين جسمين اتضاعفت، القوة الجاذبية بتبقى كام مرة؟",
                "answer": "ربع القوة، لأن القوة بتتناسب عكسيًا مع مربع المسافة [[F ∝ 1/r²]].",
                "hint": "مربع المسافة.",
                "options": [
                  "ربع القوة",
                  "نص القوة",
                  "ضعف القوة",
                  "أربع أضعاف القوة"
                ],
                "correct": 0
              }
            ],
            "medium": [
              {
                "q": "احسب نسبة [[g]] على كوكب كتلته [[4]] أضعاف الأرض ونصف قطره [[2]] أضعافها.",
                "answer": "[[g = GM/R²]]، إذن النسبة [[= 4 / 2² = 1]]. شدة المجال على الكوكب تساوي شدة المجال على الأرض.",
                "hint": "عوّض في النسبة مباشرة.",
                "accept": [
                  "1",
                  "1:1",
                  "متساويين",
                  "متساوية"
                ]
              }
            ],
            "hard": [
              {
                "q": "قمر صناعي بيدور على ارتفاع [[h]] فوق سطح الأرض. اشتق سرعة مداره وقارنها بسرعة قمر على ارتفاع أقل.",
                "answer": "[[v = √(GM / (R + h))]]. كل ما h يزيد، المقام يزيد، فالسرعة تقل. يعني القمر الأقرب بيدور أسرع وله زمن دورة أقل.",
                "hint": "نصف قطر المدار = R + h."
              }
            ]
          },
          "titleEn": "General Law Of Gravitation"
        },
        {
          "id": "phys-2",
          "code": "LO 2",
          "title": "المجالات والقوى الكهربية",
          "outcome": "Explain electrostatic attraction and repulsion with Coulomb's law, identify methods of electrification, and determine total force and field by vector addition.",
          "concepts": [
            "Static electricity",
            "Coulomb's Law",
            "Electric field and electric field intensity",
            "Conservation of electric charge",
            "Repulsion and attraction of electric charges",
            "Methods of electrification",
            "Electroscope",
            "Electric field lines",
            "Electric potential"
          ],
          "skills": [
            "Explain the repulsive and attractive force between two charges",
            "Explain methods of electrification",
            "Identify the type of accumulated electric charge on an object using an electroscope",
            "Compare electrostatic force between two objects to the gravitational force between them",
            "Determine direction of total electrostatic force on a charge using vector addition",
            "Determine direction of the total electric field at a point using vector addition",
            "Qualitatively describe the electric field near a dipole and draw field lines",
            "Determine where field-free regions exist near a charge distribution"
          ],
          "summary": [
            "قانون كولوم: [[F = k q₁q₂ / r²]] — قوة بين شحنتين، بتتناسب مع حاصل ضرب الشحنتين وعكسيًا مع مربع المسافة.",
            "شدة المجال الكهربي [[E = F/q = kQ/r²]]، واتجاهها ناحية الشحنة السالبة وبعيد عن الموجبة؛ خطوط المجال بتخرج من الموجب وتدخل في السالب.",
            "طرق الشحن: الدلك (friction)، التوصيل (conduction)، والتأثير (induction) — والإلكترونسكوب بيكشف نوع الشحنة.",
            "القوة الكهربية أقوى بكتير من الجاذبية بين جسيمين صغيرين، وكل واحدة بتخضع لقانون تربيعي عكسي."
          ],
          "questions": {
            "easy": [
              {
                "q": "شحنتين متساويتين في النوع: القوة بينهم إيه؟ ومختلفتين؟",
                "answer": "متساويتين في النوع: تنافر. مختلفتين: تجاذب.",
                "hint": "المتشابه بيتنافر.",
                "accept": [
                  "تنافر وتجاذب",
                  "تجاذب وتنافر"
                ]
              }
            ],
            "medium": [
              {
                "q": "إزاي الإلكترونسكوب يوضح إن جسم مشحون بشحنة سالبة؟",
                "answer": "لو قرّبت الجسم المشحون سالب من قرص الإلكترونسكوب، الإلكترونات بتتنافر لأسفل للورقتين، فبيتباعدوا. لو الجسم موجب، الإلكترونات بتنجذب لأعلى والورقتين بيقربوا من بعض.",
                "hint": "فكر في حركة الإلكترونات في الورقتين."
              }
            ],
            "hard": [
              {
                "q": "شحنتين متساويتين في المقدار ومختلفتين في النوع (dipole). هل فيه نقطة المجال الكلي فيها صفر؟ ولو الشحنتين متساويتين في النوع، فين؟",
                "answer": "في الـ dipole: بين الشحنتين المجالين في نفس الاتجاه، وبرّاهم الشحنة الأقرب مجالها أقوى، فمفيش نقطة مجالها صفر على الخط الواصل بينهم. لو الشحنتين متساويتين في النوع، النقطة المحايدة بتقع في النص بينهم لأن المجالين متساويين ومتعاكسين.",
                "hint": "ارسم اتجاه المجال من كل شحنة عند النقطة."
              }
            ]
          },
          "titleEn": "Electric Fields and Forces"
        },
        {
          "id": "phys-3",
          "code": "LO 3",
          "title": "دوائر التيار المستمر: التيار والمقاومة وقانون أوم",
          "outcome": "Explain conditions for continuous current flow, verify Ohm's law, and use terminal voltage–current graphs to find emf and internal resistance.",
          "concepts": [
            "Dynamic electricity",
            "Electric current and current density",
            "Potential difference and voltage",
            "Electrical resistors; resistivity and conductivity",
            "Electromotive force (emf); internal resistance; terminal voltage",
            "Ohm's law",
            "Ohmic vs. non-Ohmic materials"
          ],
          "skills": [
            "Explain the required conditions for continuous flow of electric charge",
            "Measure voltage, current intensity and ohmic resistance of a conductor",
            "Verify Ohm's law practically and measure V–I diagrams",
            "Use the graph between terminal voltage and current to find the emf of the cell and its internal resistance",
            "Solve DC circuit problems that require Ohm's law",
            "Differentiate between Ohmic and non-Ohmic materials",
            "Explain how length and cross-sectional area of a wire affect its resistance"
          ],
          "summary": [
            "التيار الكهربي هو معدل مرور الشحنة [[I = Q/t]]، وبيستمر لو فيه مصدر قوة دافعة ودائرة مقفولة.",
            "قانون أوم: [[V = IR]]، والمقاومة [[R = ρL/A]] — بتزيد بالطول وتقل بمساحة المقطع، و ρ خاصية للمادة.",
            "المصدر الحقيقي له مقاومة داخلية [[r]]، فالجهد الطرفي [[V = ε − Ir]]؛ من رسم V مع I بنستخرج ε (التقاطع) و r (الميل).",
            "المواد الأومية بيدي رسم V–I خط مستقيم، وغير الأومية (زي المصباح والدايود) لأ."
          ],
          "questions": {
            "easy": [
              {
                "q": "سلك طوله اتضاعف ومساحة مقطعه فضلت ثابتة. مقاومته بتبقى كام؟",
                "answer": "بتتضاعف، لأن [[R ∝ L]].",
                "hint": "R = ρL/A.",
                "accept": [
                  "تتضاعف",
                  "بتتضاعف",
                  "تزيد للضعف"
                ]
              }
            ],
            "medium": [
              {
                "q": "بطارية [[ε = 12 V]] و [[r = 2 Ω]] متصلة بمقاومة [[4 Ω]]. احسب التيار والجهد الطرفي.",
                "answer": "[[I = ε/(R+r) = 12/6 = 2 A]]، والجهد الطرفي [[V = ε − Ir = 12 − 4 = 8 V]].",
                "hint": "المقاومة الكلية R + r.",
                "accept": [
                  "2 A",
                  "2",
                  "8 V",
                  "8"
                ]
              }
            ],
            "hard": [
              {
                "q": "من رسم بياني للجهد الطرفي مع التيار: عند [[I = 0]] الجهد [[6 V]]، وعند [[I = 2 A]] الجهد [[4 V]]. إيه ε و r؟",
                "answer": "[[ε = 6 V]] (التقاطع مع محور الجهد عند تيار صفر). الميل [[= (4 − 6)/2 = −1 Ω]]، إذن المقاومة الداخلية [[r = 1 Ω]].",
                "hint": "V = ε − Ir معادلة خط مستقيم.",
                "accept": [
                  "6 V و 1 Ω",
                  "6,1",
                  "6 و 1"
                ]
              }
            ]
          },
          "titleEn": "Direct Current Circuits"
        },
        {
          "id": "phys-4",
          "code": "LO 4",
          "title": "توصيل المقاومات وقوانين كيرشوف",
          "outcome": "Determine net resistance of series and parallel combinations and analyze multi-loop DC circuits using Kirchhoff's laws.",
          "concepts": [
            "Connections of resistors (series and parallel)",
            "Kirchhoff's current law",
            "Kirchhoff's voltage law"
          ],
          "skills": [
            "Determine the net resistance of series and parallel combinations of resistors",
            "Analyze a DC circuit containing series and/or parallel resistors to predict current and voltage through all devices",
            "Design electric circuits to obtain the largest and the smallest total current from a power supply",
            "Use Kirchhoff's laws to solve for current and voltage in a multi-loop DC circuit"
          ],
          "summary": [
            "التوصيل على التوالي: المقاومة الكلية [[R = R₁ + R₂ + …]] والتيار ثابت في كل المقاومات.",
            "التوصيل على التوازي: [[1/R = 1/R₁ + 1/R₂ + …]] والجهد ثابت، والمقاومة الكلية أصغر من أصغر مقاومة.",
            "قانون كيرشوف للتيار: مجموع التيارات الداخلة لنقطة = الخارجة. وقانون الجهد: مجموع فروق الجهد في أي مسار مقفول = صفر.",
            "أكبر تيار من المصدر بياخده التوصيل على التوازي (مقاومة أقل)، وأقل تيار من التوصيل على التوالي."
          ],
          "questions": {
            "easy": [
              {
                "q": "مقاومتين [[6 Ω]] و [[3 Ω]] على التوازي. المقاومة الكلية؟",
                "answer": "[[1/R = 1/6 + 1/3 = 1/2]]، إذن [[R = 2 Ω]].",
                "hint": "أصغر من 3.",
                "accept": [
                  "2",
                  "2 Ω"
                ]
              }
            ],
            "medium": [
              {
                "q": "مقاومتين [[6 Ω]] و [[3 Ω]] على التوالي مع بطارية [[9 V]]. التيار؟ والجهد على كل مقاومة؟",
                "answer": "[[R = 9 Ω]]، [[I = 9/9 = 1 A]]. الجهد: [[6 V]] على 6 Ω و [[3 V]] على 3 Ω.",
                "hint": "التيار واحد في التوالي.",
                "accept": [
                  "1 A",
                  "1"
                ]
              }
            ],
            "hard": [
              {
                "q": "دائرة فيها مصدرين ومقاومتين (حلقة واحدة). اشرح إزاي قوانين كيرشوف تحل المسألة لما تيار مش عارفين اتجاهه.",
                "answer": "أفترض اتجاه عشوائي للتيار، وأطبّق قانون الجهد على الحلقة: [[Σε = ΣIR]]. لو الناتج بالسالب، الاتجاه الحقيقي عكس اللي افترضته. الطريقة صح في كل الحالات لأن الإشارات بتصحح الافتراض.",
                "hint": "الإشارة السالبة معناها اتجاه عكسي."
              }
            ]
          },
          "titleEn": "Direct Current Circuits"
        },
        {
          "id": "phys-5",
          "code": "LO 5",
          "title": "المكثفات والملفات",
          "outcome": "Explain charging and discharging of capacitors, capacitance in series and parallel, RC time constants, and energy stored in an electric field.",
          "concepts": [
            "Capacitor charging and discharging",
            "Energy storage",
            "Dielectric material",
            "Time constant",
            "Exponential charge/discharge",
            "Capacitance in series and parallel"
          ],
          "skills": [
            "Explain why capacitors in parallel add while capacitors in series add reciprocally",
            "Calculate charge and voltage across capacitors in DC circuits once equilibrium is reached",
            "Describe i and v characteristics of a capacitor in a DC circuit with respect to time",
            "Measure and predict time constants in simple RC circuits",
            "Calculate the energy stored in the electric field inside a fully charged capacitor"
          ],
          "summary": [
            "السعة [[C = Q/V]]، وبتزيد بمساحة الألواح وتقل بزيادة المسافة بينهم، والوسط العازل (dielectric) بيزودها.",
            "التوازي: [[C = C₁ + C₂]] (زي مساحة أكبر). التوالي: [[1/C = 1/C₁ + 1/C₂]] (زي مسافة أكبر).",
            "الشحن والتفريغ بيتابعوا دالة أسية، وثابت الزمن [[τ = RC]] بيحدد سرعة الشحن.",
            "الطاقة المخزنة [[E = ½CV² = ½QV]]."
          ],
          "questions": {
            "easy": [
              {
                "q": "مكثف [[C = 4 µF]] متصل بجهد [[10 V]]. الشحنة المخزنة؟",
                "answer": "[[Q = CV = 4×10⁻⁶ × 10 = 4×10⁻⁵ C]].",
                "hint": "Q = CV.",
                "accept": [
                  "4e-5",
                  "4×10^-5",
                  "4×10⁻⁵",
                  "0.00004"
                ]
              }
            ],
            "medium": [
              {
                "q": "ليه المكثفات على التوازي بتجمع مباشرة وعلى التوالي بالمعامل المقلوب؟",
                "answer": "التوازي: نفس الجهد على كل مكثف ومساحة الألواح الفعّالة بتزيد، فالسعة تجمع. التوالي: نفس الشحنة على كل مكثف والمسافة الفعّالة بين الألواح بتزيد، فالسعة تقل وبتتجمع مقلوبها.",
                "hint": "فكر في المساحة والمسافة."
              }
            ],
            "hard": [
              {
                "q": "دائرة RC فيها [[R = 10 kΩ]] و [[C = 100 µF]]. احسب ثابت الزمن، وقول نسبة الشحن بعد [[2τ]].",
                "answer": "[[τ = RC = 10⁴ × 10⁻⁴ = 1 s]]. بعد [[2τ]] الشحنة وصلت [[1 − e⁻² ≈ 86%]] من قيمتها النهائية.",
                "hint": "q = Q(1 − e^(−t/τ)).",
                "accept": [
                  "1",
                  "1 s"
                ]
              }
            ]
          },
          "titleEn": "Capacitors & Inductors"
        },
        {
          "id": "phys-6",
          "code": "LO 6",
          "title": "المجال المغناطيسي ومصادره",
          "outcome": "Draw magnetic field patterns, calculate field strength due to wires, loops and solenoids, and locate neutral points between parallel wires.",
          "concepts": [
            "Magnetic field: strength and direction",
            "Magnetic field lines",
            "Magnetic flux and magnetic flux density",
            "Magnetic domain",
            "Magnetic field due to a straight wire, a loop, a solenoid",
            "Rules to determine the direction of magnetic field (Ampere's rule)",
            "Polarity of a solenoid"
          ],
          "skills": [
            "Draw the field lines of two magnetic poles close to each other (similar and different)",
            "Draw field lines near current-carrying wires in various configurations",
            "Calculate field strength and direction at a normal distance from a straight current-carrying wire",
            "Calculate field strength and direction at the center of a current-carrying loop",
            "Calculate the magnetic field intensity at a point on the axis of a solenoid",
            "Determine the position of the neutral point near two long parallel wires"
          ],
          "summary": [
            "خطوط المجال المغناطيسي بتخرج من القطب الشمالي وتدخل في الجنوبي، وبتتقارب حيث المجال أقوى.",
            "المجال حول سلك مستقيم [[B = µ₀I / (2πr)]]، وفي مركز حلقة [[B = µ₀I / 2R]]، وجوه solenoid [[B = µ₀nI]].",
            "اتجاه المجال بيتحدد بقاعدة اليد اليمنى (Ampere's rule): الإبهام مع التيار والأصابع بتلف في اتجاه المجال.",
            "النقطة المحايدة بين سلكين متوازيين هي النقطة اللي فيها المجال الكلي صفر، ومكانها بيتوقف على اتجاه وقيمة التيارين."
          ],
          "questions": {
            "easy": [
              {
                "q": "إيه شكل خطوط المجال المغناطيسي حول سلك مستقيم حامل للتيار؟",
                "answer": "دوائر متمركزة حول السلك، في مستوى عمودي عليه، واتجاهها بقاعدة اليد اليمنى.",
                "hint": "دوائر مش خطوط مستقيمة.",
                "options": [
                  "دوائر متمركزة حول السلك في مستوى عمودي عليه",
                  "خطوط مستقيمة موازية للسلك",
                  "خطوط بتخرج من القطب الشمالي للأرض",
                  "دوائر في مستوى موازي للسلك"
                ],
                "correct": 0
              }
            ],
            "medium": [
              {
                "q": "لو التيار في سلك مستقيم اتضاعف والمسافة من السلك اتضاعفت، المجال بيتغير إزاي؟",
                "answer": "[[B ∝ I/r]]، فالبسط والمقام اتضاعفوا، إذن المجال بيفضل زي ما هو.",
                "hint": "B = µ₀I/2πr.",
                "accept": [
                  "زي ما هو",
                  "ما يتغيرش",
                  "ثابت"
                ]
              }
            ],
            "hard": [
              {
                "q": "سلكين متوازيين بتيارين في نفس الاتجاه. فين النقطة المحايدة؟",
                "answer": "بين السلكين، أقرب للسلك الأقل تيارًا، لأن المجالين في المنطقة دي متضادين في الاتجاه. عندها [[µ₀I₁/(2πx) = µ₀I₂/(2π(d−x))]]، فنحل لـ x.",
                "hint": "المجالان لازم يتساووا في المقدار ويتعاكسوا في الاتجاه."
              }
            ]
          },
          "titleEn": "Magnetic Fields & Forces"
        },
        {
          "id": "phys-7",
          "code": "LO 7",
          "title": "القوة المغناطيسية على الشحنات والتيار",
          "outcome": "Determine magnetic force direction on moving charges and current-carrying wires, explain torque on a loop and how motors and galvanometer-based meters work.",
          "concepts": [
            "Force on a moving charge in a magnetic field",
            "Force on a current-carrying wire in a magnetic field",
            "Magnetic torque and motors",
            "Measuring devices: sensitive galvanometer, ammeter, voltmeter, ohmmeter"
          ],
          "skills": [
            "Determine the direction of magnetic force on charges moving in constant magnetic fields",
            "Determine the direction of magnetic force on a current-carrying wire in a constant magnetic field",
            "Explain the torque that exists on a current-carrying loop in a magnetic field",
            "Explain how an electrical motor works",
            "Explain how a galvanometer works and how to convert it into an ammeter or a voltmeter"
          ],
          "summary": [
            "القوة على شحنة متحركة [[F = qvB sinθ]]، واتجاهها بقاعدة اليد اليمنى وعمودية على السرعة والمجال.",
            "القوة على سلك حامل للتيار [[F = BIL sinθ]]، والعزم على ملف [[τ = N B I A sinθ]] — وده أساس الموتور.",
            "الموتور بيحول الطاقة الكهربية لحركة دورانية بفضل العزم على الملف في المجال المغناطيسي.",
            "الجلفانومتر بيتحول لأميتر بمقاومة صغيرة على التوازي (shunt)، وللفولتميتر بمقاومة كبيرة على التوالي."
          ],
          "questions": {
            "easy": [
              {
                "q": "شحنة بتتحرك موازية لخطوط المجال المغناطيسي. القوة المؤثرة عليها؟",
                "answer": "صفر، لأن [[F = qvB sinθ]] و [[sin 0 = 0]].",
                "hint": "الزاوية بين v و B.",
                "options": [
                  "صفر لأن الشحنة بتتحرك موازية للمجال",
                  "أكبر ما يمكن لأن الزاوية صفر",
                  "قوة ثابتة في اتجاه الحركة",
                  "قوة في اتجاه المجال بس"
                ],
                "correct": 0
              }
            ],
            "medium": [
              {
                "q": "إزاي تحول جلفانومتر لمقياس فولتميتر؟",
                "answer": "بتوصل مقاومة كبيرة على التوالي مع الجلفانومتر، عشان معظم الجهد يقع عليها والتيار يفضل صغير.",
                "hint": "توالي = مقاومة كبيرة."
              }
            ],
            "hard": [
              {
                "q": "اشرح ليه العزم على ملف في مجال مغناطيسي بيعتمد على الزاوية، وإمتى بيبقى أكبر؟",
                "answer": "[[τ = N B I A sinθ]]، والزاوية هي بين العمودي على مستوى الملف والمجال. العزم أكبر لما [[θ = 90°]] (مستوى الملف موازي للمجال) وبيبقى صفر لما [[θ = 0]] (مستوى الملف عمودي على المجال). في الموتور الـ commutator بيقلب التيار عشان العزم يفضل في نفس الاتجاه.",
                "hint": "sinθ بتوصل 1 عند 90°."
              }
            ]
          },
          "titleEn": "Magnetic Fields & Forces"
        }
      ],
      "sample": false
    },
    {
      "id": "math",
      "name": "الرياضيات",
      "icon": "graph",
      "doc": "Math: Grade 2, Semester 1 — Modeling with Functions",
      "los": [
        {
          "id": "math-2-01",
          "code": "MA.2.01",
          "title": "نمذجة الدوال: كثيرات الحدود والقيمة المطلقة",
          "note": "الملف مش مطبوع فيه كود ولا أسابيع للـ LO الأول؛ الكود مُستنتج من تسلسل الأكواد (اللي بعده MA.2.02).",
          "outcome": "Create, interpret and analyze polynomial and absolute value functions that model real-world situations.",
          "concepts": [
            "Polynomial",
            "Absolute value",
            "Inverse of a function",
            "Algebraic function",
            "Operations with polynomials",
            "Roots of polynomial equations",
            "Polynomial curve",
            "Polynomial functions and degree of the function",
            "Attributes of a graph: turning points, symmetry, even/odd"
          ],
          "skills": [
            "Reveal and explain different properties of the algebraic function and its graph",
            "Model real-world situations using polynomial and absolute value functions",
            "Perform operations with polynomials",
            "Find the roots of polynomial equations algebraically",
            "Construct a polynomial curve through specific points on a horizontal line",
            "Understand how the degree of the function determines the attributes of a graph",
            "Find the inverse graphically and algebraically",
            "Identify and use the reciprocal function and the absolute value function",
            "Use multiplicity, the remainder theorem, the factor theorem, the intermediate value theorem, the fundamental theorem of algebra and Descartes' rule of signs"
          ],
          "essentialQuestion": "Why is modeling an indispensable tool? Why do we represent phenomena in multiple ways?",
          "summary": [
            "دالة كثيرة الحدود شكلها [[f(x) = aₙxⁿ + … + a₁x + a₀]]، ودرجتها [[n]] هي أعلى أس؛ الدرجة بتحدد شكل الرسم وعدد الجذور الممكنة.",
            "خصائص الرسم: نقاط الانعطاف (turning points) عددها على الأكثر [[n − 1]]، والتماثل، وسلوك الأطراف (even/odd) بيتبعوا الدرجة ومعاملها الرئيسي.",
            "دالة القيمة المطلقة [[f(x) = |x|]] شكلها V، ولها تطبيقات في المسافات والانحرافات؛ ومعكوس الدالة ممكن يتلاقى جبريًا أو بيانيًا (انعكاس حول [[y = x]]).",
            "أدوات الجذور: نظرية الباقي، نظرية العامل، نظرية القيمة المتوسطة، النظرية الأساسية للجبر، وقاعدة ديكارت للإشارات."
          ],
          "questions": {
            "easy": [
              {
                "q": "إيه درجة الدالة [[f(x) = 3x⁴ − 2x + 7]]؟ وكام جذر ممكن يكون لها؟",
                "answer": "الدرجة [[4]]، فممكن يكون لها [[4]] جذور (حقيقية أو مركبة) على الأكثر.",
                "hint": "أعلى أس = عدد الجذور الأقصى.",
                "accept": [
                  "4"
                ]
              }
            ],
            "medium": [
              {
                "q": "أوجد باقي قسمة [[x³ − 2x + 4]] على [[x − 2]].",
                "answer": "بنظرية الباقي: [[f(2) = 8 − 4 + 4 = 8]]. الباقي [[8]].",
                "hint": "عوّض x = 2.",
                "accept": [
                  "8"
                ]
              }
            ],
            "hard": [
              {
                "q": "دالة كثيرة حدود درجتها [[3]] ومعاملها الرئيسي موجب، وليها جذرين حقيقيين. إيه شكل الرسم وسلوك الأطراف؟",
                "answer": "درجة فردية ومعامل موجب: الرسم بيطلع لـ [[+∞]] عند [[x → +∞]] و [[−∞]] عند [[x → −∞]]. عدد الجذور الحقيقية فردي عادةً (1 أو 3) لكن الجذر المكرر بيخلي العدد زوجي (2 هنا)، وفيه نقطة انعطاف واحدة على الأكثر.",
                "hint": "الدرجة الفردية معناها طرفين في اتجاهين مختلفين."
              }
            ]
          },
          "titleEn": "Modeling with Functions: Polynomial and Absolute Value Functions"
        },
        {
          "id": "math-2-02",
          "code": "MA.2.02",
          "week": "Week 05 - Week 06",
          "title": "الدوال النسبية",
          "outcome": "Create, interpret and analyze rational functions that model real-world situations.",
          "concepts": [
            "Rational polynomial expressions",
            "Sketching rational functions",
            "Vertical asymptotes of rational functions",
            "Horizontal asymptotes of rational functions",
            "Oblique (slant) asymptote"
          ],
          "skills": [
            "Reveal and explain different properties of the algebraic function and its graph",
            "Model real-world situations using rational functions",
            "Factor and simplify rational polynomial expressions completely and describe the process",
            "Describe and sketch rational functions, their zeros and their asymptotes"
          ],
          "essentialQuestion": "Why is modeling an indispensable tool? Why do we represent phenomena in multiple ways?",
          "summary": [
            "الدالة النسبية هي نسبة بين كثيرتي حدود؛ مجالها كل الأعداد ما عدا أصفار المقام.",
            "المقارب الرأسي (vertical asymptote) بيظهر عند أصفار المقام اللي مش بتتشال بالاختصار، والمقارب الأفقي بيتحدد بمقارنة درجة البسط والمقام.",
            "لو درجة البسط أكبر من المقام بواحد، بيظهر مقارب مائل (oblique) بالقسمة المطولة.",
            "التبسيط بيشيل العوامل المشتركة، ولو العامل اتشال من المقام بتظهر فتحة (hole) مش مقارب."
          ],
          "questions": {
            "easy": [
              {
                "q": "إيه مجال الدالة [[f(x) = 1/(x − 3)]]؟",
                "answer": "كل الأعداد الحقيقية ما عدا [[x = 3]]، وعندها مقارب رأسي.",
                "hint": "المقام لا يساوي صفر.",
                "options": [
                  "كل الأعداد الحقيقية ما عدا 3",
                  "كل الأعداد الحقيقية",
                  "الأعداد الأكبر من 3",
                  "كل الأعداد ما عدا صفر"
                ],
                "correct": 0
              }
            ],
            "medium": [
              {
                "q": "أوجد المقارب الأفقي للدالة [[f(x) = (2x² + 1)/(x² − 4)]].",
                "answer": "الدرجتين متساويتين، فالمقارب الأفقي [[y = 2/1 = 2]].",
                "hint": "نسبة المعاملين الرئيسيين."
              }
            ],
            "hard": [
              {
                "q": "بسّط [[(x² − 9)/(x² + x − 12)]] وحدد المقاربات والفتحات.",
                "answer": "البسط [[(x−3)(x+3)]] والمقام [[(x+4)(x−3)]]، فبعد الاختصار [[f(x) = (x+3)/(x+4)]] مع شرط [[x ≠ 3]]. فيه فتحة عند [[x = 3]]، ومقارب رأسي عند [[x = −4]]، ومقارب أفقي [[y = 1]].",
                "hint": "اختصر الأول وبعدين شوف المقام."
              }
            ]
          },
          "titleEn": "Modeling with Functions: Rational Functions"
        },
        {
          "id": "math-2-03",
          "code": "MA.2.03",
          "week": "Week 07 - Week 10",
          "note": "مكتوب في المستند جانب الكود: (move to second semester).",
          "title": "التباديل والتوافيق ونظرية ذات الحدين",
          "outcome": "Represent, analyze and solve counting problems.",
          "concepts": [
            "Fundamental Counting Principle",
            "Permutations",
            "Combinations",
            "Factorials"
          ],
          "skills": [
            "Use the Fundamental Counting Principle to solve counting problems",
            "Use permutations to solve counting problems",
            "Solve counting problems where some elements are alike",
            "Solve counting problems in which order is not important",
            "Determine a combination of n objects taken r at a time",
            "Use factorials to count combinations"
          ],
          "essentialQuestion": "Is order really important? Why predict the future?",
          "summary": [
            "مبدأ العد الأساسي: لو عندك خيارات متتالية، عدد الطرق = حاصل ضرب عدد الخيارات في كل خطوة.",
            "التبديل [[nPr = n!/(n−r)!]] لما الترتيب مهم، والتوفيق [[nCr = n!/(r!(n−r)!)] ] لما الترتيب مش مهم.",
            "لو فيه عناصر متكررة، بنقسم على مضروب تكرار كل عنصر: [[n!/(n₁!n₂!…)]].",
            "السؤال الحاكم دايمًا: هل الترتيب بيفرق؟ لو أيوه تبديل، لو لأ توفيق."
          ],
          "questions": {
            "easy": [
              {
                "q": "كام طريقة ترتب بيها [[4]] كتب مختلفة على رف؟",
                "answer": "[[4! = 24]] طريقة.",
                "hint": "تبديل كامل.",
                "accept": [
                  "24"
                ]
              }
            ],
            "medium": [
              {
                "q": "كام طريقة تختار [[3]] طلاب من [[10]] لتكوين لجنة؟",
                "answer": "[[10C3 = 10!/(3!·7!) = 120]] طريقة.",
                "hint": "الترتيب مش مهم.",
                "accept": [
                  "120"
                ]
              }
            ],
            "hard": [
              {
                "q": "كام كلمة مختلفة ممكن تتكوّن من حروف كلمة [[LEVEL]]؟",
                "answer": "[[5!/(2!·2!) = 120/4 = 30]]، لأن حرف [[L]] متكرر مرتين و [[E]] متكرر مرتين.",
                "hint": "اقسم على مضروب تكرار كل حرف.",
                "accept": [
                  "30"
                ]
              }
            ]
          },
          "titleEn": "Permutations, Combinations and the Binomial Theorem"
        },
        {
          "id": "math-2-04",
          "code": "MA.2.04",
          "week": "Week 11 - Week 11",
          "note": "مكتوب في المستند جانب الكود: (move to second semester).",
          "title": "نظرية ذات الحدين",
          "outcome": "Know and apply the Binomial Theorem.",
          "concepts": [
            "Pascal's Triangle",
            "Binomial Theorem"
          ],
          "skills": [
            "Know and understand the binomial theorem and row sums (Pascal's Triangle)",
            "Explain the expansion of (x+y)^n in powers of x and y for a positive integer n"
          ],
          "essentialQuestion": "Is order really important? Why predict the future?",
          "summary": [
            "نظرية ذات الحدين: [[(x + y)ⁿ = Σ nCr x^(n−r) y^r]] من [[r = 0]] لـ [[n]].",
            "معاملات المفكوك هي صف [[n]] في مثلث باسكال، ومجموع كل صف = [[2ⁿ]].",
            "حدود المفكوك عددها [[n + 1]]، وأسس x بتنقص وأسس y بتزيد بمقدار واحد في كل حد.",
            "الحد العام [[T_(r+1) = nCr x^(n−r) y^r]] — بيفيد لإيجاد حد معين من غير فك الكل."
          ],
          "questions": {
            "easy": [
              {
                "q": "فك [[(x + 1)³]].",
                "answer": "[[x³ + 3x² + 3x + 1]].",
                "hint": "صف باسكال الثالث: 1 3 3 1."
              }
            ],
            "medium": [
              {
                "q": "إيه الحد الرابع في مفكوك [[(x + 2)⁵]]؟",
                "answer": "الحد الرابع [[r = 3]]: [[5C3 x² 2³ = 10 × 8 x² = 80x²]].",
                "hint": "T_(r+1) مع r = 3.",
                "accept": [
                  "80x^2",
                  "80x²",
                  "80 x²"
                ]
              }
            ],
            "hard": [
              {
                "q": "إيه مجموع معاملات مفكوك [[(2x − 1)⁶]]؟",
                "answer": "مجموع المعاملات = قيمة المفكوك عند [[x = 1]] = [[(2 − 1)⁶ = 1]].",
                "hint": "عوّض x = 1.",
                "accept": [
                  "1"
                ]
              }
            ]
          },
          "titleEn": "Binomial Theorem"
        },
        {
          "id": "math-2-05",
          "code": "MA.2.05",
          "week": "Week 12 - Week 14",
          "note": "مكتوب في المستند جانب الكود: (move to second semester).",
          "title": "الاحتمالات",
          "outcome": "Use rules of probability to solve problems and predict behavior.",
          "concepts": [
            "Probability",
            "Prediction",
            "Event",
            "Likelihoods",
            "Tree diagram",
            "Independent events",
            "Conditional probability",
            "Compound events probability",
            "Expected values"
          ],
          "skills": [
            "Explain probability as a numerical description between 0 and 1 of the likelihood of an event",
            "Interpret probability as a long-run relative frequency",
            "Draw tree diagrams to represent and solve counting problems",
            "Determine a set of possible outcomes",
            "Use the fundamental counting principle to solve problems",
            "Use the rules of probability to compute probabilities of compound events in a uniform probability model",
            "Calculate expected values and use them to solve problems (heritable traits and diseases)"
          ],
          "essentialQuestion": "What is fair? What is luck? What would the world be without risk?",
          "summary": [
            "الاحتمال رقم بين [[0]] و [[1]]: [[P = عدد النواتج المناسبة / عدد النواتج الكلية]] في النموذج المنتظم.",
            "الأحداث المستقلة: [[P(A و B) = P(A) × P(B)]]. الأحداث المتنافية: [[P(A أو B) = P(A) + P(B)]].",
            "الاحتمال الشرطي [[P(B|A)]] بيغيّر المقام لمجموعة النواتج الممكنة بعد وقوع A.",
            "القيمة المتوقعة = مجموع (كل ناتج × احتماله)، وبتستخدم في الوراثة وتقدير المخاطر."
          ],
          "questions": {
            "easy": [
              {
                "q": "احتمال ظهور رقم زوجي عند رمي حجر نرد؟",
                "answer": "[[3/6 = 1/2]]، لأن النواتج الزوجية [[2, 4, 6]].",
                "hint": "عد النواتج المناسبة.",
                "accept": [
                  "1/2",
                  "0.5",
                  "50%"
                ]
              }
            ],
            "medium": [
              {
                "q": "رميتين متتاليتين لعملة عادلة. إيه احتمال ظهور صورة في الاتنين؟",
                "answer": "الأحداث مستقلة: [[1/2 × 1/2 = 1/4]].",
                "hint": "اضرب الاحتمالات.",
                "accept": [
                  "1/4",
                  "0.25",
                  "25%"
                ]
              }
            ],
            "hard": [
              {
                "q": "أب وأم حاملين لصفة متنحية (Aa × Aa). إيه احتمال إن طفلين من ثلاثة يبقوا حاملين للصفة (Aa)؟",
                "answer": "احتمال Aa في الطفل = [[1/2]]. نستخدم ذات الحدين: [[3C2 (1/2)²(1/2)¹ = 3 × 1/8 = 3/8]].",
                "hint": "توزيع ذات الحدين على 3 أطفال.",
                "accept": [
                  "3/8",
                  "0.375"
                ]
              }
            ]
          },
          "titleEn": "Probability"
        }
      ],
      "sample": false
    },
    {
      "id": "mech",
      "name": "الميكانيكا",
      "icon": "gear",
      "doc": "Mechanics: Grade 2, Semester 1 — Change, Equilibrium and Cycles",
      "los": [
        {
          "id": "mech-2-01",
          "code": "ME.2.01",
          "week": "Week 01 - Week 04",
          "title": "نمذجة قوة الاحتكاك في مسائل نيوتن",
          "outcome": "Students will be able to model the force of friction when analyzing applied problems in Newtonian mechanics.",
          "concepts": [
            "Kinetic friction",
            "Static friction",
            "The normal force",
            "Free-body diagrams",
            "Angle of friction",
            "Coefficient of static friction"
          ],
          "skills": [
            "Model friction in free-body or other force diagrams",
            "Use an inclined-plane method to experimentally measure the coefficient of static and kinetic friction, and justify the derivation mathematically",
            "Use the coefficient of static friction to solve statics problems, e.g. the force needed to just start an object moving up or down an inclined plane, or an unknown coefficient given other forces"
          ],
          "essentialQuestion": "Why do we need the friction in our life?",
          "summary": [
            "الاحتكاك السكوني (static) بيمنع الحركة وبيقدر يوصل لأقصى قيمة [[f_s(max) = µ_s N]]، والحركي (kinetic) بيقاوم الحركة وقيمته [[f_k = µ_k N]] وأقل من السكوني.",
            "القوة العمودية [[N]] مش دايمًا [[mg]]: على سطح مائل [[N = mg cosθ]]، ولو فيه قوة مائلة بتغيّرها.",
            "زاوية الاحتكاك [[tan θ = µ]]، ودي بتتقاس عمليًا بميل السطح لحد ما الجسم يبدأ يتحرك.",
            "رسم الجسم الحر (free-body diagram) أساس الحل: كل القوى على الجسم في الاتجاهين الموازي والعمودي على السطح."
          ],
          "questions": {
            "easy": [
              {
                "q": "إيه الفرق بين الاحتكاك السكوني والحركي؟",
                "answer": "السكوني بيأثر على جسم ساكن وبيمنع بدء الحركة وبيقدر يزيد لحد قيمة عظمى [[µ_s N]]. الحركي بيأثر على جسم بيتحرك بالفعل وقيمته ثابتة تقريبًا [[µ_k N]] وأقل من السكوني.",
                "hint": "واحد قبل الحركة والتاني بعدها.",
                "options": [
                  "السكوني بيمنع بدء الحركة وله قيمة عظمى، والحركي بيقاوم حركة شغالة وقيمته أقل",
                  "السكوني أصغر من الحركي دايمًا",
                  "الاتنين بيقاوموا الحركة بنفس القيمة",
                  "الحركي بيأثر على الأجسام الساكنة بس"
                ],
                "correct": 0
              }
            ],
            "medium": [
              {
                "q": "صندوق كتلته [[10 kg]] على سطح أفقي ومعامل الاحتكاك السكوني [[0.4]]. إيه أقل قوة أفقية تحركه؟ (g = 10)",
                "answer": "القوة العمودية [[N = mg = 100 N]]. أقصى احتكاك سكوني [[f_s = 0.4 × 100 = 40 N]]. فأقل قوة تحركه أكبر من [[40 N]] بقليل.",
                "hint": "f = µN.",
                "accept": [
                  "40",
                  "40 N",
                  "40N"
                ]
              }
            ],
            "hard": [
              {
                "q": "جسم على مستوى مائل بزاوية [[30°]] وبدأ ينزلق بسرعة ثابتة. إيه معامل الاحتكاك الحركي؟",
                "answer": "السرعة ثابتة يعني القوى متوازنة: [[mg sinθ = µ_k mg cosθ]]، إذن [[µ_k = tan 30° ≈ 0.58]].",
                "hint": "tanθ بيطلع من تساوي المركبتين.",
                "accept": [
                  "0.58",
                  "0.577",
                  "tan30"
                ]
              }
            ]
          }
        },
        {
          "id": "mech-2-02",
          "code": "ME.2.02",
          "week": "Week 05 - Week 07",
          "title": "الشغل باستخدام الضرب القياسي للمتجهات",
          "outcome": "Students will be able to determine the work done on an object by an external force using the scalar (dot) product of vectors.",
          "concepts": [
            "Dot product",
            "Magnitude (length) of a vector",
            "Angle between vectors",
            "Cross-product of two vectors"
          ],
          "skills": [
            "Define the dot product and prove its major properties",
            "Use the dot product to solve applied physics problems",
            "Use length and distance and their relationship to the dot product",
            "Use the relationship between scalar product and the angle between vectors",
            "Calculate the cross-product and use it to solve applied problems in physics, engineering and mathematics"
          ],
          "essentialQuestion": "Why do you think the cross and vector product are not equivalent?",
          "summary": [
            "الضرب القياسي [[A·B = AB cosθ]] بيدي كمية قياسية، والضرب الاتجاهي [[A×B = AB sinθ]] بيدي متجه عمودي على المستوى اللي فيه الاتنين.",
            "الشغل [[W = F·d = Fd cosθ]]، فبيبقى صفر لو القوة عمودية على الحركة، وأقصى قيمة لو القوة في اتجاه الحركة.",
            "المسقط (projection) للـ A على B طوله [[A cosθ]]، وده اللي بيربط الضرب القياسي بطول المتجه والزاوية بينهم.",
            "الاتنين مش متكافئين: القياسي بيدي مقدار في اتجاه واحد، والاتجاهي بيدي مقدار واتجاه عمودي، ولذلك بنستخدم كل واحد في مسائل مختلفة."
          ],
          "questions": {
            "easy": [
              {
                "q": "قوة [[10 N]] أفقية حرّكت جسم [[3 m]] أفقيًا. الشغل؟",
                "answer": "[[W = Fd cos0 = 10 × 3 = 30 J]].",
                "hint": "الزاوية صفر.",
                "accept": [
                  "30",
                  "30 J",
                  "30J"
                ]
              }
            ],
            "medium": [
              {
                "q": "قوة [[20 N]] بتعمل زاوية [[60°]] مع اتجاه الحركة، والجسم اتحرك [[5 m]]. الشغل؟",
                "answer": "[[W = 20 × 5 × cos60 = 100 × 0.5 = 50 J]].",
                "hint": "cos60 = 0.5.",
                "accept": [
                  "50",
                  "50 J",
                  "50J"
                ]
              }
            ],
            "hard": [
              {
                "q": "متجهين [[A = 3i + 4j]] و [[B = 2i − j]]. احسب [[A·B]] والزاوية بينهم.",
                "answer": "[[A·B = 3×2 + 4×(−1) = 6 − 4 = 2]]. المقدارين [[|A| = 5]] و [[|B| = √5]]. إذن [[cosθ = 2 / (5√5) ≈ 0.179]]، و [[θ ≈ 79.7°]].",
                "hint": "الضرب في المركبات، وبعدين cosθ = A·B / |A||B|."
              }
            ]
          }
        },
        {
          "id": "mech-2-03",
          "code": "ME.2.03",
          "week": "Week 08 - Week 10",
          "title": "نظرية الشغل والطاقة",
          "outcome": "Students will be able to apply the work-energy theorem to analyze the state of an object subject to a variety of forces.",
          "concepts": [
            "Work-Energy Theorem"
          ],
          "skills": [
            "Calculate work done by various forces on an object, and determine the kinetic energy change of the object"
          ],
          "essentialQuestion": "How does work affect our life?",
          "summary": [
            "نظرية الشغل والطاقة: الشغل الكلي على جسم = التغير في طاقة حركته [[W_net = ΔKE = ½mv² − ½mu²]].",
            "الشغل ممكن يكون موجب (سرعة تزيد) أو سالب (قوة الاحتكاك بتقلل الطاقة الحركية).",
            "الطاقة الحركية [[KE = ½mv²]]، وبتتناسب مع مربع السرعة — فمضاعفة السرعة بتضاعف الطاقة أربع مرات.",
            "القوة العمودية على الحركة (زي الجاذبية في المسار الأفقي) شغلها صفر."
          ],
          "questions": {
            "easy": [
              {
                "q": "جسم كتلته [[2 kg]] بيتحرك بسرعة [[3 m/s]]. طاقة حركته؟",
                "answer": "[[KE = ½ × 2 × 9 = 9 J]].",
                "hint": "½mv².",
                "accept": [
                  "9",
                  "9 J",
                  "9J"
                ]
              }
            ],
            "medium": [
              {
                "q": "عربية [[1000 kg]] بسرعة [[10 m/s]] فرملت ووقفت في [[25 m]]. إيه متوسط قوة الفرملة؟",
                "answer": "[[ΔKE = ½ × 1000 × 100 = 50000 J]]. الشغل = [[F × 25]]، إذن [[F = 50000/25 = 2000 N]] في اتجاه عكس الحركة.",
                "hint": "W = ΔKE.",
                "accept": [
                  "2000",
                  "2000 N",
                  "2000N",
                  "2×10^3"
                ]
              }
            ],
            "hard": [
              {
                "q": "صندوق اتدفع لقمة مستوى مائل وبعدين رجع لنفس النقطة. إيه الشغل الكلي اللي عمله الاحتكاك على الرحلة الكاملة؟",
                "answer": "الاحتكاك بيقاوم الحركة في الاتجاهين، فشغله سالب في الصعود وسالب في الهبوط: [[W = −f·d − f·d = −2fd]]. ده سبب إن الطاقة الميكانيكية مش بترجع زي ما كانت والجسم بيقف في النهاية.",
                "hint": "الاحتكاك دايمًا ضد الحركة."
              }
            ]
          }
        },
        {
          "id": "mech-2-04",
          "code": "ME.2.04",
          "week": "Week 11 - Week 12",
          "title": "قانون حفظ الطاقة الميكانيكية",
          "outcome": "Students will be able to apply the Law of Conservation of Energy to analyze the state of mechanical systems.",
          "concepts": [
            "Conservation of mechanical energy",
            "Gravitational potential energy",
            "Kinetic energy",
            "Potential energy",
            "Spring potential energy"
          ],
          "skills": [
            "Distinguish and calculate different storage modalities of energy, such as kinetic, gravitational and elastic",
            "Apply the conservation of mechanical energy"
          ],
          "essentialQuestion": "What do you learn from the law of conservation of energy?",
          "summary": [
            "في غياب الاحتكاك، الطاقة الميكانيكية الكلية ثابتة: [[KE + PE_g + PE_s = constant]].",
            "طاقة الوضع الجاذبية [[PE = mgh]]، وطاقة وضع الزنبرك [[PE_s = ½kx²]].",
            "الطاقة بتتحول من صورة لصورة: جسم بيسقط بيحوّل PE لـ KE، وزنبرك مضغوط بيحوّل طاقة مرونة لحركة.",
            "لو فيه احتكاك، الطاقة الميكانيكية بتقل والفرق بيتحول حرارة — الطاقة الكلية محفوظة بس مش الميكانيكية."
          ],
          "questions": {
            "easy": [
              {
                "q": "كتلة [[2 kg]] على ارتفاع [[5 m]]. طاقة وضعها؟ (g = 10)",
                "answer": "[[PE = 2 × 10 × 5 = 100 J]].",
                "hint": "mgh.",
                "accept": [
                  "100",
                  "100 J",
                  "100J"
                ]
              }
            ],
            "medium": [
              {
                "q": "كرة اتسقطت من [[5 m]]. سرعتها قبل ما تلمس الأرض (من غير احتكاك)؟",
                "answer": "[[mgh = ½mv²]] → [[v = √(2gh) = √100 = 10 m/s]].",
                "hint": "الكتلة بتتشال من المعادلة.",
                "accept": [
                  "10",
                  "10 m/s",
                  "10 m s"
                ]
              }
            ],
            "hard": [
              {
                "q": "زنبرك [[k = 200 N/m]] مضغوط [[0.1 m]] بيدفع كتلة [[0.5 kg]] على سطح أملس. سرعة الكتلة بعد ما تسيب الزنبرك؟",
                "answer": "[[½kx² = ½mv²]] → [[0.5 × 200 × 0.01 = 0.5 × 0.5 × v²]] → [[1 = 0.25v²]] → [[v = 2 m/s]].",
                "hint": "طاقة الزنبرك = طاقة الحركة.",
                "accept": [
                  "2",
                  "2 m/s"
                ]
              }
            ]
          }
        },
        {
          "id": "mech-2-05",
          "code": "ME.2.05",
          "week": "Week 13 - Week 14",
          "title": "القدرة وتحويل الطاقة",
          "outcome": "Students will be able to apply the concept of power to analyze energy transfer in mechanical systems.",
          "concepts": [
            "Power"
          ],
          "skills": [
            "Determine the amount of energy transferred to an object and the rate at which that energy is transferred (power), including P = W/t and P = Fv cosθ",
            "Define power and its appropriate units of measure",
            "Use the concept of power to solve applied problems (e.g. maximum speed given a constant resisting force)"
          ],
          "essentialQuestion": "How does power affect our life?",
          "summary": [
            "القدرة هي معدل تحويل الطاقة [[P = W/t]]، ووحدتها الوات = جول/ثانية.",
            "الصيغة الثانية [[P = Fv cosθ]]، وبتفيد في مسائل السرعة القصوى: عند السرعة الثابتة القوة الدافعة = قوة المقاومة، فـ [[P = Fv]].",
            "السرعة القصوى للعربية بتتحسب من قدرة الموتور وقوة المقاومة: [[v_max = P/F]].",
            "القدرة بتقيس سرعة الشغل مش مقداره — ممكن موتورين يعملوا نفس الشغل بزمن مختلف."
          ],
          "questions": {
            "easy": [
              {
                "q": "موتور عمل شغل [[600 J]] في [[3 s]]. قدرته؟",
                "answer": "[[P = 600/3 = 200 W]].",
                "hint": "W/t.",
                "accept": [
                  "200",
                  "200 W",
                  "200W"
                ]
              }
            ],
            "medium": [
              {
                "q": "موتور قدرته [[2 kW]] بيرفع كتلة بسرعة ثابتة [[2 m/s]]. إيه قوة الرفع؟",
                "answer": "[[P = Fv]] → [[F = 2000/2 = 1000 N]].",
                "hint": "P = Fv عند السرعة الثابتة.",
                "accept": [
                  "1000",
                  "1000 N",
                  "1000N"
                ]
              }
            ],
            "hard": [
              {
                "q": "عربية قدرة موتورها [[40 kW]] وقوة المقاومة الكلية [[800 N]]. إيه سرعتها القصوى؟ وإيه اللي يحصل لو زادت مقاومة الهوا؟",
                "answer": "[[v = P/F = 40000/800 = 50 m/s]]. لو المقاومة زادت، السرعة القصوى بتقل، لأن القدرة ثابتة والقوة المطلوبة أكبر.",
                "hint": "P = Fv.",
                "accept": [
                  "50",
                  "50 m/s"
                ]
              }
            ]
          }
        }
      ],
      "sample": false
    },
    {
      "id": "bio",
      "name": "الأحياء",
      "icon": "dna",
      "doc": "Biology: Grade 2, Semester 1 — Genetically Modified Food",
      "los": [
        {
          "id": "bio-2-01",
          "code": "BI.2.01",
          "week": "Week 01 - Week 01",
          "title": "تقييم مقايضات الأغذية المعدلة وراثيًا",
          "subCodes": [
            "HSS-Bi 2.02.04",
            "HSS-Bi 2.02.05"
          ],
          "outcome": "Use evidence to evaluate the trade-offs of using genetically modified food to support economic, social and environmental sustainability. Describe the tradeoffs of the use of genetically modified food. Explain the intended and unintended consequences of the use of GMO's.",
          "concepts": [
            "Genetically modified organisms",
            "Beneficial characteristics (disease resistance, drought tolerance, higher nutritional value)",
            "Unintended consequences for humans and ecosystems"
          ],
          "skills": [
            "Evidence-based debate",
            "Identify and describe trade-offs",
            "Argue a stance and support it with evidence"
          ],
          "essentialQuestion": "Should people engineer organisms?",
          "summary": [
            "الأغذية المعدلة وراثيًا (GMOs) بتدّي صفات مفيدة زي مقاومة الأمراض والجفاف وقيمة غذائية أعلى، وده بيفيد الاقتصاد والغذاء.",
            "المقايضات (trade-offs): إنتاج أعلى وتكلفة أقل مقابل مخاطر غير مقصودة على الإنسان والنظام البيئي، زي انتقال الجينات أو تأثير على حشرات غير مستهدفة.",
            "التقييم لازم يكون مبني على أدلة، مش رأي: كل ادعاء محتاج دليل من تجربة أو دراسة، والموقف بيتقدم مع الاعتراف بالمخاطر.",
            "السياق المصري: الجفاف ونقص المياه بيخلوا صفات تحمّل الجفاف ذات قيمة اقتصادية كبيرة."
          ],
          "questions": {
            "easy": [
              {
                "q": "اذكر صفتين مفيدتين بتضاف للمحاصيل بالهندسة الوراثية.",
                "answer": "مقاومة الآفات/الأمراض، وتحمّل الجفاف، وتحسين القيمة الغذائية (زي فيتامين أ في الأرز الذهبي).",
                "hint": "من قائمة Beneficial characteristics."
              }
            ],
            "medium": [
              {
                "q": "إيه الفرق بين نتيجة مقصودة ونتيجة غير مقصودة لاستخدام GMO؟ مثال لكل واحدة.",
                "answer": "المقصودة: محصول مقاوم للحشرات فيقل استخدام المبيدات. غير المقصودة: ظهور حشرات مقاومة أو تأثير على حشرات نافعة زي النحل، أو انتقال الجين لمحاصيل مجاورة.",
                "hint": "الفرق بين اللي خططنا له واللي حصل بالفعل."
              }
            ],
            "hard": [
              {
                "q": "فلاح في مصر عايز يزرع محصول معدّل وراثيًا لتحمّل الجفاف. إزاي تقيّم القرار بأدلة؟ اذكر معيارين على الأقل.",
                "answer": "المعيار الأول: الدليل على زيادة الإنتاج في ظروف مياه محدودة (تجارب حقلية مش معملية). المعيار الثاني: أثر الجين على الكائنات غير المستهدفة والتنوع الحيوي في المنطقة. ويمكن إضافة: هل البذور متاحة للفلاح بسعر مناسب، وهل فيه إطار تنظيمي بيسمح بالزراعة والتسويق. القرار لازم يوازن بين الفايدة الاقتصادية والمخاطر البيئية.",
                "hint": "أدلة إنتاج + أثر بيئي + إطار تنظيمي."
              }
            ]
          }
        },
        {
          "id": "bio-2-02",
          "code": "BI.2.02",
          "week": "Week 02 - Week 03",
          "title": "نمذجة عملية التعديل الوراثي وتوريث المادة الوراثية",
          "subCodes": [
            "HSS-Bi 2.02.6",
            "HSS-Bi 2.0.7",
            "HSS-Bi 2.0.8",
            "HSS-BI 2.01.11"
          ],
          "outcome": "Create a model to show the process of genetically modifying organisms and how the new genetic material is inherited: 1) conduct experiments on the process of creating GMO's; and 2) model inheritance by mitosis.",
          "concepts": [
            "Bacterial transformation technique",
            "Plasmids",
            "Genes and chromosomes (as a definition only)",
            "Mitosis"
          ],
          "skills": [
            "Use good laboratory technique (sterile technique)",
            "Make and record observations",
            "Identify and describe trends in data",
            "Make predictions",
            "Develop conclusions based on evidence"
          ],
          "essentialQuestion": "How can GMO's affect our lives?",
          "summary": [
            "البلازميد (plasmid) حلقة DNA صغيرة في البكتيريا بتستخدم كناقل: بنحط فيها الجين المطلوب وبنرجّعها للبكتيريا (transformation).",
            "التحول البكتيري محتاج تقنية معقمة (sterile technique) عشان ما يتلوثش، وبنختار البكتيريا اللي أخدت الجين بمزرعة انتقائية.",
            "الميتوزي هو توريث المادة الوراثية في الخلايا الجسمية: كروموسومات بتتضاعف وبعدين تنفصل، فالخليتين البنتين بيبقوا مطابقين للأم.",
            "الملاحظات والبيانات هي أساس الاستنتاج: بنسجل النتائج ونشوف الاتجاهات ونطلع استنتاج مبني على دليل."
          ],
          "questions": {
            "easy": [
              {
                "q": "إيه وظيفة البلازميد في التعديل الوراثي؟",
                "answer": "ناقل (vector) بيشيل الجين المطلوب ويدخله للبكتيريا.",
                "hint": "حلقة DNA صغيرة.",
                "options": [
                  "ناقل بيشيل الجين المطلوب ويدخله للبكتيريا",
                  "إنزيم بيقطع الـ DNA",
                  "وسط انتقائي لتنمية البكتيريا",
                  "علامة بتلوّن الخلايا المعدلة"
                ],
                "correct": 0
              }
            ],
            "medium": [
              {
                "q": "ليه بنستخدم تقنية معقمة في تجربة التحول البكتيري؟",
                "answer": "عشان نمنع تلوث المزرعة بميكروبات تانية تغيّر النتائج وتخلي الاستنتاج غير موثوق، ولأن البكتيريا الدخيلة تنمو أسرع وتغطي على المستعمرات المطلوبة.",
                "hint": "التلوث بيغيّر نتيجة التجربة."
              }
            ],
            "hard": [
              {
                "q": "إزاي الميتوزي بيضمن إن الجين الجديد يفضل في كل خلايا النبات المعدّل؟",
                "answer": "لما الجين يدخل خلية، الميتوزي بيضاعف كل الكروموسومات (بما فيها اللي فيه الجين) قبل الانقسام، فكل خلية بنت بتاخد نسخة كاملة مطابقة. لذلك كل الخلايا الجديدة بتحتوي على الجين، ولو الخلية المعدلة خلية جنسية ممكن الجين ينتقل للنسل.",
                "hint": "تضاعف الكروموسومات قبل الانقسام."
              }
            ]
          }
        },
        {
          "id": "bio-2-03",
          "code": "BI.2.03",
          "week": "Week 04 - Week 06",
          "title": "تركيب DNA وتضاعفه والتعبير الجيني",
          "subCodes": [
            "HSS-Bi 2.01.01",
            "HSS-Bi 2.01.02",
            "HSS-Bi 2.01.03",
            "HSS-Bi 2.01.04",
            "HSS-Bi 2.01.05",
            "HSS-Bi 2.01.07",
            "HSS-Bi 2.01.08",
            "HSS-Bi 2.01.09",
            "HSS-Bi 2.01.10",
            "HSS-Bi 2.01.12",
            "HSS-Bi 2.01.13",
            "HSS-Bi 2.01.15",
            "HSS-Bi 2.01.16",
            "HSS-Bi 2.02.01",
            "HSS-Bi 2.02.12"
          ],
          "outcome": "Discuss how the chemical and structural properties of DNA and its replication result in the creation of new genotypes: 1) design a model to show the structure of DNA; 2) determine how DNA replicates; 3) gene expression and protein synthesis.",
          "concepts": [
            "DNA as a macromolecule with nucleotide subunits",
            "Double helix and complementary strands",
            "Sugar-phosphate backbone and nitrogenous bases (A, G, C, T)",
            "Nucleotide sequences as coded instructions",
            "DNA replication by the semiconservative template mechanism",
            "Transcription and translation",
            "RNA types and structure",
            "Protein synthesis"
          ],
          "skills": [
            "Perform DNA isolation",
            "Make and record observations; identify, describe trends and interpret data",
            "Develop claims based on evidence and reasoning",
            "Recognize and analyze alternative explanations and models",
            "Express and defend a scientific argument"
          ],
          "essentialQuestion": "How does DNA's structure enable its function?",
          "summary": [
            "DNA بوليمر من نيوكليوتيدات، كل واحد فيه سكر ديؤكسي ريبوز وفوسفات وقاعدة نيتروجينية؛ القواعد A مع T و G مع C (complementary strands).",
            "الشكل الحلزوني المزدوج (double helix) والروابط الهيدروجينية بين القواعد بتسمح بالنسخ الدقيق: التضاعف شبه المحافظ (semiconservative) لأن كل شريط بيبقى قالب لشريط جديد.",
            "التعبير الجيني: نسخ (transcription) من DNA لـ mRNA، وبعدين ترجمة (translation) على الريبوسوم لسلسلة أحماض أمينية = بروتين.",
            "أنواع RNA: mRNA ناقل الرسالة، tRNA ناقل الأحماض الأمينية، rRNA مكوّن الريبوسوم."
          ],
          "questions": {
            "easy": [
              {
                "q": "لو شريط DNA فيه [[A T G C]]، إيه الشريط المكمل؟",
                "answer": "[[T A C G]] (A مع T و G مع C).",
                "hint": "قواعد التكامل.",
                "accept": [
                  "TACG",
                  "T A C G"
                ]
              }
            ],
            "medium": [
              {
                "q": "ليه التضاعف بيوصف بأنه semiconservative؟",
                "answer": "لأن كل جزيء DNA جديد بيحتوي على شريط قديم واحد (الأصل) وشريط جديد واحد، فالمعلومة الأصلية محفوظة في كل نسخة.",
                "hint": "قديم + جديد."
              }
            ],
            "hard": [
              {
                "q": "اشرح إزاي تركيب DNA بيضمن دقة النسخ، وإيه اللي يحصل لو قاعدة اتغيرت؟",
                "answer": "التكامل بين القواعد والروابط الهيدروجينية بيخلي كل شريط يحدد بدقة الشريط الجديد، والبوليميراز بيراجع ويصحح الأخطاء. لو قاعدة اتغيرت (mutation)، ممكن تتغير الشفرة في الكودون وتتحول لحمض أميني مختلف أو يتوقف الترجمة، وده بيغيّر البروتين وربما الصفة.",
                "hint": "التكامل + تصحيح البوليميراز."
              }
            ]
          }
        },
        {
          "id": "bio-2-04",
          "code": "BI.2.04",
          "week": "Week 07 - Week 08",
          "title": "خطوات إنشاء التعديل الوراثي والكشف عنه",
          "subCodes": [
            "HSS-Bi 2.02.02",
            "HSS-Bi 2.02.03",
            "HSS-BI 2.02.11",
            "HSS-BI 2.02.12"
          ],
          "outcome": "Describe the key steps in the creation of genetic modifications and analyze the DNA of organisms to determine whether it is modified or not using electrophoresis.",
          "concepts": [
            "Genetically modified organisms",
            "Desirable traits (pest or disease resistance, drought tolerance, enhanced nutritional qualities)",
            "Genetic manipulation for new combinations of traits",
            "DNA electrophoresis",
            "Steps in GMO: identification of desirable gene; isolation of gene; preparation of a DNA construct adding markers; delivery of the gene into target organism; raising the transformed organisms using a selective medium",
            "DNA construct insertion: gene gun, bacterial transformation, viral delivery"
          ],
          "skills": [
            "Develop conclusions based on evidence and reasoning",
            "Consider and evaluate multiple perspectives on an issue",
            "Identify and describe trade-offs of decisions",
            "Argue a position and support it with evidence"
          ],
          "essentialQuestion": "Are GMO's the solution?",
          "summary": [
            "خطوات إنشاء GMO: تحديد الجين المرغوب، عزله، تحضير DNA construct مع علامة (marker)، إدخاله للكائن (gene gun أو بكتيريا أو فيروس)، وبعدين تنمية الكائنات المعدلة على وسط انتقائي.",
            "الرحلات الكهربائي (electrophoresis) بيفصل قطع DNA حسب الحجم على هلام، فبنقارن نمط الأشرطة بين عينة معدلة وأخرى غير معدلة.",
            "العلامات (markers) بتدينا طريقة نعرف بيها الخلايا اللي أخدت الجين فعلًا.",
            "القرار في استخدام GMO بيتضمن مقايضات، وكل وجهة نظر لازم تتحط في الاعتبار مع الدليل."
          ],
          "questions": {
            "easy": [
              {
                "q": "اذكر ثلاث طرق لإدخال الجين في الخلية.",
                "answer": "مدفع الجينات (gene gun)، التحول البكتيري، والتوصيل الفيروسي.",
                "hint": "من قائمة DNA construct insertion."
              }
            ],
            "medium": [
              {
                "q": "إزاي electrophoresis بيساعدك تعرف إن النبات معدّل وراثيًا؟",
                "answer": "لو الجين الدخيل موجود، هتظهر أشرطة إضافية بحجم معين مش موجودة في النبات غير المعدل. المقارنة بين نمط الأشرطة في العينتين بتأكد وجود الجين.",
                "hint": "قارن الأشرطة بين عينتين."
              }
            ],
            "hard": [
              {
                "q": "إزاي تضمن إن البكتيريا اللي أخدت البلازميد بس هي اللي هتنمو؟",
                "answer": "البلازميد بيحتوي على علامة انتقائية، مثلًا جين مقاومة لمضاد حيوي. نزرع البكتيريا على وسط فيه المضاد الحيوي، فالبكتيريا اللي ما أخدتش البلازميد بتموت، واللي أخدتها بتنمو. ممكن نضيف علامة تانية (زي اللون أو اللمعان) لتأكيد الجين المرغوب نفسه مش البلازميد بس.",
                "hint": "الوسط الانتقائي = مضاد حيوي."
              }
            ]
          }
        },
        {
          "id": "bio-2-05",
          "code": "BI.2.05",
          "week": "Week 09 - Week 10",
          "title": "الانتخاب الاصطناعي مقابل التعديل الوراثي ومربعات بانيت",
          "subCodes": [
            "HSS-BI 1.05.01",
            "HSS-BI 1.05.02",
            "HSS-BI 1.05.03",
            "HSS-Bi 2.02.09",
            "HSS-Bi 2.02.10",
            "HSS-Bi 2.02.11"
          ],
          "outcome": "Compare and contrast selective breeding and genetic modification to breed a new type of wheat in Egypt with a minimum of two desired traits.",
          "concepts": [
            "Distinguish between genes and alleles",
            "Punnett squares to predict outcomes of genetic crosses",
            "Phenotypic and genotypic results (heterozygote, homozygote)",
            "Selective breeding",
            "Gregor Mendel's contributions to our understanding of genetics",
            "Patterns of inheritance: simple dominance (Mendel's first and second laws), incomplete dominance, codominance"
          ],
          "skills": [
            "Collect, record and interpret data",
            "Develop conclusions based on evidence"
          ],
          "essentialQuestion": "How could genetic modification improve the agricultural wealth or food deficiency in Egypt?",
          "summary": [
            "الجين هو وحدة الوراثة، والأليل هو نسخة من الجين؛ الفرد المتماثل (homozygote) عنده أليلين متشابهين، والمختلف (heterozygote) عنده أليلين مختلفين.",
            "مربع بانيت بيتوقع نسبة الطرز الجينية والمظهرية في الجيل الناتج، وقانون مندل الأول (الانفصال) والتاني (التوزيع الحر) أساس التوقع.",
            "الانتخاب الاصطناعي بيستخدم التزاوج بين أفراد عندهم صفات مرغوبة على مدى أجيال؛ التعديل الوراثي بينقل جين معروف مباشرة.",
            "أنماط السيادة: سيادة تامة، سيادة غير تامة (خليط)، وسيادة مشتركة (الصفتين بيظهروا مع بعض)."
          ],
          "questions": {
            "easy": [
              {
                "q": "إيه الفرق بين الطراز الجيني والطراز المظهري؟",
                "answer": "الطراز الجيني هو الأليلات (زي Aa)، والطراز المظهري هو الصفة الظاهرة (زي لون البذور).",
                "hint": "جينات مقابل صفة ظاهرة."
              }
            ],
            "medium": [
              {
                "q": "في تزاوج [[Aa × Aa]]، إيه نسبة الطرز المظهرية لو A سائدة تمامًا؟",
                "answer": "[[3:1]] (3 سائد : 1 متنحي)، والطرز الجينية [[1 AA : 2 Aa : 1 aa]].",
                "hint": "مربع بانيت 2×2.",
                "accept": [
                  "3:1",
                  "3 إلى 1"
                ]
              }
            ],
            "hard": [
              {
                "q": "خطّط تزاوج لتكوين قمح مصري بصفين مرغوبين (مقاومة صدأ + إنتاج عالي) بالانتخاب الاصطناعي، واذكر خطوة واحدة لازم تتعمل قبل الزراعة الموسعة.",
                "answer": "نختار أبوين كل واحد عنده صفة: A (مقاومة الصدأ) و B (إنتاج عالي). نزاوجهم، وفي الجيل الأول [[F1]] كل الأفراد هيبقوا هجين [[AaBb]]، بعدين نزاوج F1 مع بعض ونفحص [[F2]] ونختار الأفراد اللي عندها الصفتين مع بعض (نسبة تقريبية [[9/16]] لو الجينات مستقلة). بعد كذا جيل انتخاب بنحصل على سلالة نقية، وقبل الزراعة الموسعة لازم اختبار حقلي للتأكد من ثبات الصفتين في الظروف المحلية.",
                "hint": "F1 ثم F2 ثم انتخاب متكرر."
              }
            ]
          }
        },
        {
          "id": "bio-2-06",
          "code": "BI.2.06",
          "week": "Week 11 - Week 12",
          "title": "الكروموسومات الجنسية والشذوذ الكروموسومي",
          "subCodes": [
            "HSS-Bi 2.02.08",
            "HSS-BI 1.05.04",
            "HSS-BI 1.05.05",
            "HSS-BI 1.05.06",
            "HSS-BI 2.03.01",
            "HSS-BI 2.03.02"
          ],
          "outcome": "Interpret how sex-linked chromosomes and abnormalities of chromosomes affect the inheritance of traits and solve problems about sex-linked traits.",
          "concepts": [
            "Genes, chromosomes, mitosis",
            "Crossing over",
            "Hybrid and dihybrid crosses",
            "Haploid, diploid, gametes, fertilization",
            "Karyotype (definition and description)",
            "Independent segregation; segregation and cross over",
            "Chromosomal abnormalities (chromosomal mutation)"
          ],
          "skills": [
            "Compare and contrast two processes of reproduction",
            "Interpret how sex-linked traits are inherited"
          ],
          "essentialQuestion": "Why and how is there variation among living organisms?",
          "summary": [
            "الصفات المرتبطة بالجنس (sex-linked) جيناتها على كروموسوم X غالبًا، فالأولاد (XY) بيظهروا الصفة المتنحية أكتر من البنات (XX).",
            "التنوع بييجي من الانفصال المستقل للكروموسومات، والعبور (crossing over)، والتلقيح العشوائي.",
            "الانقسام الميوزي بيدي جاميتات أحادية (haploid)، والإخصاب بيرجع العدد ثنائي (diploid).",
            "الكاريوتايب صورة مرتبة لكل الكروموسومات، وبتكشف الشذوذ العددي أو التركيبي (زي زيادة كروموسوم)."
          ],
          "questions": {
            "easy": [
              {
                "q": "ليه الصفات المتنحية المرتبطة بالجنس بتظهر أكتر في الذكور؟",
                "answer": "لأن الذكر عنده كروموسوم X واحد، فلو فيه أليل متنحي عليه بيظهر على طول، بينما الأنثى عندها Xين ومحتاجة الأليل المتنحي في الاتنين.",
                "hint": "XY مقابل XX.",
                "options": [
                  "الذكر عنده X واحد فالأليل المتنحي بيظهر على طول",
                  "الذكر عنده Xين فبيظهر أكتر",
                  "الأنثى مبتورثش من الأب",
                  "الكروموسوم Y أقوى من X"
                ],
                "correct": 0
              }
            ],
            "medium": [
              {
                "q": "أم حاملة لعمى الألوان (XᶜX) وأب سليم (XY). إيه احتمال إصابة الأبناء الذكور؟",
                "answer": "الذكور بياخدوا X من الأم: [[50%]] منهم هياخدوا [[Xᶜ]] ويبقوا مصابين، و [[50%]] سليمين. البنات مش هيبقوا مصابين لكن نصهم ممكن يكون حامل.",
                "hint": "الابن بياخد Y من الأب."
              }
            ],
            "hard": [
              {
                "q": "اشرح إزاي العبور (crossing over) بيزود التنوع، وإزاي الكاريوتايب بيكشف شذوذ كروموسومي.",
                "answer": "العبور بيحصل في الطور الأول من الميوزي، لما كروماتيدات غير شقيقة بتبادل قطع، فبتظهر تركيبات جديدة من الأليلات على نفس الكروموسوم — وده بيزود التنوع في الجاميتات. الكاريوتايب بيرتب الكروموسومات حسب الحجم والشكل، فأي زيادة أو نقص أو تغير في التركيب (زي كروموسوم 21 الزائد في متلازمة داون) بيبان بالمقارنة مع النمط الطبيعي.",
                "hint": "تبادل قطع + ترتيب الكروموسومات."
              }
            ]
          }
        },
        {
          "id": "bio-2-07",
          "code": "BI.2.07",
          "week": "Week 13 - Week 14",
          "title": "الجينوم وتحليل النسب",
          "subCodes": [
            "HSS-BI 1.05.07",
            "HSS-BI 1.05.08",
            "HSS-Bi 2.02.13",
            "HSS-Bi 2.02.14",
            "HSS-Bi 2.02.15",
            "HSS-Bi 2.02.16"
          ],
          "outcome": "Explain how genomics has the potential to contribute in solving sustainability problems to infer the genetic mechanism of inheritance for a given trait.",
          "concepts": [
            "Genomics",
            "The Human Genome Project",
            "Genomics and biodiversity, alternative energy, and human and animal health"
          ],
          "skills": [
            "Develop and test a hypothesis",
            "Analyze and interpret pedigrees",
            "Develop conclusions based on evidence",
            "Apply logic, knowledge and reasoning to construct explanations"
          ],
          "essentialQuestion": "How has genomics contributed to our understanding of inheritance mechanisms of traits and genetic disease?",
          "summary": [
            "الجينوم هو كل المادة الوراثية للكائن؛ مشروع الجينوم البشري رسم تسلسل قواعد DNA البشري وحدد الجينات.",
            "الجينوم بيساعد في الصحة (تشخيص الأمراض الوراثية)، والتنوع الحيوي، والطاقة البديلة، والزراعة المستدامة.",
            "شجرة النسب (pedigree) بتوضح انتقال الصفة بين الأجيال، ومنها بنستنتج إذا كانت سائدة أو متنحية ومرتبطة بالجنس.",
            "الاستنتاج من النسب لازم يكون مبني على منطق: كل جيل بيحكم على الفرضية، ولو ظهر فرد مخالف للفرضية، الفرضية بتترفض أو بتتعدل."
          ],
          "questions": {
            "easy": [
              {
                "q": "إيه فايدة شجرة النسب (pedigree)؟",
                "answer": "بتوضح انتقال صفة أو مرض وراثي بين أفراد العيلة على مدى الأجيال، وبتساعد نحدد نوع الوراثة.",
                "hint": "مربعات ودوائر على أجيال.",
                "options": [
                  "بتوضح انتقال صفة أو مرض وراثي بين أجيال العيلة",
                  "بتحدد تسلسل قواعد DNA",
                  "بتحسب نسبة الطفرات في الجينوم",
                  "بتقيس التعبير الجيني في الخلية"
                ],
                "correct": 0
              }
            ],
            "medium": [
              {
                "q": "أبوين سليمين وعندهم بنت مصابة بمرض وراثي. إيه نوع الوراثة المحتمل؟",
                "answer": "متنحية، لأن الأبوين حاملين (heterozygotes) والصفة مخفية فيهم وظهرت في البنت. مش ممكن تكون سائدة لأن وقتها واحد من الأبوين كان لازم يكون مصاب.",
                "hint": "الصفة اختفت جيل وظهرت في اللي بعده."
              }
            ],
            "hard": [
              {
                "q": "إزاي الجينوم يساعد في حل مشكلة الاستدامة في مصر؟ اذكر مثالين مع تفسير.",
                "answer": "الأول: تحسين محاصيل تتحمل الملوحة والجفاف عن طريق تحديد جينات التحمل من كائنات أخرى أو من أصناف محلية، فالإنتاج يزيد بمياه أقل. الثاني: استخدام الجينوم في مراقبة التنوع الحيوي وصحة الحيوان (زي الكشف عن الأمراض الوراثية في الماشية) لتحسين الإنتاج الحيواني. في الحالتين القرار محتاج دليل من تحليل الجينوم + اختبار ميداني.",
                "hint": "زراعة + صحة حيوانية/تنوع حيوي."
              }
            ]
          }
        }
      ],
      "sample": false
    },
    {
      "id": "earth",
      "name": "علوم الأرض",
      "icon": "globe",
      "doc": "Earth Science: Grade 2, Semester 1 — Change, Equilibrium and Cycles",
      "note": "المستند بيطبع الأكواد ببادئة CH (CH.2.01 … CH.2.08) — نفس بادئة أكواد الكيمياء، مع إن المحتوى علوم أرض. الأكواد اتسابت زي ما هي مطبوعة. كمان CH.2.06 و CH.2.07 مكتوبين بنفس الأسبوع (Week 11 - Week 12).",
      "los": [
        {
          "id": "earth-2-01",
          "code": "CH.2.01",
          "week": "Week 01 - Week 02",
          "title": "خواص الماء ومساراتها في أنظمة الأرض",
          "outcome": "Students will analyze how the unusual properties of water contribute to its pathways through earth's systems.",
          "concepts": [
            "The abundance of liquid water and its unique combination of physical and chemical properties are central to the planet's dynamics",
            "Water's exceptional capacity to absorb, store and release large amounts of energy, transmit sunlight, expand upon freezing, dissolve and transport materials, and lower the viscosities and melting points of rocks",
            "The oceans contain 97% of Earth's water; only 3% is fresh water, most of it locked in ice caps and glaciers"
          ],
          "skills": [
            "Measure and calculate different physical properties of water",
            "Use models to understand how water is distributed in various reservoirs on Earth",
            "Set up a simple experiment to model the flow of surface and underground water between reservoirs",
            "Measure, calculate and manage the water supply in an area and represent the data using tables, graphs and 3D diagrams",
            "Analyze how different environmental changes would impact the water cycle and availability of water in Egypt"
          ],
          "essentialQuestion": "How does water determine the nature of Earth?",
          "summary": [
            "الماء بيغطي معظم سطح الأرض، وله خواص غير عادية: سعة حرارية عالية (بيخزن ويطلق طاقة كبيرة)، وبيتمدد عند التجمد، ومذيب قوي.",
            "توزيع الماء: [[97%]] مياه مالحة في المحيطات، و [[3%]] عذبة أغلبها محبوس في الجليد؛ وده اللي يفسر ندرة الماء العذب.",
            "دورة الماء: تبخر، تكاثف، تساقط، جريان سطحي، وتسرب (infiltration) لمياه جوفية — والماء بيتنقل بين خزانات (reservoirs).",
            "في مصر: أي تغير في المناخ أو السدود أو السحب الجوفي بيأثر مباشرة على كمية الماء المتاحة."
          ],
          "questions": {
            "easy": [
              {
                "q": "كام في المية من ماء الأرض عذب، وفين أغلبه؟",
                "answer": "حوالي [[3%]] عذب، وأغلبه محبوس في الجليد والقمم الجليدية.",
                "hint": "المحيطات 97%.",
                "accept": [
                  "3",
                  "3%"
                ]
              }
            ],
            "medium": [
              {
                "q": "ليه قدرة الماء العالية على تخزين الحرارة مهمة للمناخ؟",
                "answer": "لأن الماء بيقدر يمتص طاقة كبيرة من الشمس من غير ما ترتفع حرارته بسرعة، وبيطلقها ببطء، فبينظّم حرارة السواحل والمناطق المجاورة ويقلل فرق الحرارة بين النهار والليل.",
                "hint": "سعة حرارية عالية."
              }
            ],
            "hard": [
              {
                "q": "لو درجة الحرارة العالمية زادت، إيه اللي يحصل لتوزيع الماء العذب في مصر؟ اشرح بخطوتين.",
                "answer": "الحرارة بتزود التبخر وبالتالي بخار الماء في الجو وتغيّر نمط التساقط، فيقل الماء في بعض المناطق ويزيد في غيرها. في مصر: الطلب على المياه بيرتفع مع الحرارة، والتساقط على منابع النيل ممكن يتغير، ومستوى سطح البحر الزائد بيهدد الدلتا بالتسرب الملحي للخزان الجوفي. النتيجة: كمية أقل وماء أكثر ملوحة.",
                "hint": "تبخر ← تساقط ← ملوحة الدلتا."
              }
            ]
          }
        },
        {
          "id": "earth-2-02",
          "code": "CH.2.02",
          "week": "Week 03 - Week 04",
          "title": "خزانات الماء والعوامل المؤثرة عليها",
          "outcome": "Students will model factors which affect water reservoirs and associated costs.",
          "concepts": [
            "Water is a vital earth resource that flows through the Earth system and can be stored in natural or human constructed reservoirs, either on the surface, or as groundwater"
          ],
          "skills": [
            "Model factors which affect water stored in surface and in groundwater reservoirs",
            "Collect data about water use in different areas, compare them and measure domestic water use",
            "Determine the amount of water used for different purposes (industry, irrigation, drinking)",
            "Collect and interpret water analysis data for different surface and subsurface samples"
          ],
          "essentialQuestion": "How does water determine the nature of communities?",
          "summary": [
            "الماء بيتخزن في خزانات سطحية (بحيرات، سدود) أو جوفية (طبقات مائية)، وكل واحد ليه عوامل مؤثرة مختلفة.",
            "المخزون السطحي بيتأثر بالتساقط والتبخر والسحب؛ والجوفي بيتأثر بالتسرب ومعدل الضخ والتلوث.",
            "الاستهلاك البشري بيختلف حسب النشاط: الزراعة أكبر مستهلك، وبعدها الصناعة، ثم الاستخدام المنزلي.",
            "قراءة بيانات تحليل الماء (سطحية وجوفية) بتوضح الفرق في الجودة والملوحة بين الخزانات."
          ],
          "questions": {
            "easy": [
              {
                "q": "اذكر خزانين للماء العذب في الطبيعة.",
                "answer": "الأنهار والبحيرات (سطحي)، والمياه الجوفية (تحت الأرض)، بالإضافة للجليد.",
                "hint": "سطحي وجوفي."
              }
            ],
            "medium": [
              {
                "q": "ليه الضخ الزائد من البئر بيأثر على الخزان الجوفي؟",
                "answer": "الضخ أسرع من معدل إعادة التسرب (recharge)، فمنسوب الماء بيقل، وممكن يحصل هبوط في الأرض أو تدخل مياه مالحة من البحر. وده بيرفع تكلفة الضخ والعمق المطلوب.",
                "hint": "الضخ أسرع من التسرب."
              }
            ],
            "hard": [
              {
                "q": "مدينة ساحلية بتعتمد على الخزان الجوفي. إزاي تقارن تكلفة الاعتماد على التحلية بالاعتماد على الضخ؟",
                "answer": "قارن: تكلفة الطاقة والتشغيل لكل متر مكعب (التحلية غالية لكن مستدامة)، مقابل تكلفة الضخ ومخاطر هبوط المنسوب والتسرب الملحي (رخيصة قصيرًا وغالية طويلًا). الحل المعقول مزيج: ترشيد وضخ منظم + إعادة تغذية صناعية + تحلية بجزء من الطلب.",
                "hint": "تكلفة الآن مقابل تكلفة ومخاطر بعد سنين."
              }
            ]
          }
        },
        {
          "id": "earth-2-03",
          "code": "CH.2.03",
          "week": "Week 05 - Week 05",
          "title": "عوامل التحكم في مصادر الماء وطرق الترشيد",
          "outcome": "Students will investigate human and natural factors that control water resources and options for water conservation.",
          "concepts": [
            "Many processes transfer water between stores",
            "Most water supplies are withdrawn from either surface water or groundwater",
            "Water management methods attempt to distribute freshwater resources more evenly through the use of dams, aqueducts and wells"
          ],
          "skills": [
            "Use the collected and available data sets to explore different methods to conserve water"
          ],
          "essentialQuestion": "How does availability of fresh water impact local areas?",
          "summary": [
            "الماء بيتنقل بين المخزونات بعمليات طبيعية (تبخر، تساقط، جريان، تسرب) وعمليات بشرية (سدود، قنوات، آبار).",
            "إدارة الماء بتحاول توزّع الماء العذب بشكل أكثر عدالة عبر السدود والقنوات والآبار.",
            "الترشيد ممكن يكون في الزراعة (الري بالتنقيط)، الصناعة (إعادة استخدام)، والمنازل (تقليل الفقد).",
            "اختيار طريقة الترشيد لازم يكون مبني على بيانات الاستهلاك، مش على تخمين."
          ],
          "questions": {
            "easy": [
              {
                "q": "اذكر طريقة ترشيد واحدة في الزراعة.",
                "answer": "الري بالتنقيط بدل الغمر، لأنه بيوصل الماء للجذور مباشرة ويقلل الفقد بالتبخر.",
                "hint": "إيه اللي بيقلل الفقد؟"
              }
            ],
            "medium": [
              {
                "q": "ليه السد بيساعد في التوزيع لكن ممكن يضر بالبيئة؟",
                "answer": "السد بيخزن الماء ويوزعه على مدار السنة، لكنه بيقطع مسار الأسماك، وبيحبس الرسوبيات (فيتآكل مجرى النهر تحت السد)، وبيغيّر نظام الفيضان الطبيعي للدلتا.",
                "hint": "خزين مفيد مقابل تغيير طبيعي."
              }
            ],
            "hard": [
              {
                "q": "معاك بيانات استهلاك: زراعة [[80%]]، صناعة [[12%]]، منازل [[8%]]. اقترح خطة ترشيد وأولوية.",
                "answer": "الزراعة هي المفتاح: تحويل الري بالغمر للتنقيط وتحديث شبكات الري، وده بيوفر أكتر كتير من أي إجراء تاني. بعدها الصناعة بإعادة استخدام مياه التبريد، وأخيرًا المنازل بتركيب قطع موفرة وحملات وعي. الأولوية للقطاع الأكبر أثرًا (الزراعة) لأن نسبة التوفير فيه أعلى.",
                "hint": "ابدأ بالقطاع الأكبر استهلاكًا."
              }
            ]
          }
        },
        {
          "id": "earth-2-04",
          "code": "CH.2.04",
          "week": "Week 06 - Week 07",
          "title": "ملوثات الماء وطرق المعالجة",
          "outcome": "Students will apply their knowledge of the movement of pollutants into water reservoirs and existing water treatment methods to create innovative methods to supply fresh water to areas of Egypt.",
          "concepts": [
            "Pollutants released into the environment can contaminate both surface water and groundwater supplies",
            "Surface water generally has more varied pollutants",
            "Many kinds of substances can pollute water; most fall into organic or inorganic categories",
            "Evaporation, condensation and bacterial activities are naturally occurring processes of water purification",
            "Waste water treatment involves a series of steps which can vary by locality"
          ],
          "skills": [
            "Investigate the vulnerability of water resources to pollution by human use and natural cycles",
            "Construct models of water-treatment processes",
            "Construct a groundwater model to infer how pollutants reach the groundwater table and move with groundwater flow",
            "Investigate how extracting water from a groundwater well influences the movement of pollution in groundwater"
          ],
          "essentialQuestion": "How can water pollution problems be solved in Egypt?",
          "summary": [
            "الملوثات بتوصل للماء السطحي والجوفي من الصرف والزراعة والصناعة، والماء السطحي عادةً بيحتوي تنوع أكبر من الملوثات.",
            "الملوثات نوعين: عضوية وغير عضوية، وحركتها في المياه الجوفية بتعتمد على نوع التربة وسرعة تدفق الماء.",
            "الطبيعة بتنقّي الماء بعمليات: تبخر، تكاثف، ونشاط بكتيري.",
            "معالجة مياه الصرف بتمر بمراحل (تصفية، ترسيب، معالجة بيولوجية، تطهير)، والمراحل بتختلف من مكان لمكان."
          ],
          "questions": {
            "easy": [
              {
                "q": "إيه الفرق بين ملوث عضوي وغير عضوي؟ مثال لكل واحد.",
                "answer": "العضوي فيه كربون مرتبط بجزيئات حيوية زي الصرف والزيوت والمبيدات؛ غير العضوي زي الأملاح والمعادن الثقيلة والنترات.",
                "hint": "كربون مقابل أملاح ومعادن."
              }
            ],
            "medium": [
              {
                "q": "إزاي بئر قريب من مزرعة ممكن يتلوث بالنترات؟",
                "answer": "الأسمدة النيتروجينية بتتسرب مع مياه الري أو المطر، وبتتحرك مع الماء في التربة لحد الخزان الجوفي، وبعدها بتنسحب مع الضخ من البئر.",
                "hint": "من سطح الأرض لتحت بالرشح."
              }
            ],
            "hard": [
              {
                "q": "مصنع بيرمي مياه في ترعة. صمّم خطوات معالجة تخلي الماء آمن للري.",
                "answer": "1) تصفية لإزالة العوالق الصلبة. 2) ترسيب لإزالة المواد العالقة. 3) معالجة بيولوجية لتكسير المواد العضوية. 4) ترسيب كيميائي أو تبادل أيوني للمعادن الثقيلة. 5) تطهير (كلور أو UV). 6) فحص دوري للـ pH والأملاح والميكروبات قبل التصريف. لازم كمان منع خلط مياه الصرف الصحي بالترعة.",
                "hint": "خطوات متتابعة من العوالق للميكروبات."
              }
            ]
          }
        },
        {
          "id": "earth-2-05",
          "code": "CH.2.05",
          "week": "Week 08 - Week 09",
          "title": "الخرائط الطبوغرافية وأحواض الصرف",
          "outcome": "Students interpret topographic maps of river systems to create a definition of a drainage basin.",
          "concepts": [
            "A river system is a network of streams and is important in the hydrologic cycle",
            "River systems are made up of different parts with differing forms and functions",
            "Regionally these local stream networks create a drainage basin"
          ],
          "skills": [
            "Identify factors affecting stream drainage which lead to landforms",
            "Make inferences using topographic maps and satellite images",
            "Identify how the form of a part of the river system aligns with its function"
          ],
          "essentialQuestion": "How does water interact with landforms?",
          "summary": [
            "نظام النهر شبكة من المجاري المائية، وكل جزء له شكل ووظيفة مختلفة (منبع، مجرى أعلى، مجرى أدنى، مصب).",
            "حوض الصرف (drainage basin) هي المنطقة اللي كل الماء اللي بيتساقط عليها بيصرف في نهر واحد، وتفصلها عن غيرها حدود اسمها drainage divide.",
            "الخريطة الطبوغرافية بتوريك خطوط الكنتور والانحدار، ومنها بنستنتج اتجاه الجريان والحدود بين الأحواض.",
            "شكل المجرى بيتحدد بعوامل: الانحدار، نوع الصخور، وكمية الماء."
          ],
          "questions": {
            "easy": [
              {
                "q": "إيه حوض الصرف؟",
                "answer": "المنطقة اللي كل الماء اللي بيتساقط عليها بيصرف في نهر واحد ومجاريه.",
                "hint": "كل الماء بيصرف في نهر واحد.",
                "options": [
                  "المنطقة اللي كل الماء اللي بيتساقط عليها بيصرف في نهر واحد",
                  "طول مجرى النهر من المنبع للمصب",
                  "مساحة سطح البحر اللي بيدخلها النهر",
                  "الطبقة الجوفية اللي بتخزن الماء"
                ],
                "correct": 0
              }
            ],
            "medium": [
              {
                "q": "إزاي تحدد اتجاه جريان النهر من خريطة طبوغرافية؟",
                "answer": "خطوط الكنتور بتقرب عند المنحدرات وتتباعد عند السهول، والمجرى بيقطعها في اتجاه الانحدار. كمان شكل حرف V في خط الكنتور بيشاور في اتجاه أعلى (عكس الجريان)، فالجريان في الاتجاه المعاكس.",
                "hint": "V في الكنتور بتشاور لفوق."
              }
            ],
            "hard": [
              {
                "q": "نهر بيعبر من منطقة شديدة الانحدار لمنطقة سهلة. إيه الفرق في الشكل والوظيفة بين الجزئين؟",
                "answer": "في الجزء العالي (high gradient): سرعة عالية وقدرة على النقل، تعرية (erosion) رأسي، مجرى ضيق وصخور كبيرة. في الجزء السفلي (low gradient): سرعة أقل وترسيب، مجرى عريض ورسوبيات ناعمة، وممكن يتكوّن دلتا. كل جزء شكله بيخدم وظيفته في نقل الماء والرسوبيات.",
                "hint": "سرعة عالية = تعرية، سرعة قليلة = ترسيب."
              }
            ]
          }
        },
        {
          "id": "earth-2-06",
          "code": "CH.2.06",
          "week": "Week 11 - Week 12",
          "title": "نظام النهر في مصر وأثره على السكان",
          "outcome": "Students can infer how the features of a river system in Egypt has affected the lives of local residents.",
          "concepts": [
            "Rivers are most effective in causing erosion and deposition of land",
            "High and low gradient streams have very different features"
          ],
          "skills": [
            "Calculate and measure the slope of a river and its effect on water velocity",
            "Interpret the effect of river velocity on the shape and size of sediments",
            "Construct a model of a high gradient stream",
            "Identify and interpret stream channel forms and features on a topographic map, aerial photograph or satellite image"
          ],
          "essentialQuestion": "What affects river flow change and how does that affect communities?",
          "summary": [
            "النهر بيعمل تعرية وترسيب، والميل (slope) هو اللي بيحدد سرعة الماء وقدرته على نقل الرسوبيات.",
            "الرسوبيات الكبيرة بتترسب في الأجزاء السريعة، والناعمة بتوصل للسهول والدلتا.",
            "في مصر: النيل والدلتا هما أساس الزراعة والسكن، وأي تغير في الفيضان أو السدود بيأثر على خصوبة الأرض والملوحة.",
            "المجاري عالية الانحدار والمجاري الهادية ليها أشكال مختلفة (V ضيق مقابل واسع وضحل)."
          ],
          "questions": {
            "easy": [
              {
                "q": "إزاي سرعة الماء بتأثر على حجم الرسوبيات؟",
                "answer": "الماء السريع بيشيل الحبيبات الكبيرة والصغيرة، ولما السرعة تقل بيبدأ يرسّب الكبيرة الأول وبعدها الصغيرة.",
                "hint": "السرعة تحدد وزن الحبيبة اللي تتشال."
              }
            ],
            "medium": [
              {
                "q": "ليه الدلتا بتتكوّن في نهاية النهر مش في أوله؟",
                "answer": "لأن الميل بيقل والسرعة تقل، فقدرة النهر على نقل الرسوبيات بتضعف، فبيبدأ يرسّبها ويعمل شكل الدلتا عند المصب.",
                "hint": "السرعة بتقل عند المصب."
              }
            ],
            "hard": [
              {
                "q": "نهر ميله [[0.002]] ولآخر [[0.02]]. إيه الفرق المتوقع في شكل المجرى والرسوبيات؟",
                "answer": "الميل [[0.02]] أكبر [[10]] مرات، فسرعة الماء أعلى وقدرته على التعرية أقوى: مجرى ضيق أعمق وصخور أكبر. النهر الهادي ([[0.002]]) بيميل للترسيب: مجرى عريض وضحل ورسوبيات ناعمة، وممكن يتفرع لمجارٍ جانبية.",
                "hint": "الميل ×10 معناها سرعة وقدرة نقل أعلى.",
                "accept": [
                  "10",
                  "10 مرات",
                  "عشرة"
                ]
              }
            ]
          }
        },
        {
          "id": "earth-2-07",
          "code": "CH.2.07",
          "week": "Week 11 - Week 12",
          "title": "حركة الرسوبيات بالرياح وترسيبها",
          "outcome": "Using elements of experimental design, students will create their own experiments to explore factors which affect the movement and deposition of loose sediments by wind.",
          "concepts": [
            "Wind is one of the major factors that creates the physical properties of landforms and human-made features",
            "Particle size and wind speed are related",
            "Several factors affect wind erosion and sediment deposition"
          ],
          "skills": [
            "Interpret the effect of wind on rocks and loose sediments",
            "Recognize the deposition effect of wind",
            "Create an experiment using good experimental design techniques"
          ],
          "essentialQuestion": "What is the role of wind-blown materials in the geology and environment of Egypt?",
          "summary": [
            "الرياح عامل رئيسي في تشكيل سطح الأرض: بتعرّي الصخور وتنقل الرسوبيات وترسّبها.",
            "حجم الحبيبات وسرعة الرياح مرتبطين: الرياح السريعة بتنقل حبيبات أكبر، والبطيئة بترسّب الأكبر الأول.",
            "عوامل أخرى مؤثرة: رطوبة السطح، وجود غطاء نباتي، وشكل الحبيبات.",
            "التجربة الجيدة: متغير مستقل واحد، ثبات الباقي، قياسات متكررة، ومجموعة ضابطة."
          ],
          "questions": {
            "easy": [
              {
                "q": "إيه علاقة حجم الحبيبة بسرعة الرياح اللازمة لتحريكها؟",
                "answer": "الحبيبة الأكبر محتاجة سرعة رياح أعلى لتحريكها، لكن الحبيبات الصغيرة جدًا (الغبار) ممكن تتحرك بسهولة وتفضل معلقة في الهوا.",
                "hint": "الوزن ضد السرعة.",
                "options": [
                  "الحبيبة الأكبر محتاجة سرعة رياح أعلى لتحريكها",
                  "الحبيبة الأكبر بتتحرك بسرعة رياح أقل",
                  "مفيش علاقة بين الحجم والسرعة",
                  "الحبيبات الناعمة مبتتحركش بالرياح"
                ],
                "correct": 0
              }
            ],
            "medium": [
              {
                "q": "صمّم تجربة بسيطة تختبر فيها تأثير سرعة الرياح على كمية الرمل المنقولة.",
                "answer": "أستخدم مروحة بسرعات مختلفة على صينية رمل بنفس الكمية والرطوبة، وأقيس كمية الرمل اللي اتنقلت لمسافة ثابتة في زمن ثابت (بالوزن). أثبّت المسافة والزمن ونوع الرمل، وأكرر كل سرعة 3 مرات وأحسب المتوسط.",
                "hint": "متغير مستقل: السرعة. ثابت: الزمن والمسافة."
              }
            ],
            "hard": [
              {
                "q": "ليه تعرية الرياح أخطر في المناطق الجافة زي الصحراء الغربية في مصر؟",
                "answer": "قلة الأمطار معناها غطاء نباتي ضعيف وتربة جافة مفككة، فمقاومة السطح للرياح قليلة. ومع الحرارة العالية والتبخر، السطح بيفقد رطوبته وبيبقى عرضة لنقل الحبيبات وتكوين الكثبان، وده بيقلل الأراضي الصالحة للزراعة ويأثر على الطرق والمباني.",
                "hint": "غطاء نباتي قليل + تربة جافة."
              }
            ]
          }
        },
        {
          "id": "earth-2-08",
          "code": "CH.2.08",
          "week": "Week 13 - Week 14",
          "title": "مكونات التربة وخواصها الفيزيائية",
          "outcome": "Students will be able to recognize the major components of soil and identify and explain the basic physical properties of soils.",
          "concepts": [
            "Soils are the last products of different erosional and depositional factors",
            "Soils generally contain rock and mineral fragments, clays and organic matter in varying proportions",
            "The proportions of these components determine many of the physical properties of soils",
            "In arid regions, the interplay of precipitation and evaporation can create special soil conditions (caliche, salinized soil)"
          ],
          "skills": [
            "Identify different components of soil",
            "Identify basic properties of soil and the relationship of those properties to the proportion of soil components"
          ],
          "essentialQuestion": "Where does soil come from and what is the importance of soil in our lives?",
          "summary": [
            "التربة ناتج نهائي لعمليات التعرية والترسيب، وبتتكون من فتات صخور ومعادن وطين ومادة عضوية بنسب مختلفة.",
            "نسب المكونات بتحدد خواص التربة: المسامية، النفاذية، القدرة على الاحتفاظ بالماء، والتهوية.",
            "في المناطق الجافة زي مصر: التفاعل بين قلة الأمطار والتبخر العالي بيعمل تربة ملحية أو طبقة caliche صلبة.",
            "التربة أساس الزراعة، وفقدها بالتصحر أو التملح معناه فقدان إنتاجية الأرض."
          ],
          "questions": {
            "easy": [
              {
                "q": "اذكر ثلاث مكونات رئيسية للتربة.",
                "answer": "فتات صخور ومعادن، طين، ومادة عضوية (مع فراغات هوائية وماء).",
                "hint": "معادن + طين + عضوي."
              }
            ],
            "medium": [
              {
                "q": "ليه التربة الطينية بتحتفظ بالماء أكتر من الرملية؟",
                "answer": "حبيبات الطين أصغر بكتير، فالمسامات ضيقة ومساحة السطح أكبر، وده بيخلي الماء يتحرك ببطء ويفضل محتجز؛ بينما الرمل مساماته واسعة والماء بينزل بسرعة.",
                "hint": "حجم الحبيبات يحدد المسامية."
              }
            ],
            "hard": [
              {
                "q": "أرض زراعية في مصر بدأت تملح. اشرح السبب واقترح حلين.",
                "answer": "السبب: ري بكميات زائدة مع تبخر عالي بيرفع الماء الجوفي المالح بالخاصية الشعرية للسطح، والملح بيفضل بعد تبخر الماء. الحلول: تحسين الصرف وإزالة الأملاح بغسيل منظم، واستخدام الري بالتنقيط لتقليل الماء الزائد، وزراعة محاصيل متحملة للملوحة مؤقتًا.",
                "hint": "تبخر ← ملح على السطح."
              }
            ]
          }
        }
      ],
      "sample": false
    }
  ]
};
