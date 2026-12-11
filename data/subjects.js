/* ============================================================
   Content file — the whole curriculum in one file
   ============================================================
   subject: { id, name, icon, color, doc, note, los: [...] }
   LO:      { id, code, week, title, outcome, subCodes[], concepts[], skills[],
              essentialQuestion, summary[], note, questions:{easy,medium,hard} }
   question: { q, answer, hint, options[]+correct (multiple choice) or accept[] (short answer) }

   - ids are permanent: progress is keyed to them.
   - wrap formulas and numbers in [[ ]] so they render left to right inside text.
   ============================================================ */
window.STUDY_DATA = {
  "meta": {
    "student": "Mazen",
    "grade": "Grade 11",
    "term": "Term 1",
    "sourceNote": "Content is taken from the six Term 1 LO documents you supplied. Codes, weeks, concepts, skills and essential questions are the documents' own text."
  },
  "subjects": [
    {
      "id": "chem",
      "name": "Chemistry",
      "icon": "flask",
      "color": "#0f766e",
      "doc": "Chemistry: Grade 2, Semester 1 — Change, Equilibrium and Cycles",
      "los": [
        {
          "id": "chem-2-01",
          "code": "CH.2.01",
          "week": "Week 01 - Week 02",
          "title": "Purifying the water supply",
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
            "Treatment runs in stages: settling and filtration remove suspended solids, activated carbon removes taste, colour and odour, and chlorination disinfects at a calculated dose.",
            "Desalination works two ways: distillation (evaporate then condense) or reverse osmosis, which pushes water through a membrane that rejects salts. Electrodialysis and ion-exchange resins do the same job electrically or chemically.",
            "Concentration is measured in different units: [[ppm]] and [[TDS]] for salinity, and [[molarity]], molality, normality, mole fraction and mass percentage for quantitative analysis.",
            "Qualitative analysis tells you what is present; quantitative analysis tells you how much. Both need the right glassware and a correct reading of the data."
          ],
          "questions": {
            "easy": [
              {
                "q": "What is the difference between filtration and distillation in water treatment, and what does each one remove?",
                "options": [
                  "Filtration removes undissolved solids; distillation removes dissolved salts",
                  "Filtration removes dissolved salts; distillation removes suspended solids",
                  "Both remove only microbes",
                  "Filtration is for gases and distillation is for liquids"
                ],
                "correct": 0,
                "answer": "Filtration removes undissolved solids. Distillation removes dissolved salts, because the water evaporates and leaves the salt behind.",
                "hint": "One works on suspended solids, the other on dissolved salts."
              }
            ],
            "medium": [
              {
                "q": "A water sample has [[TDS = 350 ppm]]. Convert this to a mass percentage and show the step.",
                "accept": [
                  "0.035",
                  "0.035%",
                  "0.035 %"
                ],
                "answer": "[[1 ppm = 0.0001%]], so [[350 ppm = 0.035%]] by mass. The step is dividing by [[10000]].",
                "hint": "1% = 10,000 ppm."
              }
            ],
            "hard": [
              {
                "q": "Compare distillation and reverse osmosis for desalinating sea water in terms of energy and waste, and say when you would choose each.",
                "answer": "Distillation uses a lot of heat energy and produces a concentrated brine waste, but gives very pure water and is not affected by organic contaminants. Reverse osmosis uses much less energy but needs high pressure, membrane maintenance and brine disposal. In practice RO is chosen for large plants; distillation appears where cheap heat is available.",
                "hint": "Think about energy, membranes and the brine stream."
              }
            ]
          }
        },
        {
          "id": "chem-2-02",
          "code": "CH.2.02",
          "week": "Week 03 - Week 04",
          "title": "Water as a solvent and its dissolved substances",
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
            "Develop a chemical explanation for the role of beneficial chemicals in water (oxygen and mineral salts for aquatic life)"
          ],
          "essentialQuestion": "Why do we add ethylene glycol to water in a car's radiator?",
          "summary": [
            "Water is a strong solvent because it is polar, so it carries mineral salts, dissolved oxygen and organic matter. That is exactly what makes purification hard.",
            "Dissolved substances change physical properties: density, conductivity, pH and boiling point are the measurements used to judge water quality.",
            "Colligative properties depend on the number of particles, not their type: boiling point elevation, freezing point depression and osmotic pressure. This is why ethylene glycol goes into a radiator.",
            "Pollutants come from different sources: heavy metals, sewage, nitrates and phosphates from fertilizers and detergents, and microbes. Each one harms through a chemical mechanism you should be able to explain."
          ],
          "questions": {
            "easy": [
              {
                "q": "Why do we add ethylene glycol to the water in a car radiator?",
                "options": [
                  "It lowers the freezing point and raises the boiling point of the water",
                  "It increases the density of the water",
                  "It reduces the solubility of salts",
                  "It only prevents the metal from rusting"
                ],
                "correct": 0,
                "answer": "It produces freezing point depression and boiling point elevation, so the coolant stays liquid in both hot and cold conditions.",
                "hint": "Think colligative properties."
              }
            ],
            "medium": [
              {
                "q": "You want to know whether a water sample contains dissolved salts. Which two measurements would confirm it, and why?",
                "answer": "Conductivity, because it rises with the number of ions, and boiling point or freezing point, because dissolved particles shift both. TDS is a third, quicker check.",
                "hint": "Ions carry current."
              }
            ],
            "hard": [
              {
                "q": "Explain chemically why nitrates and phosphates from fertilizers are dangerous to a water body even though they are not directly toxic to humans.",
                "answer": "Nitrates and phosphates are nutrients for plants and algae. Their excess causes eutrophication: dense algal growth, then bacterial decomposition that consumes dissolved oxygen (DO), suffocating fish and other aquatic life. Nitrate also converts to nitrite in the body and interferes with oxygen transport in the blood.",
                "hint": "Start from dissolved oxygen."
              }
            ]
          }
        },
        {
          "id": "chem-2-03",
          "code": "CH.2.03",
          "week": "Week 05 - Week 06",
          "title": "Properties of acids and bases and the preparation of salts",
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
            "An acid donates a proton [[H⁺]] and a base accepts one. Acid strength depends on the extent of dissociation, not on concentration, and [[pH]] is a logarithmic measure of [[H⁺]].",
            "Salts are prepared by reacting an acid with a metal, an insoluble base or an insoluble carbonate, or by precipitation and titration, followed by separation and purification.",
            "Solubility rules decide whether a salt precipitates: all nitrates, sodium, potassium and ammonium salts are soluble; carbonates and hydroxides are mostly insoluble.",
            "The Lewis model widens the definition: an acid accepts an electron pair and a base donates one, which covers oxides such as [[CO₂]] and [[SO₃]]."
          ],
          "questions": {
            "easy": [
              {
                "q": "What happens to the pH when a base is added to an acidic solution?",
                "options": [
                  "The pH rises and the solution becomes less acidic",
                  "The pH falls and the solution becomes more acidic",
                  "The pH stays the same because of equilibrium",
                  "The pH rises then returns to its old value"
                ],
                "correct": 0,
                "answer": "The pH rises, because the base removes [[H⁺]] through [[H⁺ + OH⁻ → H₂O]].",
                "hint": "pH and acidity move in opposite directions."
              }
            ],
            "medium": [
              {
                "q": "You need to prepare [[BaSO₄]]. Which method fits, and why is reacting an acid with a metal not the right route?",
                "answer": "Use precipitation: a soluble barium solution such as [[BaCl₂]] plus a soluble sulfate such as [[Na₂SO₄]] gives a [[BaSO₄]] precipitate, which is filtered, washed and dried. A metal route fails because barium is too reactive with water and you would not get a clean, controllable product.",
                "hint": "Sulfate solubility rule: barium sulfate is insoluble."
              }
            ],
            "hard": [
              {
                "q": "Explain why a polyprotic acid such as [[H₃PO₄]] dissociates in stages and why [[Ka₁ > Ka₂ > Ka₃]].",
                "answer": "Each step removes a proton from a more negative ion, so the charge attracting the next proton increases and dissociation gets harder. The resulting anion is also less stable. Therefore [[Ka₁ > Ka₂ > Ka₃]] and each successive step is weaker.",
                "hint": "Think about the growing negative charge."
              }
            ]
          }
        },
        {
          "id": "chem-2-04",
          "code": "CH.2.04",
          "week": "Week 07 - Week 08",
          "title": "Factors affecting the rate of reaction",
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
            "Rate increases with concentration and pressure (for gases), with surface area, with temperature, and with a catalyst present.",
            "Collision theory explains it: a reaction happens when particles collide with enough energy (activation energy) and the right orientation. Anything that raises the number of effective collisions raises the rate.",
            "The law of mass action links rate to concentration: [[rate = k[A]^m[B]^n]]. The order is found experimentally, never read off the balanced equation.",
            "Rate is measured by following concentration, the volume of gas evolved, the change in pH, or the change in mass."
          ],
          "questions": {
            "easy": [
              {
                "q": "Why does food spoil faster on hot days?",
                "options": [
                  "Heat increases the number of particles with energy above the activation energy",
                  "Heat lowers the activation energy itself",
                  "Heat increases the concentration of the reactants",
                  "Heat acts as a catalyst"
                ],
                "correct": 0,
                "answer": "Higher temperature raises the fraction of particles with enough energy to react, so both chemical and enzyme-driven spoilage speed up.",
                "hint": "Temperature and collisions."
              }
            ],
            "medium": [
              {
                "q": "Powdered [[CaCO₃]] reacts with acid faster than a single lump of the same mass. Explain.",
                "answer": "The powder exposes a much larger surface area, so more particles are in contact with the acid at any moment. More effective collisions per second means a faster rate.",
                "hint": "Surface area."
              }
            ],
            "hard": [
              {
                "q": "You are measuring how concentration affects rate. How do you design the experiment so temperature does not interfere?",
                "answer": "Hold every other variable fixed: same temperature (water bath or thermostat), same volume, same mass and surface area of solid, same catalyst. Change the concentration of one reactant only, measure the initial rate over the same time window, and repeat each run at least twice.",
                "hint": "One independent variable only."
              }
            ]
          }
        },
        {
          "id": "chem-2-05",
          "code": "CH.2.05",
          "week": "Week 09 - Week 10",
          "title": "Catalysts and activation energy",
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
          "essentialQuestion": "How does a catalyst impact our life?",
          "summary": [
            "A catalyst lowers the activation energy by providing an alternative pathway, so more particles can react and the rate rises.",
            "The catalyst is not consumed and it does not change the position of equilibrium or the value of the equilibrium constant. It only gets the system to equilibrium faster.",
            "Types: transition metals such as [[Pt]] and [[Ni]], nanoparticles with enormous surface area, and highly specific biological enzymes.",
            "To test one variable: change it alone, hold the rest constant, and measure the initial rate the same way every time."
          ],
          "questions": {
            "easy": [
              {
                "q": "Does a catalyst increase the final amount of product? Explain.",
                "options": [
                  "No, it only brings the system to equilibrium faster",
                  "Yes, it increases the amount of product at equilibrium",
                  "Yes, it changes the value of the equilibrium constant",
                  "No, it slows the reaction down"
                ],
                "correct": 0,
                "answer": "No. The equilibrium amount is set by the conditions and the equilibrium constant; the catalyst only shortens the time needed to reach it.",
                "hint": "Separate rate from equilibrium."
              }
            ],
            "medium": [
              {
                "q": "How would you measure the effect of a solid catalyst's surface area on reaction rate?",
                "answer": "Use the same mass of catalyst in different particle sizes (fine powder, granules, one lump), the same reactant concentration and the same temperature, then record the volume of gas evolved every [[10 s]] and plot volume against time.",
                "hint": "Same mass, different area."
              }
            ],
            "hard": [
              {
                "q": "An energy profile shows forward activation energy [[120 kJ/mol]] and reverse [[60 kJ/mol]]. What type of reaction is it, and what does a catalyst that lowers the activation energy by [[40 kJ/mol]] change?",
                "answer": "[[ΔH = 120 − 60 = +60 kJ/mol]], so it is endothermic. The catalyst lowers both the forward and reverse barriers by the same amount (to [[80]] and [[20]]), so equilibrium is unchanged but it is reached faster.",
                "hint": "ΔH = Ea(forward) − Ea(reverse)."
              }
            ]
          }
        },
        {
          "id": "chem-2-06",
          "code": "CH.2.06",
          "week": "Week 11 - Week 12",
          "title": "Reversible reactions, dynamic equilibrium and Le Chatelier's principle",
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
            "Dynamic equilibrium means the forward and reverse reactions run at the same rate: concentrations stay constant, but the reaction has not stopped.",
            "Le Chatelier's principle: when a system at equilibrium is disturbed, it shifts in the direction that opposes the change.",
            "[[Kc]] changes with temperature only. Pressure, concentration and a catalyst change the position of equilibrium, not the value of K.",
            "Industrial applications: the Haber process for ammonia (high pressure, moderate heat, iron catalyst) and the Contact process for sulfuric acid."
          ],
          "questions": {
            "easy": [
              {
                "q": "If the concentration of the reactants is increased in a system at equilibrium, which way does it shift?",
                "options": [
                  "Towards the products, until a new equilibrium is reached",
                  "Towards the reactants",
                  "It does not move, but K changes",
                  "The reaction stops"
                ],
                "correct": 0,
                "answer": "Towards the products, until a new equilibrium is established with more product.",
                "hint": "The system opposes the increase."
              }
            ],
            "medium": [
              {
                "q": "For [[N₂ + 3H₂ ⇌ 2NH₃]] (exothermic), which conditions increase the ammonia yield?",
                "answer": "High pressure, because it shifts to the side with fewer gas moles (4 to 2), low temperature because the reaction is exothermic, plus more reactants and removal of ammonia. A catalyst only speeds up reaching equilibrium. In practice a moderate temperature (about [[450 °C]]) is used because low temperature is far too slow.",
                "hint": "Count gas moles on each side."
              }
            ],
            "hard": [
              {
                "q": "Write the [[Kc]] expression for [[2SO₂ + O₂ ⇌ 2SO₃]] and say what happens to K if the pressure is raised.",
                "answer": "[[Kc = [SO₃]² / ([SO₂]²[O₂])]]. Raising the pressure increases the amount of product (fewer gas moles on that side), but it does not change the value of [[Kc]], because K depends on temperature alone.",
                "hint": "K is constant at constant temperature."
              }
            ]
          }
        },
        {
          "id": "chem-2-07",
          "code": "CH.2.07",
          "week": "Week 13 - Week 14",
          "title": "Weak acids, buffers and Ksp",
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
            "A strong acid dissociates completely, a weak one partially with a constant [[Ka]] ([[pKa = −log Ka]]). Water itself has [[Kw = [H⁺][OH⁻] = 10⁻¹⁴]] at [[25 °C]].",
            "A buffer is a weak acid with its salt, or a weak base with its salt, and it resists pH change. In blood the [[H₂CO₃/HCO₃⁻]] pair is the main buffer.",
            "The common ion effect suppresses the dissociation of a weak acid or the solubility of a salt; [[Ksp]] describes the solubility of sparingly soluble salts.",
            "Choosing an indicator depends on how steeply pH changes at the equivalence point, which depends on the strengths of the acid and base involved."
          ],
          "questions": {
            "easy": [
              {
                "q": "What does [[pH = 3]] mean for the hydrogen ion concentration?",
                "accept": [
                  "10^-3",
                  "10⁻³",
                  "0.001",
                  "1e-3",
                  "10-3"
                ],
                "answer": "[[[H⁺] = 10⁻³ mol/L]], so the solution is acidic.",
                "hint": "pH = −log[H⁺]."
              }
            ],
            "medium": [
              {
                "q": "Why is [[CH₃COONa]] added together with [[CH₃COOH]] to make a buffer?",
                "answer": "The salt supplies the common ion [[CH₃COO⁻]], which suppresses further dissociation of the weak acid and creates a reservoir: added acid is neutralised by the anion, added base by the weak acid, so the pH barely moves.",
                "hint": "Common ion plus an acid/base pair."
              }
            ],
            "hard": [
              {
                "q": "A salt [[MX₂]] has [[Ksp = 1.8 × 10⁻⁶]]. Calculate its molar solubility.",
                "accept": [
                  "7.7e-3",
                  "0.0077",
                  "7.7×10⁻³",
                  "7.7x10^-3",
                  "7.7"
                ],
                "answer": "With solubility [[s]]: [[Ksp = (s)(2s)² = 4s³]], so [[s³ = 1.8×10⁻⁶ ÷ 4 = 4.5×10⁻⁷]] and [[s ≈ 7.7×10⁻³ mol/L]].",
                "hint": "Each mole gives one M²⁺ and two X⁻."
              }
            ]
          }
        }
      ]
    },
    {
      "id": "phys",
      "name": "Physics",
      "icon": "atom",
      "color": "#4338ca",
      "doc": "Physics L.O. 1st Term Grade 11 — 2020",
      "note": "This is the document you supplied, headed 2020. Two titles repeat (3 and 4 Direct Current Circuits; 6 and 7 Magnetic Fields & Forces), and no codes or weeks are printed. Check it against your school's list.",
      "los": [
        {
          "id": "phys-1",
          "code": "LO 1",
          "title": "General law of gravitation",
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
            "Newton's law: [[F = G m₁m₂ / r²]], an inverse square law in the separation.",
            "Field strength is [[g = GM / r²]] and falls with height; at Earth's surface [[g = 9.8 m/s²]].",
            "Orbital speed [[v = √(GM / r)]] and escape speed [[v_esc = √(2GM / R)]]: escape is √2 times the orbital value at the same radius.",
            "A satellite needs escape velocity to leave Earth's field entirely; below that it stays in orbit."
          ],
          "questions": {
            "easy": [
              {
                "q": "If the distance between two bodies doubles, what happens to the gravitational force?",
                "options": [
                  "It becomes a quarter",
                  "It becomes half",
                  "It doubles",
                  "It becomes four times larger"
                ],
                "correct": 0,
                "answer": "It becomes a quarter, because [[F ∝ 1/r²]].",
                "hint": "Distance is squared."
              }
            ],
            "medium": [
              {
                "q": "A planet has [[4]] times Earth's mass and [[2]] times its radius. What is the ratio of surface gravity to Earth's?",
                "accept": [
                  "1",
                  "1:1",
                  "equal"
                ],
                "answer": "[[g = GM/R²]], so the ratio is [[4 / 2² = 1]]: surface gravity is the same as Earth's.",
                "hint": "Put the numbers straight into the ratio."
              }
            ],
            "hard": [
              {
                "q": "Derive the orbital speed of a satellite at height [[h]] above the surface and say how it compares with a lower satellite.",
                "answer": "[[v = √(GM / (R + h))]]. As h increases the denominator grows, so speed falls: the closer satellite orbits faster and has a shorter period.",
                "hint": "Orbital radius is R + h."
              }
            ]
          }
        },
        {
          "id": "phys-2",
          "code": "LO 2",
          "title": "Electric fields and forces",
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
            "Coulomb's law: [[F = k q₁q₂ / r²]], proportional to both charges and inverse-square in separation.",
            "Field strength [[E = F/q = kQ/r²]], pointing away from positive charge and towards negative. Field lines leave positive charges and enter negative ones.",
            "Electrification happens by friction, conduction or induction; an electroscope identifies the sign of the charge.",
            "Electrostatic force is vastly stronger than gravity between small particles, and both obey an inverse square law."
          ],
          "questions": {
            "easy": [
              {
                "q": "Two charges of the same sign are placed near each other. What is the force between them? And if the signs are opposite?",
                "options": [
                  "Like charges repel; opposite charges attract",
                  "Like charges attract; opposite charges repel",
                  "There is no force in either case",
                  "Both cases attract"
                ],
                "correct": 0,
                "answer": "Like charges repel, opposite charges attract.",
                "hint": "Like repels."
              }
            ],
            "medium": [
              {
                "q": "How does an electroscope show that an object carries a negative charge?",
                "answer": "Bringing a negative object near the cap pushes electrons down into the leaves, so they spread apart. A positive object pulls electrons up and the leaves come together.",
                "hint": "Follow the electrons in the leaves."
              }
            ],
            "hard": [
              {
                "q": "Two equal-magnitude opposite charges form a dipole. Is there any point where the total field is zero? And for two equal like charges?",
                "answer": "For the dipole: between them both fields point the same way, and outside the nearer charge dominates, so there is no zero point on the axis. For two equal like charges the neutral point sits exactly halfway between them, where the two fields cancel.",
                "hint": "Draw the field direction from each charge at the point."
              }
            ]
          }
        },
        {
          "id": "phys-3",
          "code": "LO 3",
          "title": "Direct current: current, resistance and Ohm's law",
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
            "Current is the rate of charge flow [[I = Q/t]]; it keeps flowing only with an emf and a closed circuit.",
            "Ohm's law [[V = IR]], and [[R = ρL/A]]: resistance rises with length and falls with cross-sectional area, while ρ belongs to the material.",
            "A real cell has internal resistance, so terminal voltage is [[V = ε − Ir]]. A plot of V against I gives ε (intercept) and r (gradient).",
            "Ohmic materials give a straight V–I line; non-ohmic ones such as lamps and diodes do not."
          ],
          "questions": {
            "easy": [
              {
                "q": "A wire's length is doubled while its cross-sectional area stays the same. What happens to its resistance?",
                "options": [
                  "It doubles",
                  "It halves",
                  "It stays the same",
                  "It becomes four times larger"
                ],
                "correct": 0,
                "answer": "It doubles, because [[R ∝ L]].",
                "hint": "R = ρL/A."
              }
            ],
            "medium": [
              {
                "q": "A battery with [[ε = 12 V]] and [[r = 2 Ω]] is connected to a [[4 Ω]] resistor. Find the current and the terminal voltage.",
                "answer": "[[I = ε/(R+r) = 12/6 = 2 A]] and terminal voltage [[V = ε − Ir = 12 − 4 = 8 V]].",
                "hint": "Total resistance is R + r."
              }
            ],
            "hard": [
              {
                "q": "On a terminal-voltage against current graph, V is [[6 V]] at [[I = 0]] and [[4 V]] at [[I = 2 A]]. What are ε and r?",
                "answer": "[[ε = 6 V]] from the intercept. The gradient is [[(4 − 6)/2 = −1 Ω]], so the internal resistance is [[r = 1 Ω]].",
                "hint": "V = ε − Ir is a straight line."
              }
            ]
          }
        },
        {
          "id": "phys-4",
          "code": "LO 4",
          "title": "Resistor networks and Kirchhoff's laws",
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
            "Series: [[R = R₁ + R₂ + …]] and the same current flows through every resistor.",
            "Parallel: [[1/R = 1/R₁ + 1/R₂ + …]], the voltage is the same across each, and the total resistance is smaller than the smallest resistor.",
            "Kirchhoff's current law: currents into a junction equal currents out. Voltage law: the sum of potential differences round any closed loop is zero.",
            "The largest supply current comes from a parallel arrangement, the smallest from a series one."
          ],
          "questions": {
            "easy": [
              {
                "q": "Two resistors of [[6 Ω]] and [[3 Ω]] are connected in parallel. What is the total resistance?",
                "accept": [
                  "2",
                  "2 Ω"
                ],
                "answer": "[[1/R = 1/6 + 1/3 = 1/2]], so [[R = 2 Ω]].",
                "hint": "It is smaller than 3."
              }
            ],
            "medium": [
              {
                "q": "A [[6 Ω]] and a [[3 Ω]] resistor are in series with a [[9 V]] battery. Find the current and the voltage across each resistor.",
                "accept": [
                  "1 A",
                  "1"
                ],
                "answer": "[[R = 9 Ω]] and [[I = 9/9 = 1 A]]. The voltages are [[6 V]] across the 6 Ω and [[3 V]] across the 3 Ω.",
                "hint": "The current is the same in series."
              }
            ],
            "hard": [
              {
                "q": "A single loop has two cells and two resistors. Explain how Kirchhoff's laws solve it when the current direction is unknown.",
                "answer": "Assume a direction, then apply the voltage law round the loop: [[Σε = ΣIR]]. If the result is negative, the real current runs the other way. The method is valid either way because the signs correct the assumption.",
                "hint": "A negative answer means the opposite direction."
              }
            ]
          }
        },
        {
          "id": "phys-5",
          "code": "LO 5",
          "title": "Capacitors and inductors",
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
            "Capacitance [[C = Q/V]] rises with plate area and falls with separation; a dielectric between the plates increases it.",
            "Parallel: [[C = C₁ + C₂]] (more effective area). Series: [[1/C = 1/C₁ + 1/C₂]] (more effective separation).",
            "Charging and discharging follow an exponential curve with time constant [[τ = RC]].",
            "Stored energy: [[E = ½CV² = ½QV]]."
          ],
          "questions": {
            "easy": [
              {
                "q": "A [[4 µF]] capacitor is connected to [[10 V]]. What charge does it store?",
                "accept": [
                  "4e-5",
                  "4×10^-5",
                  "4×10⁻⁵",
                  "0.00004"
                ],
                "answer": "[[Q = CV = 4×10⁻⁶ × 10 = 4×10⁻⁵ C]].",
                "hint": "Q = CV."
              }
            ],
            "medium": [
              {
                "q": "Why do capacitors in parallel add directly while those in series add reciprocally?",
                "answer": "In parallel every capacitor sees the same voltage and the effective plate area increases, so capacitances add. In series every capacitor carries the same charge and the effective separation increases, so the reciprocals add and the total falls.",
                "hint": "Think area versus separation."
              }
            ],
            "hard": [
              {
                "q": "An RC circuit has [[R = 10 kΩ]] and [[C = 100 µF]]. Find the time constant and the fraction charged after [[2τ]].",
                "accept": [
                  "1",
                  "1 s"
                ],
                "answer": "[[τ = RC = 10⁴ × 10⁻⁴ = 1 s]]. After [[2τ]] the charge has reached [[1 − e⁻² ≈ 86%]] of its final value.",
                "hint": "q = Q(1 − e^(−t/τ))."
              }
            ]
          }
        },
        {
          "id": "phys-6",
          "code": "LO 6",
          "title": "Magnetic fields and their sources",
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
            "Field lines leave the north pole and enter the south pole, and crowd together where the field is strongest.",
            "Around a straight wire [[B = µ₀I / (2πr)]]; at the centre of a loop [[B = µ₀I / 2R]]; inside a solenoid [[B = µ₀nI]].",
            "Direction follows the right-hand (Ampere) rule: thumb along the current, fingers curl in the field direction.",
            "The neutral point between two parallel wires is where the total field is zero; its position depends on the size and direction of each current."
          ],
          "questions": {
            "easy": [
              {
                "q": "What is the shape of the magnetic field lines around a straight current-carrying wire?",
                "options": [
                  "Concentric circles around the wire in a plane perpendicular to it",
                  "Straight lines parallel to the wire",
                  "Lines leaving Earth's north pole",
                  "Circles in a plane parallel to the wire"
                ],
                "correct": 0,
                "answer": "Concentric circles in a plane perpendicular to the wire, with direction given by the right-hand rule.",
                "hint": "Circles, not straight lines."
              }
            ],
            "medium": [
              {
                "q": "The current in a straight wire doubles and the distance from it also doubles. What happens to the field?",
                "accept": [
                  "stays the same",
                  "unchanged",
                  "same",
                  "constant"
                ],
                "answer": "[[B ∝ I/r]], so doubling both leaves the field unchanged.",
                "hint": "B = µ₀I/2πr."
              }
            ],
            "hard": [
              {
                "q": "Two parallel wires carry currents in the same direction. Where is the neutral point?",
                "answer": "Between the wires, closer to the smaller current, because there the two fields point in opposite directions. At that point [[µ₀I₁/(2πx) = µ₀I₂/(2π(d−x))]], which is solved for x.",
                "hint": "The two fields must be equal and opposite."
              }
            ]
          }
        },
        {
          "id": "phys-7",
          "code": "LO 7",
          "title": "Magnetic force on charges and currents",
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
            "Force on a moving charge [[F = qvB sinθ]], perpendicular to both velocity and field, direction by the right-hand rule.",
            "Force on a current-carrying wire [[F = BIL sinθ]], and torque on a coil [[τ = N B I A sinθ]] — the basis of a motor.",
            "A motor converts electrical energy into rotation because of the torque on the coil in a magnetic field.",
            "A galvanometer becomes an ammeter with a small shunt in parallel, and a voltmeter with a large resistance in series."
          ],
          "questions": {
            "easy": [
              {
                "q": "A charge moves parallel to the magnetic field lines. What force acts on it?",
                "options": [
                  "Zero, because the motion is parallel to the field",
                  "Maximum, because the angle is zero",
                  "A constant force along the motion",
                  "A force along the field direction only"
                ],
                "correct": 0,
                "answer": "Zero, because [[F = qvB sinθ]] and [[sin 0 = 0]].",
                "hint": "The angle between v and B."
              }
            ],
            "medium": [
              {
                "q": "How do you convert a galvanometer into a voltmeter?",
                "answer": "Connect a large resistance in series with it, so most of the voltage drops across that resistance and only a small current passes through the meter.",
                "hint": "Series means a large resistance."
              }
            ],
            "hard": [
              {
                "q": "Explain why the torque on a coil in a magnetic field depends on angle, and when it is largest.",
                "answer": "[[τ = N B I A sinθ]], where θ is between the field and the normal to the coil plane. The torque is largest at [[θ = 90°]] (coil plane parallel to the field) and zero at [[θ = 0]]. In a motor the commutator reverses the current so the torque keeps the same sense.",
                "hint": "sinθ peaks at 90°."
              }
            ]
          }
        }
      ]
    },
    {
      "id": "math",
      "name": "Mathematics",
      "icon": "graph",
      "color": "#7c3aed",
      "doc": "Math: Grade 2, Semester 1 — Modeling with Functions",
      "note": "The first LO has no code or week printed in the document, so its code (MA.2.01) is inferred from the sequence. Three LOs (MA.2.03, MA.2.04, MA.2.05) are marked \"move to second semester\" beside the code in the document, and are kept here as printed.",
      "los": [
        {
          "id": "math-2-01",
          "code": "MA.2.01",
          "title": "Modeling with functions: polynomials and absolute value",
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
          "note": "The document prints no code or week for this LO; the code MA.2.01 is inferred from the sequence (the next one is MA.2.02).",
          "summary": [
            "A polynomial has the form [[f(x) = aₙxⁿ + … + a₁x + a₀]], and its degree [[n]] is the highest power. The degree sets the shape of the graph and the number of possible roots.",
            "Graph attributes: at most [[n − 1]] turning points; symmetry and end behaviour (even/odd) follow the degree and the leading coefficient.",
            "The absolute value function [[f(x) = |x|]] has a V shape and models distances and deviations. The inverse of a function can be found algebraically or graphically (reflection in [[y = x]]).",
            "Root tools: the remainder theorem, the factor theorem, the intermediate value theorem, the fundamental theorem of algebra, and Descartes' rule of signs."
          ],
          "questions": {
            "easy": [
              {
                "q": "What is the degree of [[f(x) = 3x⁴ − 2x + 7]], and how many roots can it have at most?",
                "accept": [
                  "4"
                ],
                "answer": "The degree is [[4]], so it can have at most [[4]] roots (real or complex).",
                "hint": "Highest power = maximum number of roots."
              }
            ],
            "medium": [
              {
                "q": "Find the remainder when [[x³ − 2x + 4]] is divided by [[x − 2]].",
                "accept": [
                  "8"
                ],
                "answer": "By the remainder theorem, [[f(2) = 8 − 4 + 4 = 8]]. The remainder is [[8]].",
                "hint": "Substitute x = 2."
              }
            ],
            "hard": [
              {
                "q": "A cubic has a positive leading coefficient and two real roots. Describe the graph's end behaviour and turning points.",
                "answer": "Odd degree with a positive leading coefficient: the graph rises to [[+∞]] as [[x → +∞]] and falls to [[−∞]] as [[x → −∞]]. A real-root count is usually odd (1 or 3), but a repeated root makes it even (2 here), and there is at most one turning point per degree step: two here.",
                "hint": "Odd degree means the two ends go opposite ways."
              }
            ]
          }
        },
        {
          "id": "math-2-02",
          "code": "MA.2.02",
          "week": "Week 05 - Week 06",
          "title": "Rational functions",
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
            "A rational function is one polynomial over another. Its domain is every number except the zeros of the denominator.",
            "A vertical asymptote appears at zeros of the denominator that cancellation does not remove. The horizontal asymptote is set by comparing the degrees of numerator and denominator.",
            "When the numerator's degree is exactly one more than the denominator's, an oblique (slant) asymptote appears, found by long division.",
            "Simplifying removes common factors; a factor removed from the denominator leaves a hole, not an asymptote."
          ],
          "questions": {
            "easy": [
              {
                "q": "What is the domain of [[f(x) = 1/(x − 3)]]?",
                "options": [
                  "All real numbers except 3",
                  "All real numbers",
                  "Numbers greater than 3",
                  "All numbers except zero"
                ],
                "correct": 0,
                "answer": "All real numbers except [[x = 3]], where there is a vertical asymptote.",
                "hint": "The denominator cannot be zero."
              }
            ],
            "medium": [
              {
                "q": "Find the horizontal asymptote of [[f(x) = (2x² + 1)/(x² − 4)]].",
                "accept": [
                  "y=2",
                  "y = 2",
                  "2"
                ],
                "answer": "The degrees are equal, so the horizontal asymptote is [[y = 2/1 = 2]].",
                "hint": "Ratio of the leading coefficients."
              }
            ],
            "hard": [
              {
                "q": "Simplify [[(x² − 9)/(x² + x − 12)]] and state its asymptotes and holes.",
                "answer": "Numerator [[(x−3)(x+3)]], denominator [[(x+4)(x−3)]], so [[f(x) = (x+3)/(x+4)]] with [[x ≠ 3]]. There is a hole at [[x = 3]], a vertical asymptote at [[x = −4]], and a horizontal asymptote [[y = 1]].",
                "hint": "Factor first, then look at the denominator."
              }
            ]
          }
        },
        {
          "id": "math-2-03",
          "code": "MA.2.03",
          "week": "Week 07 - Week 10",
          "title": "Permutations, combinations and the binomial theorem",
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
          "note": "The document marks this code \"move to second semester\".",
          "summary": [
            "Fundamental counting principle: for successive choices, the number of ways is the product of the number of choices at each step.",
            "Permutations [[nPr = n!/(n−r)!]] when order matters; combinations [[nCr = n!/(r!(n−r)!)] ] when order does not.",
            "With repeated elements, divide by the factorial of each repetition: [[n!/(n₁!n₂!…)]].",
            "The deciding question is always: does order matter? If yes, permutations; if no, combinations."
          ],
          "questions": {
            "easy": [
              {
                "q": "In how many ways can [[4]] different books be arranged on a shelf?",
                "accept": [
                  "24"
                ],
                "answer": "[[4! = 24]] ways.",
                "hint": "A full permutation."
              }
            ],
            "medium": [
              {
                "q": "In how many ways can [[3]] students be chosen from [[10]] to form a committee?",
                "accept": [
                  "120"
                ],
                "answer": "[[10C3 = 10!/(3!·7!) = 120]] ways.",
                "hint": "Order does not matter."
              }
            ],
            "hard": [
              {
                "q": "How many different words can be formed from the letters of [[LEVEL]]?",
                "accept": [
                  "30"
                ],
                "answer": "[[5!/(2!·2!) = 120/4 = 30]], because [[L]] repeats twice and [[E]] repeats twice.",
                "hint": "Divide by the factorial of each repeated letter."
              }
            ]
          }
        },
        {
          "id": "math-2-04",
          "code": "MA.2.04",
          "week": "Week 11 - Week 11",
          "title": "The binomial theorem",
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
          "note": "The document marks this code \"move to second semester\".",
          "summary": [
            "Binomial theorem: [[(x + y)ⁿ = Σ nCr x^(n−r) y^r]] for [[r = 0]] to [[n]].",
            "The coefficients are row [[n]] of Pascal's triangle, and each row sums to [[2ⁿ]].",
            "The expansion has [[n + 1]] terms; powers of x fall and powers of y rise by one from term to term.",
            "The general term [[T_(r+1) = nCr x^(n−r) y^r]] finds one term without expanding everything."
          ],
          "questions": {
            "easy": [
              {
                "q": "Expand [[(x + 1)³]].",
                "accept": [
                  "x^3+3x^2+3x+1",
                  "x³ + 3x² + 3x + 1"
                ],
                "answer": "[[x³ + 3x² + 3x + 1]].",
                "hint": "Third Pascal row: 1 3 3 1."
              }
            ],
            "medium": [
              {
                "q": "What is the fourth term in the expansion of [[(x + 2)⁵]]?",
                "accept": [
                  "80x^2",
                  "80x²",
                  "80 x²"
                ],
                "answer": "The fourth term has [[r = 3]]: [[5C3 x² 2³ = 10 × 8 x² = 80x²]].",
                "hint": "T_(r+1) with r = 3."
              }
            ],
            "hard": [
              {
                "q": "What is the sum of the coefficients in the expansion of [[(2x − 1)⁶]]?",
                "accept": [
                  "1"
                ],
                "answer": "The sum of the coefficients is the value of the expansion at [[x = 1]], which is [[(2 − 1)⁶ = 1]].",
                "hint": "Substitute x = 1."
              }
            ]
          }
        },
        {
          "id": "math-2-05",
          "code": "MA.2.05",
          "week": "Week 12 - Week 14",
          "title": "Probability",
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
          "note": "The document marks this code \"move to second semester\".",
          "summary": [
            "Probability is a number between [[0]] and [[1]]: [[P = favourable outcomes / total outcomes]] in a uniform model.",
            "Independent events: [[P(A and B) = P(A) × P(B)]]. Mutually exclusive events: [[P(A or B) = P(A) + P(B)]].",
            "Conditional probability [[P(B|A)]] changes the denominator to the outcomes possible once A has happened.",
            "Expected value is the sum of (each outcome × its probability); it is used in genetics and risk estimates."
          ],
          "questions": {
            "easy": [
              {
                "q": "What is the probability of an even number when a die is rolled?",
                "accept": [
                  "1/2",
                  "0.5",
                  "50%"
                ],
                "answer": "[[3/6 = 1/2]], because the even outcomes are [[2, 4, 6]].",
                "hint": "Count the favourable outcomes."
              }
            ],
            "medium": [
              {
                "q": "A fair coin is tossed twice. What is the probability of heads both times?",
                "accept": [
                  "1/4",
                  "0.25",
                  "25%"
                ],
                "answer": "The tosses are independent: [[1/2 × 1/2 = 1/4]].",
                "hint": "Multiply the probabilities."
              }
            ],
            "hard": [
              {
                "q": "Two carrier parents (Aa × Aa). What is the probability that two of three children are carriers (Aa)?",
                "accept": [
                  "3/8",
                  "0.375"
                ],
                "answer": "The probability of Aa in one child is [[1/2]]. Using the binomial: [[3C2 (1/2)²(1/2)¹ = 3 × 1/8 = 3/8]].",
                "hint": "A binomial distribution over 3 children."
              }
            ]
          }
        }
      ]
    },
    {
      "id": "mech",
      "name": "Mechanics",
      "icon": "gear",
      "color": "#b45309",
      "doc": "Mechanics: Grade 2, Semester 1 — Change, Equilibrium and Cycles",
      "los": [
        {
          "id": "mech-2-01",
          "code": "ME.2.01",
          "week": "Week 01 - Week 04",
          "title": "Modeling the force of friction in Newtonian problems",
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
            "Static friction holds a body still and can rise to a maximum [[f_s(max) = µ_s N]]. Kinetic friction opposes a body already moving, with [[f_k = µ_k N]], smaller than the static maximum.",
            "The normal force [[N]] is not always [[mg]]: on a slope [[N = mg cosθ]], and an angled applied force changes it.",
            "The angle of friction satisfies [[tan θ = µ]]; it is measured in practice by tilting the surface until the body just starts to slide.",
            "The free-body diagram is the basis of the solution: every force on the body, resolved parallel and perpendicular to the surface."
          ],
          "questions": {
            "easy": [
              {
                "q": "What is the difference between static and kinetic friction?",
                "options": [
                  "Static friction prevents motion from starting and has a maximum; kinetic friction opposes motion already happening and is smaller",
                  "Static is always smaller than kinetic",
                  "Both resist motion with the same value",
                  "Kinetic acts only on stationary bodies"
                ],
                "correct": 0,
                "answer": "Static friction acts on a body at rest, prevents motion from starting, and can rise to a maximum [[µ_s N]]. Kinetic friction acts on a body already moving, is roughly constant at [[µ_k N]], and is smaller than the static maximum.",
                "hint": "One before motion, one after."
              }
            ],
            "medium": [
              {
                "q": "A [[10 kg]] box sits on a horizontal floor with [[µ_s = 0.4]]. What is the smallest horizontal force that moves it? (g = 10)",
                "accept": [
                  "40",
                  "40 N",
                  "40N"
                ],
                "answer": "Normal force [[N = mg = 100 N]]. Maximum static friction [[f_s = 0.4 × 100 = 40 N]], so a force just above [[40 N]] moves it.",
                "hint": "f = µN."
              }
            ],
            "hard": [
              {
                "q": "A body slides down a [[30°]] incline at constant speed. What is the coefficient of kinetic friction?",
                "accept": [
                  "0.58",
                  "0.577",
                  "tan30",
                  "0.5774"
                ],
                "answer": "Constant speed means the forces balance: [[mg sinθ = µ_k mg cosθ]], so [[µ_k = tan 30° ≈ 0.58]].",
                "hint": "tanθ comes from equating the two components."
              }
            ]
          }
        },
        {
          "id": "mech-2-02",
          "code": "ME.2.02",
          "week": "Week 05 - Week 07",
          "title": "Work using the scalar product of vectors",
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
            "The dot product [[A·B = AB cosθ]] gives a scalar. The cross product [[A×B = AB sinθ]] gives a vector perpendicular to the plane containing both.",
            "Work [[W = F·d = Fd cosθ]]: zero when the force is perpendicular to the motion, largest when the force points along it.",
            "The projection of A on B has length [[A cosθ]], which links the dot product to the lengths and the angle between the vectors.",
            "The two products are not equivalent: one returns a single magnitude, the other a magnitude and a perpendicular direction, so each suits different problems."
          ],
          "questions": {
            "easy": [
              {
                "q": "A horizontal force of [[10 N]] moves a body [[3 m]] horizontally. Find the work.",
                "accept": [
                  "30",
                  "30 J",
                  "30J"
                ],
                "answer": "[[W = Fd cos0 = 10 × 3 = 30 J]].",
                "hint": "The angle is zero."
              }
            ],
            "medium": [
              {
                "q": "A force of [[20 N]] makes [[60°]] with the direction of motion, and the body moves [[5 m]]. Find the work.",
                "accept": [
                  "50",
                  "50 J",
                  "50J"
                ],
                "answer": "[[W = 20 × 5 × cos60 = 100 × 0.5 = 50 J]].",
                "hint": "cos60 = 0.5."
              }
            ],
            "hard": [
              {
                "q": "Given [[A = 3i + 4j]] and [[B = 2i − j]], find [[A·B]] and the angle between them.",
                "answer": "[[A·B = 3×2 + 4×(−1) = 6 − 4 = 2]]. The lengths are [[|A| = 5]] and [[|B| = √5]], so [[cosθ = 2/(5√5) ≈ 0.179]] and [[θ ≈ 79.7°]].",
                "hint": "Multiply components, then cosθ = A·B / |A||B|."
              }
            ]
          }
        },
        {
          "id": "mech-2-03",
          "code": "ME.2.03",
          "week": "Week 08 - Week 10",
          "title": "The work-energy theorem",
          "outcome": "Students will be able to apply the work-energy theorem to analyze the state of an object subject to a variety of forces.",
          "concepts": [
            "Work-Energy Theorem"
          ],
          "skills": [
            "Calculate work done by various forces on an object, and determine the kinetic energy change of the object"
          ],
          "essentialQuestion": "How does work affect our life?",
          "summary": [
            "Work-energy theorem: the net work on a body equals its change in kinetic energy, [[W_net = ΔKE = ½mv² − ½mu²]].",
            "Work can be positive (speed rises) or negative (friction drains kinetic energy).",
            "Kinetic energy is [[KE = ½mv²]], proportional to the square of speed, so doubling speed quadruples the energy.",
            "A force perpendicular to the motion, such as gravity on a horizontal path, does zero work."
          ],
          "questions": {
            "easy": [
              {
                "q": "A [[2 kg]] body moves at [[3 m/s]]. Find its kinetic energy.",
                "accept": [
                  "9",
                  "9 J",
                  "9J"
                ],
                "answer": "[[KE = ½ × 2 × 9 = 9 J]].",
                "hint": "½mv²."
              }
            ],
            "medium": [
              {
                "q": "A [[1000 kg]] car at [[10 m/s]] brakes to a stop in [[25 m]]. Find the average braking force.",
                "accept": [
                  "2000",
                  "2000 N",
                  "2000N",
                  "2×10^3"
                ],
                "answer": "[[ΔKE = ½ × 1000 × 100 = 50000 J]]. Work is [[F × 25]], so [[F = 50000/25 = 2000 N]] opposing the motion.",
                "hint": "W = ΔKE."
              }
            ],
            "hard": [
              {
                "q": "A box is pushed up a slope and slides back to the same point. What is the total work done by friction over the round trip?",
                "answer": "Friction opposes motion both ways, so its work is negative going up and negative coming down: [[W = −f·d − f·d = −2fd]]. That is why the mechanical energy does not come back and the box ends up stopping.",
                "hint": "Friction always opposes motion."
              }
            ]
          }
        },
        {
          "id": "mech-2-04",
          "code": "ME.2.04",
          "week": "Week 11 - Week 12",
          "title": "Conservation of mechanical energy",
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
            "With no friction, total mechanical energy is constant: [[KE + PE_g + PE_s = constant]].",
            "Gravitational potential energy [[PE = mgh]] and spring potential energy [[PE_s = ½kx²]].",
            "Energy changes form: a falling body turns PE into KE, and a compressed spring turns elastic energy into motion.",
            "With friction, mechanical energy falls and the difference becomes heat. Total energy is conserved; mechanical energy is not."
          ],
          "questions": {
            "easy": [
              {
                "q": "A [[2 kg]] mass is at a height of [[5 m]]. Find its potential energy. (g = 10)",
                "accept": [
                  "100",
                  "100 J",
                  "100J"
                ],
                "answer": "[[PE = 2 × 10 × 5 = 100 J]].",
                "hint": "mgh."
              }
            ],
            "medium": [
              {
                "q": "A ball is dropped from [[5 m]]. Find its speed just before it lands, ignoring friction.",
                "accept": [
                  "10",
                  "10 m/s",
                  "10 m s"
                ],
                "answer": "[[mgh = ½mv²]], so [[v = √(2gh) = √100 = 10 m/s]]. The mass cancels out.",
                "hint": "The mass cancels from the equation."
              }
            ],
            "hard": [
              {
                "q": "A spring with [[k = 200 N/m]] is compressed [[0.1 m]] and pushes a [[0.5 kg]] mass along a smooth surface. Find the mass's speed after it leaves the spring.",
                "accept": [
                  "2",
                  "2 m/s"
                ],
                "answer": "[[½kx² = ½mv²]], so [[0.5 × 200 × 0.01 = 0.5 × 0.5 × v²]], giving [[1 = 0.25v²]] and [[v = 2 m/s]].",
                "hint": "Spring energy = kinetic energy."
              }
            ]
          }
        },
        {
          "id": "mech-2-05",
          "code": "ME.2.05",
          "week": "Week 13 - Week 14",
          "title": "Power and energy transfer",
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
            "Power is the rate of energy transfer, [[P = W/t]], measured in watts, which are joules per second.",
            "The second form [[P = Fv cosθ]] handles maximum-speed problems: at constant speed the driving force equals the resisting force, so [[P = Fv]].",
            "A car's maximum speed follows from engine power and resisting force: [[v_max = P/F]].",
            "Power measures how fast work is done, not how much. Two engines can do the same work in different times."
          ],
          "questions": {
            "easy": [
              {
                "q": "An engine does [[600 J]] of work in [[3 s]]. Find its power.",
                "accept": [
                  "200",
                  "200 W",
                  "200W"
                ],
                "answer": "[[P = 600/3 = 200 W]].",
                "hint": "W/t."
              }
            ],
            "medium": [
              {
                "q": "A [[2 kW]] motor lifts a mass at a steady [[2 m/s]]. Find the lifting force.",
                "accept": [
                  "1000",
                  "1000 N",
                  "1000N"
                ],
                "answer": "[[P = Fv]], so [[F = 2000/2 = 1000 N]].",
                "hint": "P = Fv at constant speed."
              }
            ],
            "hard": [
              {
                "q": "A car's engine delivers [[40 kW]] against a total resisting force of [[800 N]]. Find its maximum speed, and say what happens if air resistance increases.",
                "accept": [
                  "50",
                  "50 m/s"
                ],
                "answer": "[[v = P/F = 40000/800 = 50 m/s]]. If resistance rises, the maximum speed falls, because the power is fixed while the force needed is larger.",
                "hint": "P = Fv."
              }
            ]
          }
        }
      ]
    },
    {
      "id": "bio",
      "name": "Biology",
      "icon": "dna",
      "color": "#15803d",
      "doc": "Biology: Grade 2, Semester 1 — Genetically Modified Food",
      "los": [
        {
          "id": "bio-2-01",
          "code": "BI.2.01",
          "week": "Week 01 - Week 01",
          "title": "Evaluating the trade-offs of genetically modified food",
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
          "subCodes": [
            "HSS-Bi 2.02.04",
            "HSS-Bi 2.02.05"
          ],
          "summary": [
            "Genetically modified organisms (GMOs) carry useful traits such as disease resistance, drought tolerance and higher nutritional value, which support the economy and the food supply.",
            "The trade-offs: higher yield and lower cost against unintended risks to people and ecosystems, such as gene transfer or harm to non-target insects.",
            "The judgement must rest on evidence, not opinion: every claim needs evidence from an experiment or a study, and a position is stronger when it names the risks it accepts.",
            "Egyptian context: drought and water scarcity give drought-tolerance traits real economic weight."
          ],
          "questions": {
            "easy": [
              {
                "q": "Which pair of traits is added to crops by genetic engineering?",
                "options": [
                  "Disease resistance and drought tolerance",
                  "Thicker stems and deeper roots",
                  "Longer shelf life and brighter colour",
                  "Faster germination and taller stems"
                ],
                "correct": 0,
                "answer": "Disease resistance and drought tolerance, both from the document's beneficial characteristics list, along with higher nutritional value.",
                "hint": "From the Beneficial characteristics list."
              }
            ],
            "medium": [
              {
                "q": "What is the difference between an intended and an unintended consequence of using a GMO? Give an example of each.",
                "answer": "Intended: an insect-resistant crop, so less pesticide is used. Unintended: resistant insects appearing, harm to useful insects such as bees, or the gene spreading to neighbouring crops.",
                "hint": "What we planned versus what actually happened."
              }
            ],
            "hard": [
              {
                "q": "An Egyptian farmer wants to grow a drought-tolerant GM crop. How would you evaluate that decision with evidence? Give at least two criteria.",
                "answer": "First, evidence of higher yield under limited water: field trials, not just lab work. Second, the gene's effect on non-target organisms and local biodiversity. You could add whether the seed is affordable for the farmer and whether a regulatory framework allows growing and selling it. The decision has to weigh economic benefit against environmental risk.",
                "hint": "Yield evidence, environmental effect, regulation."
              }
            ]
          }
        },
        {
          "id": "bio-2-02",
          "code": "BI.2.02",
          "week": "Week 02 - Week 03",
          "title": "Modeling genetic modification and how new genetic material is inherited",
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
          "subCodes": [
            "HSS-Bi 2.02.6",
            "HSS-Bi 2.0.7",
            "HSS-Bi 2.0.8",
            "HSS-BI 2.01.11"
          ],
          "summary": [
            "A plasmid is a small ring of DNA in a bacterium used as a vector: the wanted gene is inserted into it and it is put back into the bacterium (transformation).",
            "Bacterial transformation needs sterile technique to avoid contamination, and the bacteria that took up the gene are selected on a selective medium.",
            "Mitosis is how body cells pass on genetic material: chromosomes duplicate, then separate, so both daughter cells match the parent.",
            "Observations and data drive the conclusion: record results, look for trends, and state a conclusion built on evidence."
          ],
          "questions": {
            "easy": [
              {
                "q": "What is the role of a plasmid in genetic modification?",
                "options": [
                  "A vector that carries the wanted gene into the bacterium",
                  "An enzyme that cuts DNA",
                  "A selective medium for growing bacteria",
                  "A marker that colours modified cells"
                ],
                "correct": 0,
                "answer": "It is a vector that carries the wanted gene into the bacterium.",
                "hint": "A small ring of DNA."
              }
            ],
            "medium": [
              {
                "q": "Why is sterile technique used in a bacterial transformation experiment?",
                "answer": "To stop other microbes contaminating the culture, which would change the results and make the conclusion unreliable. Contaminants also grow faster and can hide the colonies you need.",
                "hint": "Contamination changes the result."
              }
            ],
            "hard": [
              {
                "q": "How does mitosis make sure the new gene stays in every cell of a modified plant?",
                "answer": "Once the gene is in a cell, mitosis duplicates every chromosome (including the one carrying the gene) before division, so each daughter cell gets a complete matching copy. Every new cell therefore carries the gene; if the modified cell is a reproductive cell, the gene can pass to offspring.",
                "hint": "Chromosomes duplicate before division."
              }
            ]
          }
        },
        {
          "id": "bio-2-03",
          "code": "BI.2.03",
          "week": "Week 04 - Week 06",
          "title": "DNA structure, replication and gene expression",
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
          "summary": [
            "DNA is a polymer of nucleotides, each built from deoxyribose sugar, a phosphate and a nitrogenous base; A pairs with T and G with C, which makes the strands complementary.",
            "The double helix and the hydrogen bonds between bases allow exact copying: replication is semiconservative, because each old strand is the template for a new one.",
            "Gene expression: transcription of DNA into mRNA, then translation on the ribosome into a chain of amino acids, which is a protein.",
            "RNA types: mRNA carries the message, tRNA carries amino acids, rRNA makes up the ribosome."
          ],
          "questions": {
            "easy": [
              {
                "q": "One DNA strand reads [[A T G C]]. What is the complementary strand?",
                "accept": [
                  "TACG",
                  "T A C G"
                ],
                "answer": "[[T A C G]], since A pairs with T and G pairs with C.",
                "hint": "Base pairing rules."
              }
            ],
            "medium": [
              {
                "q": "Why is replication described as semiconservative?",
                "answer": "Because each new DNA molecule keeps one old strand and one new strand, so the original information survives in every copy.",
                "hint": "Old plus new."
              }
            ],
            "hard": [
              {
                "q": "Explain how DNA's structure makes copying accurate, and what happens if a base changes.",
                "answer": "Base pairing and the hydrogen bonds let each strand specify the new one exactly, and the polymerase checks and corrects errors. If a base changes (a mutation), the codon may code for a different amino acid or translation may stop, which changes the protein and possibly the trait.",
                "hint": "Complementary pairing plus polymerase proofreading."
              }
            ]
          }
        },
        {
          "id": "bio-2-04",
          "code": "BI.2.04",
          "week": "Week 07 - Week 08",
          "title": "The steps of making a genetic modification and detecting it",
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
          "subCodes": [
            "HSS-Bi 2.02.02",
            "HSS-Bi 2.02.03",
            "HSS-BI 2.02.11",
            "HSS-BI 2.02.12"
          ],
          "summary": [
            "Steps of making a GMO: identify the wanted gene, isolate it, build a DNA construct with a marker, deliver it into the organism (gene gun, bacteria or virus), then raise the transformed organisms on a selective medium.",
            "Electrophoresis separates DNA fragments by size on a gel, so you can compare the band pattern of a modified sample with an unmodified one.",
            "Markers give a way to tell which cells actually took up the gene.",
            "Decisions about GMO use involve trade-offs, and every perspective has to be weighed against the evidence."
          ],
          "questions": {
            "easy": [
              {
                "q": "Which set lists three ways of delivering a gene into a cell?",
                "options": [
                  "Gene gun, bacterial transformation, viral delivery",
                  "Centrifugation, filtration, distillation",
                  "Electrophoresis, PCR, karyotyping",
                  "Transcription, translation, replication"
                ],
                "correct": 0,
                "answer": "Gene gun, bacterial transformation, and viral delivery.",
                "hint": "From the DNA construct insertion list."
              }
            ],
            "medium": [
              {
                "q": "How does electrophoresis help you tell whether a plant is genetically modified?",
                "answer": "If the inserted gene is present, extra bands of a particular size appear that the unmodified plant does not have. Comparing the band patterns of the two samples confirms the gene.",
                "hint": "Compare the bands of two samples."
              }
            ],
            "hard": [
              {
                "q": "How do you make sure only the bacteria that took up the plasmid will grow?",
                "answer": "The plasmid carries a selectable marker, for example an antibiotic-resistance gene. Growing the bacteria on a medium containing that antibiotic kills the ones without the plasmid and lets the ones with it grow. A second marker, such as colour or fluorescence, can confirm the wanted gene itself rather than just the plasmid.",
                "hint": "Selective medium means antibiotic."
              }
            ]
          }
        },
        {
          "id": "bio-2-05",
          "code": "BI.2.05",
          "week": "Week 09 - Week 10",
          "title": "Selective breeding versus genetic modification, and Punnett squares",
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
          "subCodes": [
            "HSS-BI 1.05.01",
            "HSS-BI 1.05.02",
            "HSS-BI 1.05.03",
            "HSS-Bi 2.02.09",
            "HSS-Bi 2.02.10",
            "HSS-Bi 2.02.11"
          ],
          "summary": [
            "A gene is the unit of inheritance and an allele is a version of it. A homozygote has two identical alleles and a heterozygote has two different ones.",
            "A Punnett square predicts the genotypic and phenotypic ratios of the offspring; Mendel's first law (segregation) and second law (independent assortment) underlie the prediction.",
            "Selective breeding mates individuals with wanted traits over many generations; genetic modification moves a known gene directly.",
            "Patterns of dominance: complete dominance, incomplete dominance (a blend), and codominance (both traits show)."
          ],
          "questions": {
            "easy": [
              {
                "q": "An individual is Aa for seed colour. What is Aa, and what is the visible colour called?",
                "options": [
                  "Aa is the genotype; the visible colour is the phenotype",
                  "Aa is the phenotype; the visible colour is the genotype",
                  "Both are the genotype",
                  "Both are the phenotype"
                ],
                "correct": 0,
                "answer": "Aa is the genotype (the alleles) and the visible colour is the phenotype (the trait you can see).",
                "hint": "Genes versus visible trait."
              }
            ],
            "medium": [
              {
                "q": "In an [[Aa × Aa]] cross, what is the phenotypic ratio if A is completely dominant?",
                "accept": [
                  "3:1",
                  "3 to 1"
                ],
                "answer": "[[3:1]] (3 dominant : 1 recessive), with genotypes [[1 AA : 2 Aa : 1 aa]].",
                "hint": "A 2×2 Punnett square."
              }
            ],
            "hard": [
              {
                "q": "Plan a cross to produce an Egyptian wheat with two wanted traits (rust resistance and high yield) by selective breeding, and name one step needed before large-scale planting.",
                "answer": "Choose two parents, one carrying trait A (rust resistance) and one carrying trait B (high yield). Cross them: the [[F1]] are all heterozygous [[AaBb]]. Cross F1 together, examine the [[F2]] and select individuals with both traits (about [[9/16]] if the genes are independent). After several generations of selection you have a stable line, and before large-scale planting you need a field trial to confirm both traits hold under local conditions.",
                "hint": "F1, then F2, then repeated selection."
              }
            ]
          }
        },
        {
          "id": "bio-2-06",
          "code": "BI.2.06",
          "week": "Week 11 - Week 12",
          "title": "Sex chromosomes and chromosomal abnormalities",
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
          "subCodes": [
            "HSS-Bi 2.02.08",
            "HSS-BI 1.05.04",
            "HSS-BI 1.05.05",
            "HSS-BI 1.05.06",
            "HSS-BI 2.03.01",
            "HSS-BI 2.03.02"
          ],
          "summary": [
            "Sex-linked traits sit mostly on the X chromosome, so boys (XY) show recessive traits more often than girls (XX).",
            "Variation comes from independent assortment of chromosomes, crossing over, and random fertilisation.",
            "Meiosis produces haploid gametes, and fertilisation restores the diploid number.",
            "A karyotype is a picture of all the chromosomes arranged in order; it reveals numerical or structural abnormalities, such as an extra chromosome."
          ],
          "questions": {
            "easy": [
              {
                "q": "Why do recessive sex-linked traits show up more often in males?",
                "options": [
                  "A male has one X, so a recessive allele shows at once",
                  "A male has two X chromosomes, so it shows more",
                  "A female inherits nothing from her father",
                  "The Y chromosome is stronger than the X"
                ],
                "correct": 0,
                "answer": "A male has a single X, so a recessive allele on it shows immediately, while a female has two X chromosomes and needs the recessive allele on both.",
                "hint": "XY versus XX."
              }
            ],
            "medium": [
              {
                "q": "A carrier mother (XᶜX) and an unaffected father (XY). What is the chance a son is colour blind?",
                "answer": "Sons take their X from the mother: [[50%]] get [[Xᶜ]] and are colour blind, [[50%]] are unaffected. Daughters are not colour blind, but half of them can be carriers.",
                "hint": "A son takes Y from the father."
              }
            ],
            "hard": [
              {
                "q": "Explain how crossing over increases variation, and how a karyotype reveals a chromosomal abnormality.",
                "answer": "Crossing over happens in prophase I of meiosis, when non-sister chromatids swap segments, producing new allele combinations on one chromosome and so more varied gametes. A karyotype arranges the chromosomes by size and shape, so any extra, missing or rearranged chromosome stands out against the normal pattern, such as the extra chromosome 21 in Down syndrome.",
                "hint": "Segment swapping plus arranged chromosomes."
              }
            ]
          }
        },
        {
          "id": "bio-2-07",
          "code": "BI.2.07",
          "week": "Week 13 - Week 14",
          "title": "Genomics and pedigree analysis",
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
          "subCodes": [
            "HSS-BI 1.05.07",
            "HSS-BI 1.05.08",
            "HSS-Bi 2.02.13",
            "HSS-Bi 2.02.14",
            "HSS-Bi 2.02.15",
            "HSS-Bi 2.02.16"
          ],
          "summary": [
            "The genome is all the genetic material of an organism; the Human Genome Project sequenced human DNA and identified its genes.",
            "Genomics helps health (diagnosing genetic disease), biodiversity, alternative energy, and sustainable agriculture.",
            "A pedigree shows how a trait passes between generations, and from it you infer whether the trait is dominant or recessive and whether it is sex-linked.",
            "A pedigree conclusion must be logical: each generation tests the hypothesis, and one individual who contradicts it forces the hypothesis to be rejected or revised."
          ],
          "questions": {
            "easy": [
              {
                "q": "What is a pedigree used for?",
                "options": [
                  "It shows how a trait or genetic disease passes between generations of a family",
                  "It determines the sequence of DNA bases",
                  "It calculates the mutation rate in a genome",
                  "It measures gene expression in a cell"
                ],
                "correct": 0,
                "answer": "It shows how a trait or genetic disease passes between family members across generations, which helps identify the pattern of inheritance.",
                "hint": "Squares and circles across generations."
              }
            ],
            "medium": [
              {
                "q": "Two unaffected parents have a daughter with a genetic disease. Which pattern of inheritance fits?",
                "options": [
                  "Recessive, with both parents carriers",
                  "Dominant, with one parent affected",
                  "Codominant, with both traits showing",
                  "It cannot be inherited"
                ],
                "correct": 0,
                "answer": "Recessive: both parents are carriers (heterozygotes) with the trait hidden, and it appeared in the daughter. It cannot be dominant, since then one parent would have been affected.",
                "hint": "The trait skipped a generation."
              }
            ],
            "hard": [
              {
                "q": "How can genomics help solve a sustainability problem in Egypt? Give two examples with an explanation.",
                "answer": "First, breeding crops that tolerate salinity and drought by identifying tolerance genes in other organisms or local varieties, so yield rises with less water. Second, using genomics to monitor biodiversity and animal health, such as detecting genetic disease in livestock to improve production. Both need genomic evidence plus field testing before a decision.",
                "hint": "Agriculture plus animal health or biodiversity."
              }
            ]
          }
        }
      ]
    },
    {
      "id": "es",
      "name": "Earth Science",
      "icon": "globe",
      "color": "#0369a1",
      "doc": "Earth Science: Grade 2, Semester 1 — Change, Equilibrium and Cycles",
      "note": "The document prints these codes with the CH prefix (CH.2.01 … CH.2.08), the same prefix as the Chemistry codes, even though the content is Earth Science. The codes are kept exactly as printed. CH.2.06 and CH.2.07 are both printed on Week 11 - Week 12.",
      "los": [
        {
          "id": "earth-2-01",
          "code": "CH.2.01",
          "week": "Week 01 - Week 02",
          "title": "Properties of water and its pathways through Earth's systems",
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
            "Water covers most of Earth's surface and behaves unusually: a high heat capacity (it stores and releases a lot of energy), it expands on freezing, and it is a strong solvent.",
            "Water distribution: [[97%]] is salt water in the oceans and [[3%]] is fresh, most of it locked in ice, which is why fresh water is scarce.",
            "The water cycle: evaporation, condensation, precipitation, surface runoff and infiltration into groundwater, moving water between reservoirs.",
            "In Egypt, any change in climate, dams or groundwater withdrawal acts directly on the water available."
          ],
          "questions": {
            "easy": [
              {
                "q": "What percentage of Earth's water is fresh, and where is most of it?",
                "accept": [
                  "3",
                  "3%"
                ],
                "answer": "About [[3%]] is fresh, and most of it is locked in ice and glaciers.",
                "hint": "The oceans hold 97%."
              }
            ],
            "medium": [
              {
                "q": "Why does water's high heat storage matter for climate?",
                "answer": "Water can absorb a lot of solar energy without its temperature rising much, then release it slowly, so it moderates coastal temperatures and narrows the day-night range.",
                "hint": "High heat capacity."
              }
            ],
            "hard": [
              {
                "q": "If global temperature rises, what happens to Egypt's fresh water distribution? Explain in two steps.",
                "answer": "Higher heat increases evaporation and the water vapour in the atmosphere and shifts rainfall patterns, so water falls in some regions and rises in others. In Egypt, water demand rises with heat, rainfall over the Nile sources can change, and a higher sea level threatens the Delta with salt intrusion into the aquifer. The result is less water that is also more saline.",
                "hint": "Evaporation, then rainfall, then Delta salinity."
              }
            ]
          }
        },
        {
          "id": "earth-2-02",
          "code": "CH.2.02",
          "week": "Week 03 - Week 04",
          "title": "Water reservoirs and the factors that affect them",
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
            "Water is stored in surface reservoirs (lakes, dams) or underground in aquifers, and each has different controlling factors.",
            "Surface storage is governed by rainfall, evaporation and withdrawal; groundwater by recharge, pumping rate and contamination.",
            "Human use varies by activity: agriculture consumes the most, then industry, then domestic use.",
            "Reading water analysis data for surface and subsurface samples shows the difference in quality and salinity between reservoirs."
          ],
          "questions": {
            "easy": [
              {
                "q": "Which pair are natural fresh water reservoirs?",
                "options": [
                  "Rivers and lakes",
                  "Oceans and seas",
                  "The atmosphere and clouds only",
                  "Salt flats and lagoons"
                ],
                "correct": 0,
                "answer": "Rivers and lakes on the surface, and groundwater underground, along with ice. Oceans hold salt water, not fresh.",
                "hint": "Surface fresh water."
              }
            ],
            "medium": [
              {
                "q": "Why does over-pumping a well affect the aquifer?",
                "answer": "Pumping outruns the recharge rate, so the water table falls, and the ground can subside or salt water can intrude from the sea. That raises the pumping cost and the depth needed.",
                "hint": "Pumping faster than recharge."
              }
            ],
            "hard": [
              {
                "q": "A coastal city depends on its aquifer. How would you compare the cost of desalination with continued pumping?",
                "answer": "Compare the energy and running cost per cubic metre (desalination is expensive but sustainable) against the cost of pumping plus the risk of a falling water table and salt intrusion (cheap now, expensive later). A sensible answer is a mix: conservation, managed pumping, artificial recharge, and desalination for part of the demand.",
                "hint": "Cost now versus cost and risk years from now."
              }
            ]
          }
        },
        {
          "id": "earth-2-03",
          "code": "CH.2.03",
          "week": "Week 05 - Week 05",
          "title": "What controls water resources, and how to conserve water",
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
            "Water moves between stores through natural processes (evaporation, precipitation, runoff, infiltration) and human ones (dams, canals, wells).",
            "Water management tries to spread fresh water more evenly through dams, canals and wells.",
            "Conservation can be in agriculture (drip irrigation), industry (reuse) and homes (cutting losses).",
            "Choosing a conservation method has to rest on consumption data, not guesswork."
          ],
          "questions": {
            "easy": [
              {
                "q": "Which method conserves the most water in agriculture?",
                "options": [
                  "Drip irrigation instead of flooding",
                  "Flooding at night instead of daytime",
                  "Widening the canals",
                  "Spraying water to cool the field"
                ],
                "correct": 0,
                "answer": "Drip irrigation, because it delivers water straight to the roots and cuts evaporation losses.",
                "hint": "What reduces loss?"
              }
            ],
            "medium": [
              {
                "q": "Why does a dam help distribution but can harm the environment?",
                "answer": "A dam stores water and spreads it across the year, but it blocks fish migration, traps sediment (so the river channel below erodes), and changes the natural flood regime of the Delta.",
                "hint": "Useful storage versus natural change."
              }
            ],
            "hard": [
              {
                "q": "Consumption data shows agriculture [[80%]], industry [[12%]], homes [[8%]]. Suggest a conservation plan and its priority.",
                "answer": "Agriculture is the key: convert flood irrigation to drip and modernise the irrigation network, which saves far more than any other measure. Next, industry by reusing cooling water, and finally homes with efficient fittings and awareness campaigns. The priority goes to the sector with the largest effect (agriculture), because its saving is the largest.",
                "hint": "Start with the largest consumer."
              }
            ]
          }
        },
        {
          "id": "earth-2-04",
          "code": "CH.2.04",
          "week": "Week 06 - Week 07",
          "title": "Water pollutants and treatment methods",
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
            "Pollutants reach surface and groundwater from sewage, farming and industry, and surface water usually holds a wider range of them.",
            "Pollutants are organic or inorganic, and their movement in groundwater depends on the soil type and the flow speed.",
            "Nature purifies water through evaporation, condensation and bacterial activity.",
            "Waste water treatment runs through stages (screening, sedimentation, biological treatment, disinfection), and the stages vary from place to place."
          ],
          "questions": {
            "easy": [
              {
                "q": "What is the difference between an organic and an inorganic pollutant? Give an example of each.",
                "answer": "Organic pollutants contain carbon bound in biological molecules, such as sewage, oils and pesticides; inorganic ones include salts, heavy metals and nitrates.",
                "hint": "Carbon versus salts and metals."
              }
            ],
            "medium": [
              {
                "q": "How can a well near a farm become contaminated with nitrates?",
                "answer": "Nitrogen fertiliser leaches with irrigation or rain water, moves through the soil down to the aquifer, and is then drawn out with the pumped water.",
                "hint": "Downward seepage from the surface."
              }
            ],
            "hard": [
              {
                "q": "A factory discharges into an irrigation canal. Design treatment steps that make the water safe for irrigation.",
                "answer": "1) Screen out solid debris. 2) Settle suspended material. 3) Biological treatment to break down organic matter. 4) Chemical precipitation or ion exchange for heavy metals. 5) Disinfection with chlorine or UV. 6) Regular testing of pH, salts and microbes before discharge. Sewage must also be kept out of the canal.",
                "hint": "Sequential steps from debris to microbes."
              }
            ]
          }
        },
        {
          "id": "earth-2-05",
          "code": "CH.2.05",
          "week": "Week 08 - Week 09",
          "title": "Topographic maps and drainage basins",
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
            "A river system is a network of streams, and each part has a different form and function (source, upper course, lower course, mouth).",
            "A drainage basin is the area whose entire rainfall drains into one river, separated from its neighbours by a drainage divide.",
            "A topographic map shows contour lines and slope, from which you infer flow direction and basin boundaries.",
            "Channel form is set by slope, rock type and water volume."
          ],
          "questions": {
            "easy": [
              {
                "q": "What is a drainage basin?",
                "options": [
                  "The area whose entire rainfall drains into one river",
                  "The length of a river from source to mouth",
                  "The area of sea the river empties into",
                  "The underground layer that stores water"
                ],
                "correct": 0,
                "answer": "The area whose entire rainfall drains into one river and its tributaries.",
                "hint": "All the water drains into one river."
              }
            ],
            "medium": [
              {
                "q": "How do you find the flow direction of a river on a topographic map?",
                "answer": "Contour lines crowd on steep slopes and spread on plains, and the channel crosses them downslope. The V of a contour line also points upstream, so the flow runs the other way.",
                "hint": "The contour V points uphill."
              }
            ],
            "hard": [
              {
                "q": "A river runs from steep terrain into flat terrain. How do the form and function of the two parts differ?",
                "answer": "In the high-gradient part: high velocity and transport power, vertical erosion, a narrow channel and large boulders. In the low-gradient part: lower velocity and deposition, a wide channel with fine sediment, and possibly a delta. Each part's form serves its job of moving water and sediment.",
                "hint": "High speed means erosion, low speed means deposition."
              }
            ]
          }
        },
        {
          "id": "earth-2-06",
          "code": "CH.2.06",
          "week": "Week 11 - Week 12",
          "title": "Egypt's river system and its effect on settlement",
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
            "A river erodes and deposits, and the slope sets the water's speed and its power to carry sediment.",
            "Coarse sediment settles in fast stretches; fine sediment reaches the plains and the delta.",
            "In Egypt the Nile and the Delta underpin farming and settlement, so any change in flooding or dams affects soil fertility and salinity.",
            "High-gradient and gentle streams have different forms: narrow and V-shaped against wide and shallow."
          ],
          "questions": {
            "easy": [
              {
                "q": "Fast water slows down. What happens to the sediment it carries?",
                "options": [
                  "The large grains settle first, then the small ones",
                  "The small grains settle first, then the large ones",
                  "Everything stays suspended",
                  "Nothing settles at all"
                ],
                "correct": 0,
                "answer": "Fast water carries both large and small grains; as speed falls it drops the large grains first, then the small ones.",
                "hint": "Heavy grains drop first."
              }
            ],
            "medium": [
              {
                "q": "Why does a delta form at the mouth of a river rather than at its source?",
                "answer": "Because the slope and the speed fall, the river's power to carry sediment weakens, so it starts to deposit and builds the delta shape at the mouth.",
                "hint": "Speed falls at the mouth."
              }
            ],
            "hard": [
              {
                "q": "One river has a slope of [[0.002]] and another [[0.02]]. What difference do you expect in channel form and sediment?",
                "accept": [
                  "10",
                  "10 times",
                  "ten"
                ],
                "answer": "The [[0.02]] slope is [[10]] times steeper, so the water is faster and erosion stronger: a narrow, deeper channel with larger rocks. The gentle river ([[0.002]]) tends to deposit: a wide shallow channel with fine sediment, and it may branch into side channels.",
                "hint": "A 10× slope means higher speed and transport."
              }
            ]
          }
        },
        {
          "id": "earth-2-07",
          "code": "CH.2.07",
          "week": "Week 11 - Week 12",
          "title": "Wind transport and deposition of sediment",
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
            "Wind is a major shaper of the surface: it erodes rock, transports sediment and deposits it.",
            "Grain size and wind speed are linked: fast wind moves larger grains, and slowing wind deposits the largest first.",
            "Other factors matter too: surface moisture, plant cover, and grain shape.",
            "Good experimental design: one independent variable, everything else held constant, repeated measurements, and a control group."
          ],
          "questions": {
            "easy": [
              {
                "q": "How does grain size relate to the wind speed needed to move it?",
                "options": [
                  "A larger grain needs a higher wind speed to move it",
                  "A larger grain moves at a lower wind speed",
                  "There is no relation between size and speed",
                  "Fine grains never move in wind"
                ],
                "correct": 0,
                "answer": "A larger grain needs a higher wind speed, though very fine dust moves easily and stays suspended in the air.",
                "hint": "Weight against speed."
              }
            ],
            "medium": [
              {
                "q": "Design a simple experiment to test how wind speed affects the amount of sand moved.",
                "answer": "Use a fan at different speeds on a tray of sand with the same amount and moisture, and weigh the sand carried a fixed distance in a fixed time. Hold distance, time and sand type constant, repeat each speed three times, and average.",
                "hint": "Independent variable: speed. Constant: time and distance."
              }
            ],
            "hard": [
              {
                "q": "Why is wind erosion more dangerous in dry regions such as Egypt's Western Desert?",
                "answer": "Little rain means weak plant cover and dry, loose soil, so the surface resists wind poorly. High heat and evaporation strip surface moisture, leaving grains free to move and build dunes, which shrinks arable land and damages roads and buildings.",
                "hint": "Little plant cover plus dry soil."
              }
            ]
          }
        },
        {
          "id": "earth-2-08",
          "code": "CH.2.08",
          "week": "Week 13 - Week 14",
          "title": "Soil components and physical properties",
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
            "Soil is the end product of erosion and deposition, built from rock and mineral fragments, clay and organic matter in varying proportions.",
            "The proportions set the soil's properties: porosity, permeability, water retention and aeration.",
            "In dry regions such as Egypt, low rainfall and high evaporation produce saline soil or a hard caliche layer.",
            "Soil underpins farming, and losing it to desertification or salinisation means losing the land's productivity."
          ],
          "questions": {
            "easy": [
              {
                "q": "Which set lists three main components of soil?",
                "options": [
                  "Rock and mineral fragments, clay, organic matter",
                  "Sand, gravel, bedrock",
                  "Water, air, roots only",
                  "Humus, salt, oil"
                ],
                "correct": 0,
                "answer": "Rock and mineral fragments, clay, and organic matter, along with air spaces and water.",
                "hint": "Minerals, clay, organic matter."
              }
            ],
            "medium": [
              {
                "q": "Why does clay soil hold water better than sandy soil?",
                "answer": "Clay particles are far smaller, so the pores are narrow and the surface area is larger; water moves slowly and stays trapped, while sand has wide pores and water drains quickly.",
                "hint": "Particle size sets porosity."
              }
            ],
            "hard": [
              {
                "q": "Farmland in Egypt has started to salinise. Explain the cause and suggest two solutions.",
                "answer": "Cause: over-irrigation with high evaporation draws saline groundwater up by capillary action, and the salt stays behind when the water evaporates. Solutions: improve drainage and leach the salts with controlled washing, use drip irrigation to cut excess water, and grow salt-tolerant crops in the meantime.",
                "hint": "Evaporation leaves salt on the surface."
              }
            ]
          }
        }
      ]
    }
  ]
};
