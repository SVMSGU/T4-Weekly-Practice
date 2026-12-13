// Week 12 Exam Mode: 40 questions, correct-first then placed
const { EQ, TOX, FOC, PR1, PR2, ERO, CBL } = require("./lec");
const Q = {};
const N = "None.";
// ---------- EQUINE ----------
Q.q1 = { lec: EQ, stem: `A 7-year-old Standardbred gelding has fever and a 5-day history of cough. Thoracic ultrasound shows a large volume of fluid in the ventral right pleural space. Which of the following procedures collects this fluid for cytology and culture?`,
  options: ["Thoracocentesis", "Bronchoalveolar lavage", "Transtracheal wash", "Lung biopsy", "Nasal swab culture"],
  why: `Thoracocentesis collects fluid from the pleural space for cytologic and bacteriologic exam. It is usually ultrasound guided at the 6th or 7th intercostal space, 10 cm dorsal to the olecranon and dorsal to the lateral thoracic vein, after aseptic preparation, local anesthetic, and a stab incision for the trocar.`,
  wrong: { 1: `BAL samples the distal airways and alveoli, not the pleural space.`, 2: `TTW collects secretions from the distal trachea.`, 3: `Lung biopsy is reserved for when less invasive tests have failed.`, 4: `A nasal swab samples the upper airway.` }, flags: N };
Q.q2 = { lec: EQ, stem: `A 12-year-old pleasure mare has had an occasional cough for 3 weeks. She has no nasal discharge, and her physical exam is otherwise unremarkable. Which lower airway diagnostic should be performed first?`,
  options: ["Rebreathing bag exam", "Lung biopsy", "Arterial blood gas", "Bronchoalveolar lavage", "Thoracocentesis"],
  why: `After a thorough physical exam, the lecture lists rebreathing as the number 1 lower respiratory test. It is noninvasive and is done before invasive sampling such as TTW, BAL, thoracocentesis, and lung biopsy.`,
  wrong: { 1: `Lung biopsy is the last resort, with complications including death.`, 2: `Arterial blood gas is on the lower airway list but is not the first test.`, 3: `BAL is an invasive sampling step that follows the exam and rebreathing.`, 4: `Thoracocentesis is for pleural fluid and is invasive.` }, flags: "The order of the remaining tests was a class poll without a shown answer; only 'rebreathing first' is tested." };
Q.q3 = { lec: EQ, stem: `A farm manager plans to vaccinate a 6-year-old broodmare against strangles. The mare had strangles at some point in the past, and the owner wants to know whether vaccination is needed. Which test helps answer this question?`,
  options: ["SeM antibody ELISA", "Guttural pouch culture", "Nasal swab PCR", "CBC and fibrinogen", "Upper airway endoscopy"],
  why: `Strangles serology measures antibodies to the SeM protein and is used to determine the need for vaccination, recent infection, and bastard strangles. A titer above 1600 on ELISA is a reason not to vaccinate.`,
  wrong: { 1: `Guttural pouch culture or PCR finds carriers; it does not measure immunity.`, 2: `PCR detects the organism, not the antibody level.`, 3: `Hematology is nonspecific.`, 4: `Endoscopy views the guttural pouches but does not measure immunity.` }, flags: N };
Q.q4 = { lec: EQ, stem: `On a farm with a confirmed strangles case, an unaffected 4-year-old gelding shared a water trough with the infected horse 2 days ago. He is afebrile. The owner asks for a strangles vaccine today. Which of the following is the best response?`,
  options: ["Withhold vaccination", "Intranasal live vaccine", "IM extract vaccine", "Vaccinate after one PCR", "Penicillin and vaccine"],
  why: `The lecture lists animals that must never receive strangles vaccine: infected animals, exposed animals, and horses with an ELISA titer above 1600. This gelding is exposed, so vaccination is withheld; monitor temperatures and isolate him if he becomes febrile.`,
  wrong: { 1: `The live intranasal vaccine must not be given to an exposed horse.`, 2: `The IM extract vaccine is also contraindicated after exposure.`, 3: `A single negative PCR does not change his exposed status.`, 4: `Antibiotics are for sick horses, and exposure still rules out the vaccine.` }, flags: "The slide's line 'During an outbreak?' is shown with a question mark; the item tests only the stated 'exposed animal' rule." };
Q.q5 = { lec: EQ, stem: `A 15-year-old gelding has progressive weight loss and respiratory difficulty. CBC, thoracic ultrasound, transtracheal wash, and BAL have not explained a diffuse lung pattern, and pulmonary neoplasia is suspected. Which of the following is the next diagnostic step?`,
  options: ["Lung biopsy", "Skull radiographs", "Repeat nasal swab", "Sinuscopy", "Thoracocentesis"],
  why: `Lung biopsy is performed when all less invasive diagnostics have failed and is most suited to diffuse lung diseases such as neoplasia and pulmonary infiltrative disease. Owners must be warned of complications, including death; endoscopic brushings or FNA of the bronchi carry minimal complications.`,
  wrong: { 1: `Skull radiographs are an upper airway test.`, 2: `Nasal swabs detect upper airway pathogens, not diffuse lung disease.`, 3: `Sinuscopy is an upper airway test.`, 4: `Thoracocentesis samples pleural fluid, not lung tissue.` }, flags: N };
// ---------- TOXINS ----------
Q.t1 = { lec: TOX, stem: `A 3-year-old spayed Jack Russell terrier ate warfarin-based rodent bait about 48 hours ago. She is bright and has no bleeding. Which test is expected to change first?`,
  options: ["Prothrombin time", "Platelet count", "PCV and total solids", "Blood smear for echinocytes", "Methemoglobin level"],
  why: `Warfarin inhibits vitamin K 2,3-epoxide reductase and stops hepatic synthesis of factors 2, 7, 9, and 10. Depletion of factor VII raises the PT, usually 36-72 hours after ingestion. A stable patient can have PT checked at baseline and at 48 and 72 hours.`,
  wrong: { 1: `Platelets are not the target of warfarin.`, 2: `PCV falls only once bleeding causes anemia.`, 3: `Echinocytes are a snake envenomation finding.`, 4: `Methemoglobin rises with nitrate and red maple toxicosis.` }, flags: N };
Q.t2 = { lec: TOX, stem: `In autumn, a 12-year-old Quarter Horse mare becomes depressed and anorexic with dark red-brown urine and icterus 2 days after a storm. PCV is 10% (RI 32-48), many Heinz bodies are seen, and methemoglobin is markedly increased. Which of the following is the most likely source?`,
  options: ["Red maple leaves", "Bracken fern", "Field mustard", "Black walnut shavings", "Yew clippings"],
  why: `Acer rubrum causes disease mainly in horses: reactive oxidants overwhelm the red cell glutathione system, with abrupt lysis 1-2 days after eating wilted leaves. Heinz bodies, methemoglobin up to 50%, and a PCV of 8-10% are typical; treat with fluids, whole blood, and ascorbic acid at 30 mg/kg.`,
  wrong: { 1: `Bracken causes bone marrow depression in ruminants and thiamine deficiency in horses.`, 2: `The brassica hemolysin forms in the rumen, not in a monogastric stomach.`, 3: `Black walnut shavings cause laminitis and limb edema in horses.`, 4: `Yew causes heart block and sudden death.` }, flags: "PCV reference interval is a supplied value." };
Q.t3 = { lec: TOX, stem: `Ewes grazing turnip tops and kale for 3 weeks develop weakness and a severe hemolytic anemia with Heinz bodies. Which compound acts as the hemolysin?`,
  options: ["Dimethyl sulfide", "Ptaquiloside", "Persin", "Gossypol", "Bishydroxycoumarin"],
  why: `In the rumen, S-methyl-L-cysteine sulfoxide (SMCO) from brassicas is converted to dimethyl sulfide, the actual hemolysin (brassica anemia factor), which targets -SH groups of hemoglobin. The toxic metabolite is not formed in the acidic stomach of monogastrics. Treatment is immediate feed withdrawal, activated charcoal, and laxatives.`,
  wrong: { 1: `Ptaquiloside is the bracken fern toxin causing marrow depression and neoplasia.`, 2: `Persin is the avocado toxin causing mastitis and myocardial necrosis.`, 3: `Gossypol from cottonseed causes heart failure.`, 4: `Bishydroxycoumarin (dicoumarol) from moldy sweet clover causes bleeding.` }, flags: N };
Q.t4 = { lec: TOX, stem: `Several horses fed hay contaminated with bracken fern for weeks develop anorexia, weight loss, incoordination, and a crouching stance. Which treatment is indicated?`,
  options: ["Thiamine injection", "Vitamin K1 injection", "Methylene blue IV", "Ascorbic acid IV", "Hydroxocobalamin"],
  why: `Bracken contains thiaminase 1 and 2, which destroy vitamin B1. The deficiency is seen mostly in monogastrics because ruminants make thiamine in the rumen, producing equine "bracken staggers." Treatment is thiamine at 5 mg/kg IM.`,
  wrong: { 1: `Vitamin K1 treats dicoumarol and anticoagulant toxicosis.`, 2: `Methylene blue treats nitrate-induced methemoglobinemia.`, 3: `Ascorbic acid treats red maple methemoglobinemia.`, 4: `Hydroxocobalamin is a cyanide antidote.` }, flags: N };
Q.t5 = { lec: TOX, stem: `Two goats eat dried clippings of Nerium oleander thrown into their pen. They develop salivation, blood-tinged diarrhea, and bradycardia, and the ECG shows AV block with ST-segment depression. Which mechanism explains the cardiac signs?`,
  options: ["Na+-K+-ATPase inhibition", "Cardiac conduction block by taxines", "Cytochrome c oxidase inhibition", "Sodium channel blockade", "Phosphodiesterase inhibition"],
  why: `Oleander contains the cardenolide glycoside oleandrin, which inhibits Na+-K+-ATPase; dried leaves are the greatest risk. Signs include salivation, bloody diarrhea, bradycardia, paroxysmal tachycardia, ST depression, and AV block. Foxglove, milkweed, and Bufo toads share this mechanism.`,
  wrong: { 1: `Taxines are the yew toxins, a different plant.`, 2: `This is the cyanide mechanism.`, 3: `Sodium channel blockade is the puffer fish toxin (tetrodotoxin).`, 4: `This is the chocolate mechanism.` }, flags: "Goat species susceptibility is not stated on the slide; it is not the deciding clue." };
Q.t6 = { lec: TOX, stem: `Horses on a mixed farm eat cattle feed containing monensin. Over the following weeks, one horse develops exercise intolerance and signs of heart failure. In horses, which tissue is the main site of ionophore lesions?`,
  options: ["Myocardium", "Skeletal muscle", "Alveolar pneumocytes", "Bone marrow", "Hoof laminae"],
  why: `Ionophores disrupt sodium, potassium, and calcium flux, causing calcium overload, mitochondrial damage, and muscle necrosis. The lecture places cardiac lesions in horses, and sublethal doses progress to fibrosis and CHF.`,
  wrong: { 1: `Skeletal muscle lesions rank sheep > pigs > dogs > cattle > horses.`, 2: `Pneumocyte damage is the paraquat and 3-methylindole pattern.`, 3: `Bone marrow depression is the bracken fern pattern.`, 4: `Laminitis is the black walnut pattern.` }, flags: N };
Q.t7 = { lec: TOX, stem: `A 5-year-old cat is rescued from a house fire. She smells of smoke, has soot around the nose, inspiratory stridor, and cherry-red mucous membranes. Which process explains the cherry-red membranes and tissue hypoxia?`,
  options: ["Carboxyhemoglobin formation", "Methemoglobin formation", "Heinz body formation", "Paraquat free radicals", "Phosphodiesterase inhibition"],
  why: `Carbon monoxide binds hemoglobin with about 200 times the affinity of oxygen. Carboxyhemoglobin releases oxygen slowly, causing tissue hypoxia, and cherry-red membranes indicate CO toxicity. Ensure a patent airway and give every smoke-inhalation patient supplemental oxygen.`,
  wrong: { 1: `Methemoglobin (nitrite) makes blood dark, not cherry red.`, 2: `Heinz bodies come from oxidant plants such as red maple and brassicas.`, 3: `Paraquat is a herbicide, not a smoke gas.`, 4: `This is the chocolate mechanism.` }, flags: N };
Q.t8 = { lec: TOX, stem: `A 4-year-old Labrador retriever was bitten on the muzzle by a rattlesnake 1 hour ago. He has marked facial swelling, pain, and hypotension, and antivenom and IV fluids are started. Which of the following is the most appropriate analgesic plan?`,
  options: ["Intermittent opioids", "Meloxicam", "Dexamethasone", "Gabapentin alone", "Topical lidocaine spray"],
  why: `Crotalid venom is hemotoxic and anticoagulant and causes tissue necrosis. The lecture says intermittent opioid dosing is usually sufficient for pain (fentanyl CRI if severe) and to avoid NSAIDs and steroids. Baseline PCV/TS, coagulation tests, and a smear for echinocytes are recommended.`,
  wrong: { 1: `NSAIDs are to be avoided in envenomation.`, 2: `Steroids are to be avoided in envenomation.`, 3: `Gabapentin is the lecture's pain drug for deep pyoderma, not envenomation.`, 4: `Topical anesthetics are listed for deep pyoderma pain.` }, flags: N };
// ---------- FOCAL ----------
Q.f1 = { lec: FOC, stem: `A 3-year-old Labrador retriever has superficial bacterial folliculitis on the ventral abdomen. The owner cannot bathe the dog or apply topicals because of its temperament, and there are no risk factors for resistance. Which systemic antibiotic is a first-choice drug?`,
  options: ["Cephalexin", "Enrofloxacin", "Rifampin", "Amikacin", "Chloramphenicol"],
  why: `Systemic therapy for superficial pyoderma is used only when topical therapy fails or is not feasible. First-choice drugs are the 3 Cs: cephalexin (25-30 mg/kg q 12 h), clindamycin, and amoxicillin-clavulanate, for 2 weeks with a recheck.`,
  wrong: { 1: `Enrofloxacin is not one of the 3 Cs.`, 2: `Rifampin is reserved for MRSP and needs C&S.`, 3: `Amikacin is reserved for MRSP and needs C&S.`, 4: `Chloramphenicol is reserved for MRSP and needs C&S.` }, flags: N };
Q.f2 = { lec: FOC, stem: `A 2-year-old dog with generalized demodicosis is on an isoxazoline, with deep skin scrapings from the same sites each month. The month 2 scraping shows only dead mites, and the month 3 and month 4 scrapings are negative. When should treatment stop?`,
  options: ["End of month 5", "End of month 2", "End of month 3", "End of month 4", "After 12 more months"],
  why: `Treatment continues for 1 month beyond two consecutive negative monthly scrapings. Dead mites do not count as a negative scraping, so the negatives are months 3 and 4 and treatment stops at the end of month 5. Follow-up continues for at least 12 months after stopping.`,
  wrong: { 1: `Dead mites are not a negative scraping.`, 2: `Only one negative scraping has been obtained at month 3.`, 3: `Treatment continues 1 month beyond the second negative.`, 4: `Twelve months is the follow-up period after treatment ends.` }, flags: N };
Q.f3 = { lec: FOC, stem: `A 6-month-old kitten with Microsporum canis is on itraconazole and lime sulfur dips, and its lesions have resolved. Fungal PCR was positive at diagnosis. Which result allows treatment to stop?`,
  options: ["Two negative cultures, negative PCR", "One negative culture alone", "Negative Wood's lamp alone", "Resolution of lesions alone", "Negative trichogram and clinical cure"],
  why: `Treatment continues until two consecutive negative fungal cultures 2-4 weeks apart plus a negative PCR if previously positive, or one negative culture plus a negative Wood's lamp (except glowing tips) plus resolution of lesions.`,
  wrong: { 1: `One culture alone needs a negative Wood's lamp and lesion resolution too.`, 2: `Wood's lamp alone is not an endpoint, and glowing tips may persist.`, 3: `Clinical cure alone is not enough.`, 4: `A trichogram is not an endpoint test.` }, flags: N };
Q.f4 = { lec: FOC, stem: `A 5-year-old FIV-positive domestic shorthair cat has generalized dermatophytosis. Which systemic antifungal is most appropriate?`,
  options: ["Itraconazole", "Griseofulvin", "Ketoconazole", "Fluconazole", "Lime sulfur alone"],
  why: `Generalized lesions call for systemic therapy, and itraconazole (5 mg/kg daily or pulse) is a first-line option, highly effective with a good safety profile. Griseofulvin is contraindicated in FIV-positive cats and pregnant animals.`,
  wrong: { 1: `Griseofulvin is contraindicated in FIV-positive cats.`, 2: `Ketoconazole is second line, with more adverse effects.`, 3: `Fluconazole is second line and less effective.`, 4: `Generalized lesions need systemic therapy.` }, flags: N };
Q.f5 = { lec: FOC, stem: `A 4-year-old short-haired Labrador retriever presents to the ER with fever, anorexia, and back pain 3 days after a bath and brushing at a groomer. Painful hemorrhagic crusted papules and draining lesions are on the dorsal trunk, and cytology shows rods and neutrophils. Which is the most likely diagnosis?`,
  options: ["Post-grooming furunculosis", "Pyotraumatic dermatitis", "Superficial folliculitis", "Acral lick furunculosis", "Exfoliative superficial pyoderma"],
  why: `Post-grooming furunculosis follows mechanical rupture of follicles during brushing or bathing, with infection from contaminated shampoo or water. Lesions appear 24-48 hours later, dogs often present to the ER with fever and back pain, and sepsis is a real risk. Common organisms include Pseudomonas.`,
  wrong: { 1: `Hot spots are localized surface pyoderma without systemic signs.`, 2: `Superficial folliculitis lacks fever and draining tracts.`, 3: `Acral lick lesions are localized on a limb.`, 4: `Exfoliative pyoderma forms expansile collarettes, not deep lesions.` }, flags: N };
Q.f6 = { lec: FOC, stem: `An 8-year-old West Highland white terrier has a greasy coat along the dorsal trunk and moderate pruritus. Cytology shows Malassezia and cocci, and deep scrapings show long-bodied Demodex mites. Which mite species is most likely?`,
  options: ["Demodex injai", "Demodex canis", "Demodex gatoi", "Demodex cati", "Cheyletiella yasguri"],
  why: `Demodex injai is a longer-bodied, presumed commensal mite seen mainly in terriers. It occupies follicles down into the sebaceous glands and causes a greasy dorsal coat; it is not usually pruritic unless secondary bacterial or Malassezia infection is present.`,
  wrong: { 1: `D. canis favors the face, periocular area, and feet.`, 2: `D. gatoi is a short-bodied feline mite.`, 3: `D. cati is a feline follicular mite.`, 4: `Cheyletiella is a surface mite causing walking dandruff.` }, flags: N };
Q.f7 = { lec: FOC, stem: `A 12-week-old puppy has small, non-follicular pustules on the inguinal and axillary skin and is otherwise healthy. Cytology of a pustule shows cocci and neutrophils. Which is the most likely diagnosis?`,
  options: ["Impetigo", "Bullous impetigo", "Superficial bacterial folliculitis", "Localized demodicosis", "Pemphigus foliaceus"],
  why: `Impetigo ("puppy pyoderma") is a superficial pyoderma with small non-follicular pustules on the inguinal and axillary skin of young dogs. It is treated topically for 2-3 weeks.`,
  wrong: { 1: `Bullous impetigo has larger lesions in immunocompromised adults.`, 2: `SBF pustules are follicular.`, 3: `Localized demodicosis causes alopecia, often on the face or forelimbs.`, 4: `PF pustules contain acantholytic keratinocytes, mostly in adults.` }, flags: N };
// ---------- PRURITUS I ----------
Q.p1 = { lec: PR1, stem: `A 2-year-old outdoor cat in southern California has intensely pruritic crusts that began on the ear margins and head and now involve the feet and perineum. Two other cats in the home are scratching, and superficial scrapings easily show many mites. Which is the most likely diagnosis?`,
  options: ["Notoedric mange", "Cheyletiellosis", "Demodex gatoi", "Dermatophytosis", "Pemphigus foliaceus"],
  why: `Notoedres cati ("feline scabies") affects the ears and head first, then the feet and perineum. It is highly contagious and zoonotic, rare in Europe and North America with pockets in Australia and southern California, and easy to find on superficial scrapings.`,
  wrong: { 1: `Cheyletiella causes dorsal scale.`, 2: `D. gatoi causes overgrooming alopecia of the ventrum.`, 3: `Dermatophytosis is mildly pruritic.`, 4: `PF is autoimmune with mild pruritus.` }, flags: N };
Q.p2 = { lec: PR1, stem: `Three of four cats in one home overgroom, causing alopecia on the ventral abdomen and flanks. A superficial scraping from the unaffected cat shows short-tailed Demodex mites. Which plan is most appropriate?`,
  options: ["Treat every cat", "Treat only affected cats", "Watchful waiting", "Elimination diet trial", "Corticosteroids alone"],
  why: `Demodex gatoi is a non-commensal, probably contagious mite, so multiple cats in a household are often affected. Scraping unaffected housemates helps diagnosis, and the mite lecture says to treat all in-contact animals (isoxazolines are the treatment of choice).`,
  wrong: { 1: `Unaffected cats can carry the mite.`, 2: `Watching suits localized canine demodicosis, not a contagious mite.`, 3: `A diet trial investigates CAFR.`, 4: `Steroids do not kill mites.` }, flags: N };
Q.p3 = { lec: PR1, stem: `A dog with suspected CAFR improved by about 80% after 8 weeks on a hydrolyzed diet, and no secondary infections are present at recheck. The owner reintroduces the old food and treats, sees no flare by day 4, and wants to stop the challenge. Which is the best advice?`,
  options: ["Continue to 14 days", "Stop now, CAFR ruled out", "Return to the diet now", "Start individual challenges", "Extend the diet 12 weeks"],
  why: `Most animals flare within the first 1-3 days of provocation, but the challenge should last 14 days to capture all reactors. Recurrence of signs confirms CAFR, followed by lifelong diet management and individual ingredient challenges.`,
  wrong: { 1: `Some reactors flare after day 4.`, 2: `Stopping early leaves the question unanswered.`, 3: `Individual challenges follow a confirmed diagnosis.`, 4: `The diet phase is complete; the challenge decides.` }, flags: N };
Q.p4 = { lec: PR1, stem: `A 5-year-old dog has pruritus, papules, and crusts over the lumbosacral area, tail base, and caudal thighs. No fleas or flea dirt are found on combing, and skin scrapings are negative. Which step best confirms the suspected diagnosis?`,
  options: ["Flea control trial", "Elimination diet trial", "Finding live fleas", "Repeat skin scrapings", "Favrot's criteria"],
  why: `Caudal-half ("pants zone") pruritus suggests flea allergy dermatitis. Absence of fleas or flea dirt does not rule it out; FAD is confirmed by an excellent response after starting or adjusting a flea control program (or positive allergy testing).`,
  wrong: { 1: `A diet trial investigates CAFR, which targets ears, feet, and abdomen.`, 2: `Fleas are supportive but not needed.`, 3: `Scrapings target mites.`, 4: `Favrot's criteria support cAD, where the dorsolumbar area is spared.` }, flags: N };
Q.p5 = { lec: PR1, stem: `A 4-year-old Shih tzu has Malassezia dermatitis, and the owner wants to use a topical antifungal product as the only treatment, with no oral drugs. How often should it be applied?`,
  options: ["Daily", "Several times weekly", "Every 1-2 weeks", "Once monthly", "Only during flares"],
  why: `Topical therapy can be sole or adjunct therapy. Sole therapy is applied daily, adjunct therapy several times weekly, and maintenance every 1-2 weeks.`,
  wrong: { 1: `Several times weekly is the adjunct frequency.`, 2: `Every 1-2 weeks is the maintenance frequency.`, 3: `Monthly is not a listed frequency.`, 4: `Sole therapy needs daily application.` }, flags: N };
Q.p6 = { lec: PR1, stem: `A 5-year-old dog with atopic dermatitis has intense pruritus on the muzzle and feet. Tape cytology repeatedly shows only a few Malassezia organisms, yet the pruritus improves markedly on antifungal therapy and returns when it stops. Which is the most likely explanation?`,
  options: ["Malassezia hypersensitivity", "Commensal yeast carriage only", "Sampling error", "Dermatophytosis", "Food intolerance"],
  why: `Some animals have an incongruous inflammatory response to even a few organisms, called Malassezia hypersensitivity. Malassezia extracts are now included in intradermal and IgE tests, and these animals may benefit from including Malassezia in immunotherapy.`,
  wrong: { 1: `Commensal carriage would not drive a response to antifungals.`, 2: `Repeated samples agree.`, 3: `Dermatophytosis is mildly pruritic.`, 4: `Food intolerance is non-immune and dose dependent.` }, flags: N };
// ---------- PRURITUS II ----------
Q.r1 = { lec: PR2, stem: `A dog with atopic dermatitis started subcutaneous allergen-specific immunotherapy 4 months ago, based on intradermal test results. Pruritus is unchanged and the owner wants to stop. Which is the best advice?`,
  options: ["Continue; assess after 9 months", "Stop; immunotherapy failed", "Repeat allergy testing", "Stop and start long-term steroids", "Stop due to safety risk"],
  why: `ASIT succeeds in 60-70% of dogs but can take 9-12 months or longer to work, and results should not be evaluated before 9 months. It is the only therapy that can induce a long-term change in the immune response and is well tolerated.`,
  wrong: { 1: `Four months is too early to judge.`, 2: `Testing only chooses allergens.`, 3: `Glucocorticoids are not ideal long term.`, 4: `Serious reactions are rare (under 1.25%).` }, flags: N };
Q.r2 = { lec: PR2, stem: `A 4-year-old domestic shorthair cat with FASS needs relief of severe pruritus, and the owner accepts off-label use. Which drug has been studied in cats for this purpose?`,
  options: ["Oclacitinib", "Lokivetmab", "Tirnovetmab (Befrena)", "Azathioprine", "Ilunocitinib"],
  why: `JAK inhibitors are not labeled for cats, but oclacitinib alone has been studied in cats, with limited data and no long-term safety studies. Cats need a higher dose and frequency (0.6-1 mg/kg SID-BID), and it is a last resort.`,
  wrong: { 1: `Lokivetmab is not for cats.`, 2: `Tirnovetmab is for dogs only.`, 3: `Azathioprine is not used in cats.`, 4: `Only oclacitinib has been studied in cats.` }, flags: N };
Q.r3 = { lec: PR2, stem: `Lokivetmab and tirnovetmab are monoclonal antibodies used in canine atopic dermatitis. A client asks why they relieve itch without broad immunosuppression. Which cytokine do they target?`,
  options: ["Interleukin-31", "Interleukin-4", "Interleukin-13", "Thymic stromal lymphopoietin", "Interleukin-5"],
  why: `Both are IL-31 monoclonal antibodies. IL-31 is one of the pruritogenic cytokines of the Th2-dominant response in cAD, and blocking it controls pruritus without causing immunomodulation.`,
  wrong: { 1: `IL-4 is a Th2 cytokine but not their target.`, 2: `IL-13 is a Th2 cytokine but not their target.`, 3: `TSLP comes from keratinocytes and promotes inflammation.`, 4: `IL-5 is a Th2 cytokine but not their target.` }, flags: N };
Q.r4 = { lec: PR2, stem: `A 3-year-old Boxer has a clinical diagnosis of atopic dermatitis, and the owner wants immunotherapy. Sedation is risky for this dog, and his pruritus flares badly whenever his medications are withdrawn. Which test is most appropriate to select allergens?`,
  options: ["IgE serology", "Intradermal allergy testing", "Elimination diet trial", "Skin biopsy", "Favrot's criteria"],
  why: `Allergen-specific IgE serology needs no sedation, can be performed while the patient is on treatment, and gives no difference in hyposensitization results. It can be used when skin testing is not possible.`,
  wrong: { 1: `IDT needs alpha-2 sedation and drug withdrawals.`, 2: `A diet trial investigates CAFR.`, 3: `Biopsy does not identify allergens.`, 4: `Favrot's criteria support a diagnosis.` }, flags: N };
Q.r5 = { lec: PR2, stem: `A family has visited their primary care veterinarian three times in 4 months for their dog's recurrent pruritus and has spent about $900 without control. Based on the ACVD client study in the lecture, what is the best next step?`,
  options: ["Timely dermatology referral", "Repeat the same plan", "Long-term glucocorticoids", "Recheck in 6 months", "Allergy testing for diagnosis"],
  why: `Clients reached a "tipping point of frustration" when the problem was not controlled after 3 visits or $925; 15% stopped routine care and 38% would not return. The lecture stresses early intervention and timely referral.`,
  wrong: { 1: `Repeating the plan risks losing the client.`, 2: `Glucocorticoids are not ideal long term.`, 3: `Waiting delays control.`, 4: `Allergy tests do not diagnose cAD.` }, flags: N };
// ---------- EROSIVE ----------
Q.o1 = { lec: ERO, stem: `A 7-year-old domestic shorthair cat is diagnosed with pemphigus foliaceus affecting the pinnae, the skin around the nipples, and the claw folds. The owner asks about the outlook with treatment. Which is the most accurate statement?`,
  options: ["Remission in over 90%", "Complete remission in about 50%", "Short-term therapy is curative", "Survival 6 to 12 months", "Poor, often euthanized"],
  why: `Feline PF has a good to excellent prognosis, with more than 90% achieving remission, although life-long immunosuppressive therapy is usually required. Dogs respond more slowly and relapse more often.`,
  wrong: { 1: `About 50% complete remission describes dogs.`, 2: `Life-long therapy is usually required.`, 3: `Six to 12 months is ETCL survival.`, 4: `Euthanasia is more likely in dogs.` }, flags: N };
Q.o2 = { lec: ERO, stem: `A 12-year-old Golden retriever suddenly develops generalized erythroderma, marked scale, and depigmented erosions of the nose and lips. Cytology from under the scale shows many lymphocytes, and biopsy confirms epitheliotropism of lymphocytes. Which drug is associated with the best prognosis?`,
  options: ["Lomustine (CCNU)", "Prednisone alone", "Imiquimod 5% cream", "Elemental zinc", "Mycophenolate mofetil"],
  why: `This is epitheliotropic T-cell lymphoma, which has no effective treatment and a survival of about 6-12 months. Lomustine every 3 weeks gives the best prognosis; prednisone alone gives about 2 months.`,
  wrong: { 1: `Prednisone alone gives about 2 months.`, 2: `Imiquimod treats feline Bowen's disease.`, 3: `Zinc treats ZRD.`, 4: `MMF is a steroid-sparing drug for autoimmune disease.` }, flags: N };
Q.o3 = { lec: ERO, stem: `A 13-year-old domestic shorthair cat has multiple small, firm, hyperkeratotic crusted plaques on pigmented, haired skin of the neck and shoulders. Biopsy shows a hyperkeratotic epidermis with disorderly keratinocyte maturation confined to the epidermis. Which is the first-line treatment?`,
  options: ["Imiquimod 5% cream", "CO2 laser therapy", "Pinnectomy", "Lomustine", "Tacrolimus 0.1% ointment"],
  why: `Bowen's in situ carcinoma is linked to papillomavirus in older cats. Imiquimod 5% cream three times weekly stimulates the host immune response against the virus; CO2 laser is a good second line if the response is incomplete.`,
  wrong: { 1: `Laser is second line and does not address the virus.`, 2: `Pinnectomy is for solar SCC of the pinnae.`, 3: `Lomustine treats ETCL.`, 4: `Tacrolimus is a DLE treatment.` }, flags: N };
Q.o4 = { lec: ERO, stem: `A 14-year-old white domestic shorthair cat that sunbathes outdoors has crusty, non-healing ulcers on the tips of both pinnae that began as light scaling. Shave biopsy shows dysplastic squamous cells invading the dermis. Which is the best treatment?`,
  options: ["Pinnectomy", "Imiquimod 5% cream", "Lomustine", "Prednisolone", "Elemental zinc"],
  why: `Solar squamous cell carcinoma affects sparsely haired, non-pigmented skin of older cats. It is locally invasive with low metastatic potential, and early surgery such as pinnectomy (4-5 mm margins) or radiation carries a good prognosis.`,
  wrong: { 1: `Imiquimod is for in situ Bowen's disease.`, 2: `Lomustine treats ETCL.`, 3: `Steroids do not treat SCC.`, 4: `Zinc treats ZRD.` }, flags: N };
Q.o5 = { lec: ERO, stem: `An 18-month-old German shorthaired pointer has a generalized scaling dermatosis, enlarged lymph nodes, and shifting joint pain. Which is the most likely diagnosis?`,
  options: ["Exfoliative CLE", "Discoid lupus", "Vesicular CLE", "Mucocutaneous CLE", "Zinc responsive dermatosis"],
  why: `Exfoliative cutaneous lupus erythematosus affects young German shorthaired pointers and vizslas, with a scaling dermatosis and systemic signs such as joint pain, lymphadenomegaly, and neurologic signs.`,
  wrong: { 1: `DLE is facial with no systemic signs.`, 2: `Vesicular CLE affects Shelties and collies.`, 3: `Mucocutaneous CLE affects GSDs.`, 4: `ZRD affects Nordic breeds.` }, flags: N };
Q.o6 = { lec: ERO, stem: `A 9-year-old dog has erosions, ulcers, and crusts on the nasal planum and footpads. Cytology shows neutrophils and a few keratinocytes, but the differential list still includes autoimmune, metabolic, and neoplastic diseases. Which test is needed for a definitive diagnosis?`,
  options: ["Biopsy and histopathology", "Repeat cytology", "Bacterial culture", "Serum zinc level", "Allergen-specific IgE serology"],
  why: `Erosive and crusting diseases usually require biopsy for diagnosis because many have similar presentations. Cytology only narrows the list, and tests such as amino acid levels help in specific diseases.`,
  wrong: { 1: `Cytology only narrows the list.`, 2: `Culture guides antibiotics.`, 3: `Zinc levels do not help.`, 4: `IgE serology selects ASIT allergens.` }, flags: N };
Q.o7 = { lec: ERO, stem: `A 6-year-old Chow Chow is newly diagnosed with generalized pemphigus foliaceus. The owner asks how immunosuppression will be started. Which plan matches the lecture?`,
  options: ["Daily prednisone, then taper", "Low-dose prednisone every other day", "Topical mometasone alone", "Lomustine every 3 weeks", "Imiquimod 3 times weekly"],
  why: `PF is treated in two phases: induction with prednisone or prednisolone at 1-2 mg/kg q 24 h for 2 weeks or longer, then low-dose maintenance every other or every third day. A steroid-sparing second agent may be added, with close bloodwork monitoring.`,
  wrong: { 1: `Every-other-day dosing is maintenance, not induction.`, 2: `Topical steroids suit focal DLE.`, 3: `Lomustine treats ETCL.`, 4: `Imiquimod treats Bowen's disease.` }, flags: N };
// ---------- CBL ----------
Q.c1 = { lec: CBL, stem: `In the CBL oral case presentation, five team members each deliver one part in a set order. The second speaker has just presented the clinical (dermatologic) exam. Which part comes next?`,
  options: ["Problem list, differentials", "Diagnostic plan and test results", "Therapeutic plan", "Signalment and history", "Follow-up plan"],
  why: `Worksheet 1 sets the order: signalment, presenting complaint, and history; clinical exam; problem list and differential diagnoses; diagnostic plan and results; therapeutic plan.`,
  wrong: { 1: `Diagnostics follow the differentials.`, 2: `The therapeutic plan is the fifth part.`, 3: `Signalment and history are first.`, 4: `Follow-up is not one of the five parts.` }, flags: N };
Q.c2 = { lec: CBL, stem: `During the CBL initial consultation, a team has taken the history, examined the patient, built a problem list, and listed differentials for each problem. What must the team create before asking the instructors for diagnostic results?`,
  options: ["A diagnostic plan", "A therapeutic plan", "A follow-up plan", "A final diagnosis", "A prognosis"],
  why: `The CBL slides state that once the group has created a diagnostic plan, it can ask the instructors for diagnostic results. The treatment plan and recheck plan come afterward, in Worksheet 1.`,
  wrong: { 1: `Treatment is planned from the results.`, 2: `Follow-up comes after treatment.`, 3: `A diagnosis needs the results first.`, 4: `Prognosis follows the diagnosis.` }, flags: N };

const order = [
  "t1","f1","o1","p1","q1","r1","t2","f2","o2","c1",
  "t3","p2","f3","q2","o3","r2","t4","p3","f4","o4",
  "q3","t5","r3","p4","f5","o5","t6","c2","q4","p5",
  "f6","r4","o6","t7","p6","q5","f7","o7","t8","r5",
];
const pos = [2,0,3,1,4, 1,4,0,3,2, 3,2,4,0,1, 4,1,2,0,3, 0,3,1,4,2, 2,4,3,1,0, 1,0,4,2,3, 3,2,0,4,1];
const qs = order.map((k, i) => {
  const q = Q[k], p = pos[i];
  const idx = [1, 2, 3, 4]; idx.splice(p, 0, 0);
  const wrong = {}; idx.forEach((o, n) => { if (o) wrong[n] = q.wrong[o]; });
  return { lec: q.lec, stem: q.stem, options: idx.map((o) => q.options[o]), correct: p, why: q.why, wrong, flags: q.flags, key: k };
});
module.exports = { qs };
