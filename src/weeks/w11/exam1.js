// Week 11 Exam Mode: 40 questions, correct-first then placed
const { CV, AB, SAUA, SALA, PROD, PIG, EQ, CBL } = require("./lec");
const Q = {};
// ---------- CARDIOVASCULAR ANESTHESIA ----------
Q.c1 = { lec: CV, stem: `A 9-year-old dog with stage B2 mitral valve disease takes pimobendan, benazepril, and spironolactone and is scheduled for a cystotomy under isoflurane tomorrow morning. Which plan for the benazepril is best?`,
  options: ["Stop it 12-24 hours before", "Give it the morning of surgery", "Stop it 48 hours before", "Stop it 5-7 days before", "Continue it unchanged"],
  why: `ACE inhibitors reduce preload and afterload, and combined with an inhalant they cause profound hypotension. The lecture says to discontinue them 12-24 hours before general anesthesia (the day before surgery) in dogs and cats.`,
  wrong: { 1: `Morning-of dosing is the rule for pimobendan.`, 2: `At least 48 hours is the telmisartan window.`, 3: `5-7 days applies to clopidogrel in low thrombotic risk patients.`, 4: `Continuing is the plan for spironolactone.` }, flags: "None." };
Q.c2 = { lec: CV, stem: `A 7-year-old Doberman with dilated cardiomyopathy is anesthetized with etomidate and fentanyl for an urgent procedure. Under low-dose isoflurane, mean arterial pressure is low and echocardiography showed poor systolic function. Which drug best supports this heart?`,
  options: ["Dobutamine CRI", "Phenylephrine", "Medetomidine", "Ketamine bolus", "Large crystalloid bolus"],
  why: `DCM is a thin, dilated, weak heart with poor systolic function, so the lecture's goal is to support systolic function with a positive inotrope: low-dose dopamine CRI or dobutamine CRI. Fluid therapy for hypotension is often contraindicated in cardiac patients.`,
  wrong: { 1: `Phenylephrine raises SVR without adding contractility; the DCM goal is inotropic support.`, 2: `Alpha-2 agonists are absolutely contraindicated in DCM (higher afterload, lower HR).`, 3: `Ketamine is not recommended for DCM.`, 4: `The lecture warns fluids for hypotension are often contraindicated in cardiac patients.` }, flags: "None." };
Q.c3 = { lec: CV, stem: `A 9-year-old cat with mild hypertrophic cardiomyopathy takes clopidogrel q12h, and the cardiologist rates its thrombotic risk as low. It needs a surgery with a high bleeding risk. Which plan for the clopidogrel is best?`,
  options: ["Withhold it 5-7 days before", "Continue it without a break", "Switch to telmisartan", "Double the dose before surgery", "Give it the morning of surgery"],
  why: `Clopidogrel is an irreversible antiplatelet drug that increases bleeding risk. For low thrombotic risk patients, the lecture suggests withholding it 5-7 days before surgery so new platelets can form; in high ATE risk cats it is not routinely stopped.`,
  wrong: { 1: `Continuing is the choice for high ATE risk cats, not this low-risk cat.`, 2: `Telmisartan treats hypertension; it is not an antiplatelet drug.`, 3: `More antiplatelet effect would raise bleeding risk further.`, 4: `Morning-of dosing is the pimobendan rule.` }, flags: "None." };
Q.c4 = { lec: CV, stem: `A 10-year-old dog with syncope has long sinus pauses, AV block, and ventricular escape beats on ECG, and a negative response to an atropine test (40 µg/kg IM). It must be anesthetized. Which drug does the lecture list for pharmacological pacing?`,
  options: ["Isoproterenol CRI", "Atropine boluses", "Lidocaine CRI", "Dobutamine CRI", "Dexmedetomidine CRI"],
  why: `A negative atropine response with sinus arrest, AV block, and escape beats fits sick sinus syndrome. To prevent worsening bradyarrhythmia and cardiac arrest, alpha-2 agonists are contraindicated, and the lecture lists transthoracic pads and pharmacological pacing with isoproterenol 0.05-0.2 mcg/kg/min.`,
  wrong: { 1: `This dog already failed the atropine test.`, 2: `Lidocaine treats VPCs and VT, not bradycardia.`, 3: `Dobutamine is the inotrope for MVD, DCM, and PDA, not the pacing drug.`, 4: `Alpha-2 agonists are contraindicated in sick sinus syndrome.` }, flags: "None." };
Q.c5 = { lec: CV, stem: `An 8-year-old cat with hypertrophic cardiomyopathy develops supraventricular tachycardia with frequent premature atrial complexes under isoflurane. Blood pressure is adequate. Which drug does the lecture list for this arrhythmia?`,
  options: ["Esmolol", "Lidocaine 0.25-0.5 mg/kg", "Phenylephrine", "Atropine", "Dobutamine"],
  why: `For SVT and PACs in HCM cats, the lecture lists esmolol (a beta-1 blocker) or diltiazem (a calcium channel blocker). HCM anesthesia aims to avoid tachycardia and excess contractility so the stiff ventricle has time to fill.`,
  wrong: { 1: `Low-dose lidocaine (toxicity risk in cats) or amiodarone is for ventricular tachycardia.`, 2: `Phenylephrine treats hypotension in HCM; pressure is adequate.`, 3: `Atropine raises heart rate, which HCM cats should avoid.`, 4: `Dobutamine raises contractility, which HCM cats should avoid.` }, flags: "None." };
Q.c6 = { lec: CV, stem: `A 6-month-old dog with severe pulmonic stenosis becomes hypotensive under anesthesia. Heart rate is normal. According to the lecture, what is the first step?`,
  options: ["Volume (IV fluids) first", "Dobutamine CRI first", "Atropine to raise heart rate", "Increased IPPV pressure", "Isoproterenol CRI"],
  why: `PS is an RV pressure overload with RV hypertrophy and poor relaxation, so RV filling is preload dependent and CO is HR dependent because stroke volume is fixed. The lecture says to treat hypotension aggressively: give volume first, then a pure vasoactive such as phenylephrine or norepinephrine.`,
  wrong: { 1: `Dobutamine is used for MVD, DCM, and PDA; the PS slide lists volume, then pure vasoactives.`, 2: `The PS goal is to avoid tachycardia to limit oxygen demand.`, 3: `The PS slide says to use IPPV cautiously.`, 4: `Isoproterenol is for pacing in sick sinus syndrome.` }, flags: "None." };
// ---------- ACID-BASE ----------
Q.a1 = { lec: AB, stem: `A 3-year-old dog has vomited repeatedly for 2 days, and radiographs suggest a high GI (pyloric) obstruction. Venous blood gas: pH 7.52 (7.35-7.46), PCO2 44 mmHg (30.8-42.8), HCO3- 33 mEq/L (18.8-25.6). What is the primary disturbance?`,
  options: ["Metabolic alkalosis", "Respiratory alkalosis", "Metabolic acidosis", "Respiratory acidosis", "Mixed metabolic and respiratory alkalosis"],
  why: `Alkalemia with a high HCO3- is metabolic alkalosis; the mildly high PCO2 is compensation moving in the same direction. The lecture lists high GI obstruction (loss of chloride in excess of ECF) as a cause, even though most vomiting small animals have metabolic acidosis.`,
  wrong: { 1: `Respiratory alkalosis needs a low PCO2.`, 2: `Most vomiting patients are acidotic, but this pH and HCO3- are high.`, 3: `PCO2 is up only as compensation; the pH is alkalemic.`, 4: `PCO2 and HCO3- move the same way, the pattern of a simple disorder with compensation.` }, flags: "Obstruction site supplied in stem." };
Q.a2 = { lec: AB, stem: `You need an arterial blood gas from an adult dairy cow with pneumonia. Which artery does the lecture list for farm animals?`,
  options: ["Auricular artery", "Transverse facial artery", "Pedal artery", "Brachial artery", "Great metatarsal artery"],
  why: `The lecture lists arterial sampling sites by species: small animals, pedal and femoral; horses, facial, transverse facial, great metatarsal, and brachial in foals; farm animals, auricular and caudal arteries. Samples are heparinized with no air bubbles.`,
  wrong: { 1: `The transverse facial artery is a horse site.`, 2: `The pedal artery is a small animal site.`, 3: `The brachial artery is listed for foals.`, 4: `The great metatarsal artery is a horse site.` }, flags: "None." };
Q.a3 = { lec: AB, stem: `A dog with acute pneumonia is tachypneic, and its PCO2 has fallen 20 mmHg below baseline over the past few hours. Using the lecture's table, what HCO3- change is expected?`,
  options: ["Decrease of 5 mmol/L", "Decrease of 11 mmol/L", "Increase of 3 mmol/L", "Increase of 7 mmol/L", "Decrease of 14 mmol/L"],
  why: `This is acute respiratory alkalosis. The table gives a 2.5 mmol/L decrease in HCO3- for each 10 mmHg decrease in PCO2, so a 20 mmHg fall predicts about 5 mmol/L.`,
  wrong: { 1: `This uses the chronic factor (5.5 per 10 mmHg); this change is acute.`, 2: `1.5 per 10 mmHg is the acute respiratory acidosis factor, and HCO3- should fall.`, 3: `3.5 per 10 mmHg is chronic respiratory acidosis.`, 4: `0.7 per unit is the metabolic factor for PCO2, not HCO3-.` }, flags: "None." };
Q.a4 = { lec: AB, stem: `A 12-year-old dog recovering from anesthesia on room air at sea level has clear lungs. Arterial gas: PaO2 68 mmHg and PaCO2 60 mmHg. What is the most likely cause of the hypoxemia?`,
  options: ["Hypoventilation", "Ventilation/perfusion mismatch", "Pulmonary contusions", "Pneumonia", "High-altitude barometric pressure"],
  why: `PAO2 = 147 - 60/0.8 = 72 mmHg, and the A-a gradient = 72 - 68 = 4 mmHg, which is normal (under 15). A normal gradient with high PaCO2 means hypoventilation, as in the lecture's post-anesthesia dog.`,
  wrong: { 1: `V/Q mismatch widens the gradient above 15 mmHg; this one is 4.`, 2: `Contusions are lung disease that would widen the gradient.`, 3: `Pneumonia widens the gradient, like the lecture's dog with crackles (27 mmHg).`, 4: `Altitude changes barometric pressure (the Denver example), but this dog is at sea level.` }, flags: "None." };
Q.a5 = { lec: AB, stem: `A 9-year-old dog with pulmonary edema and uremia has pH 7.12 (7.35-7.46), PCO2 52 mmHg (30.8-42.8), and HCO3- 15 mEq/L (18.8-25.6). Which interpretation is correct?`,
  options: ["Mixed respiratory and metabolic acidosis", "Metabolic acidosis with compensation", "Respiratory acidosis with compensation", "Chronic respiratory alkalosis", "Respiratory acidosis with metabolic alkalosis"],
  why: `High PCO2 (respiratory acidosis) and low HCO3- (metabolic acidosis, with uremia as a gain of acid) both lower the pH. The lecture says that when PCO2 and HCO3- change opposite to each other, a mixed disturbance is present; compensation moves them the same way.`,
  wrong: { 1: `Compensation for metabolic acidosis would lower PCO2, not raise it.`, 2: `Compensation for respiratory acidosis would raise HCO3-, not lower it.`, 3: `This is the slide's exception with a normal pH; this pH is very low.`, 4: `Metabolic alkalosis needs a high HCO3-; this one is low.` }, flags: "None." };
// ---------- SA UPPER AND LOWER AIRWAY PART 1 ----------
Q.s1 = { lec: SAUA, stem: `A 7-year-old Yorkshire terrier has a chronic, inducible "goose honk" cough that worsens with excitement. Cervical and thoracic radiographs show a normal tracheal diameter. Which test should come next?`,
  options: ["Fluoroscopy", "Bronchoscopy with BAL", "Laryngoscopy", "Thoracic CT", "Echocardiography"],
  why: `A goose honk cough in a middle-aged toy breed suggests tracheal collapse, and radiographs can be normal. The lecture's progressive diagnostics are radiographs, then fluoroscopy (real-time radiography showing dynamic collapse), then endoscopy with BAL.`,
  wrong: { 1: `Endoscopy with BAL is the third step, mainly for secondary bronchitis.`, 2: `Laryngoscopy evaluates arytenoid motion in laryngeal disease.`, 3: `CT/MRI is listed for masses and local invasion.`, 4: `Echocardiography assesses heart disease and pulmonary hypertension.` }, flags: "None." };
Q.s2 = { lec: SAUA, stem: `A 1-year-old dog boarded 5 days ago now has a sudden, non-productive "hoarking" cough triggered by excitement and tracheal pressure. He is bright, eating, and afebrile, with clear lungs. Which plan is most appropriate?`,
  options: ["Rest, cough suppressant at night", "Empiric antimicrobial course", "Canine influenza PCR and radiographs", "Bronchoscopy with BAL", "Round-the-clock cough suppressant"],
  why: `This is canine infectious tracheobronchitis (part of CIRDC), usually self-limiting over about 2 weeks. Treatment is rest with or without cough suppressants, not if productive and only at night.`,
  wrong: { 1: `The slide warns antimicrobials may induce resistance in a self-limiting disease.`, 2: `Workup is for signs beyond 2 weeks or systemic illness.`, 3: `Airway sampling is part of a workup reserved for prolonged or systemic disease.`, 4: `The slide limits cough suppressants to night use.` }, flags: "None." };
Q.s3 = { lec: SAUA, stem: `A 12-year-old dog with mitral valve disease now coughs, and radiographs confirm pulmonary edema. Which cough description from the lecture best fits pulmonary edema?`,
  options: ["Soft cough", "Goose honk cough", "Harsh paroxysmal cough", "Hoarking cough", "Cough after drinking"],
  why: `The lecture matches cough sounds to disease: soft for pneumonia and pulmonary edema, goose honk for tracheal collapse, hoarking for kennel cough, and harsh and paroxysmal for bronchitis.`,
  wrong: { 1: `Goose honk is tracheal collapse.`, 2: `Harsh and paroxysmal is bronchitis.`, 3: `Hoarking is kennel cough.`, 4: `Coughing after eating or drinking is a sign of laryngeal paralysis.` }, flags: "None." };
Q.s4 = { lec: SAUA, stem: `A 6-month-old puppy chewed an electrical cord 2 hours ago and is now dyspneic. Thoracic radiographs show an alveolar pattern. Which distribution is most expected?`,
  options: ["Caudodorsal to diffuse", "Cranioventral", "Perihilar", "Unilateral with mediastinal shift", "Patchy and multifocal"],
  why: `Electrocution causes non-cardiogenic pulmonary edema, which the lecture places with cardiogenic edema in a caudo-dorsal to diffuse distribution.`,
  wrong: { 1: `Cranioventral fits pneumonias, hemorrhage, neoplasia, and lung lobe torsion.`, 2: `Perihilar fits CHF.`, 3: `A unilateral pattern with shift fits atelectasis or airway obstruction.`, 4: `Patchy or multifocal fits contusions, hemorrhage, neoplasia, HWD, and TBE.` }, flags: "None." };
Q.s5 = { lec: SAUA, stem: `A 10-year-old dog has progressive stridor and a voice change. Laryngoscopy shows a mass distorting the larynx, and biopsy suggests a benign tumor. The owner wants surgery. Which imaging is usually needed first?`,
  options: ["CT of the laryngeal region", "Fluoroscopy", "Lateral cervical radiographs", "Ultrasound-guided aspirate", "Bronchoscopy"],
  why: `Benign laryngeal tumors have an excellent prognosis if they can be resected completely, and the lecture says CT is usually needed to evaluate before surgery. CT/MRI assesses masses and local invasion.`,
  wrong: { 1: `Fluoroscopy shows dynamic collapse and guides stents.`, 2: `Radiographs can show masses, but the slide specifies CT before surgery.`, 3: `Ultrasound helps with motion and aspiration; a biopsy is already done.`, 4: `Bronchoscopy evaluates the lower airways.` }, flags: "None." };
// ---------- SA LOWER AIRWAY PART 2 ----------
Q.l1 = { lec: SALA, stem: `While culture is pending for a dog with bacterial pneumonia, you choose empiric therapy. In the lecture's study of 264 dogs, which organism was isolated most often?`,
  options: ["Escherichia coli", "Pasteurella", "Streptococcus", "Klebsiella", "Bordetella bronchiseptica"],
  why: `E. coli led at 28%, followed by Pasteurella 25%, Streptococcus 23%, Klebsiella 15%, Staphylococcus 13%, and Pseudomonas and Bordetella 12% each. The lecture notes this can help in antimicrobial selection.`,
  wrong: { 1: `Pasteurella was second at 25%.`, 2: `Streptococcus was the top gram-positive at 23%.`, 3: `Klebsiella was 15%.`, 4: `Bordetella was 12%.` }, flags: "None." };
Q.l2 = { lec: SALA, stem: `A 6-month-old English springer spaniel has had recurrent respiratory infections since weaning. Radiographs show the heart on the right side, and abdominal imaging shows reversed organ positions. Which underlying disorder is most likely?`,
  options: ["Primary ciliary dyskinesia", "Eosinophilic bronchopneumopathy", "Idiopathic pulmonary fibrosis", "Canine chronic bronchitis", "Megaesophagus"],
  why: `PCD (immotile cilia syndrome) is a congenital microtubule defect in young dogs with chronic respiratory infections; with situs inversus and dextrocardia it is Kartagener's syndrome. Springers are a listed breed.`,
  wrong: { 1: `EBP affects young huskies with eosinophilic inflammation.`, 2: `IPF affects older dogs such as Westies.`, 3: `Chronic bronchitis affects middle-aged to older small breeds.`, 4: `Megaesophagus predisposes to aspiration but not dextrocardia.` }, flags: "None." };
Q.l3 = { lec: SALA, stem: `A 1-year-old miniature dachshund has progressive pneumonia that failed to respond to the first antimicrobial. BAL cytology identifies Pneumocystis organisms. Which treatment does the lecture list?`,
  options: ["Potentiated sulfonamide", "Fenbendazole", "Aminoglycoside nebulization", "Lowest-dose corticosteroid", "Theophylline"],
  why: `Pneumocystis is listed with protozoal and fungal pneumonias, in miniature dachshunds and Cavalier King Charles spaniels that may be immunodeficient, and is treated with potentiated sulfonamides.`,
  wrong: { 1: `Fenbendazole treats lungworms.`, 2: `Nebulization supports airway hydration; it is not the Pneumocystis drug.`, 3: `Corticosteroids are for EBP and are avoided in pneumonia.`, 4: `Theophylline is a bronchodilator.` }, flags: "None." };
Q.l4 = { lec: SALA, stem: `A 9-year-old miniature poodle has coughed loudly almost daily for 4 months, is systemically normal, and has a bronchial pattern; heartworm and Baermann tests are negative. Bronchoscopy shows mucus and hyperemic mucosa. Which BAL finding supports chronic bronchitis?`,
  options: ["Neutrophilic or mixed inflammation", "Eosinophilic inflammation", "Nematode larvae", "Pneumocystis organisms", "Intracellular bacteria and positive culture"],
  why: `Chronic bronchitis is cough for 2 or more consecutive months without other disease, in middle-aged to older small breeds, and is a diagnosis of exclusion. BAL shows neutrophilic or mixed inflammation and increased mucus.`,
  wrong: { 1: `Eosinophils point to EBP or allergic bronchitis.`, 2: `Larvae indicate lungworms.`, 3: `Pneumocystis is a separate pneumonia.`, 4: `Infection is an active disease to exclude or a complication.` }, flags: "None." };
Q.l5 = { lec: SALA, stem: `A 38-kg dog in general practice has severe pneumonia and is too unstable for anesthesia, and referral bronchoscopy is not available. Which airway sampling technique fits best?`,
  options: ["Transtracheal wash", "Endotracheal wash", "Bronchoalveolar lavage", "Transthoracic aspirate", "Thoracoscopic biopsy"],
  why: `The lecture lists transtracheal wash for large animals and unstable small animals, commonly used in general practice. Endotracheal wash suits cats and small dogs, and BAL is usually a referral procedure.`,
  wrong: { 1: `Endotracheal wash is for cats and small dogs.`, 2: `BAL is usually done in referral practice.`, 3: `Lung aspirate or biopsy is listed for diagnosing pulmonary neoplasia.`, 4: `Thoracotomy or thoracoscopy is listed for biopsy, not airway sampling.` }, flags: "None." };
// ---------- PRODUCTION ANIMALS ----------
Q.p1 = { lec: PROD, stem: `A 2-month-old Holstein heifer housed in a calf barn has fever, cough, and nasal discharge, and several pen mates are affected. Which BRD classification fits?`,
  options: ["Enzootic pneumonia", "Shipping fever", "Atypical interstitial pneumonia", "Verminous pneumonia", "Acute bovine pulmonary edema"],
  why: `Enzootic pneumonia affects Holsteins more than other breeds, in housed, preweaned calves up to 5 months old. Shipping fever affects beef cattle 6-18 months old, 10-21 days after arrival.`,
  wrong: { 1: `Shipping fever is beef cattle 6-18 months old after shipping.`, 2: `AIP is acute pulmonary edema and emphysema that looks like anaphylaxis.`, 3: `Verminous pneumonia is lungworm disease, seasonal in neonates.`, 4: `ABPEE affects cattle over 3 years on lush pasture.` }, flags: "None." };
Q.p2 = { lec: PROD, stem: `Several 4-month-old beef calves have fever of 107°F, pronounced dyspnea with open-mouth breathing and expiratory grunting, crackles, and subcutaneous emphysema. The nasal mucosa is normal. Which virus is most likely?`,
  options: ["BRSV", "BHV-1", "PI3", "BVDV", "BHV-5"],
  why: `BRSV affects only the respiratory tract and causes fever to 108°F, pronounced dyspnea, open-mouth breathing, expiratory grunting, crackles from bronchiolitis, and pulmonary and SC emphysema.`,
  wrong: { 1: `BHV-1 (IBR) causes red nose with nasal pustules.`, 2: `PI3 is milder than BRSV.`, 3: `BVDV is multisystemic and immunosuppressive.`, 4: `BHV-5 causes neurologic disease (encephalitis).` }, flags: "None." };
Q.p3 = { lec: PROD, stem: `In a feedlot pen of 200 calves, 26 (13%) show BRD signs within a week of arrival. Which action fits the lecture?`,
  options: ["Treat the entire group", "Treat only febrile calves", "Vaccinate with MLV now", "Wait and re-evaluate in 1 week", "Necropsy before any treatment"],
  why: `The lecture says to treat early, quarantine sick animals, re-evaluate often, and treat the entire group when more than 10% of the group is affected.`,
  wrong: { 1: `Individual treatment fits under 10%; this pen is at 13%.`, 2: `MLV on arrival at the feedlot increases BRD risk.`, 3: `The slide stresses treating early.`, 4: `Necropsy is a diagnostic step; the slide stresses treating early.` }, flags: "None." };
Q.p4 = { lec: PROD, stem: `Adult goats on wet pasture are mostly subclinical, but Baermann exams find larvae. The lungworm is hardy in the environment, needs a snail or slug host, and may need higher deworming doses. Which lungworm is it?`,
  options: ["Muellerius capillaris", "Dictyocaulus filaria", "Dictyocaulus viviparus", "Protostrongylus rufescens", "Metastrongylus spp."],
  why: `Muellerius capillaris is the most common lungworm in small ruminants, hardy in the environment, requires an ingested snail or slug intermediate host, causes more disease in goats than sheep, and may need higher macrocyclic lactone doses.`,
  wrong: { 1: `D. filaria has a direct life cycle with no snail.`, 2: `D. viviparus is the cattle lungworm.`, 3: `Protostrongylus affects bighorn sheep.`, 4: `Metastrongylus is the pig lungworm, using earthworms.` }, flags: "None." };
Q.p5 = { lec: PROD, stem: `A 3-year-old ewe has weight loss, tachypnea, and crackles. When her hind end is lifted, copious frothy fluid pours from the nostrils, and PCR on BAL fluid is positive for the causal retrovirus. Which control plan fits?`,
  options: ["Cull positives and offspring", "Vaccinate the remaining flock", "Long-acting oxytetracycline", "Ivermectin and pasture move", "Pasteurized colostrum and milk only"],
  why: `The wheelbarrow test with copious fluid and positive BAL PCR fits ovine pulmonary adenocarcinoma (Jaagsiekte). There is no treatment or vaccine, so control is to cull positives and their offspring.`,
  wrong: { 1: `OPA has no vaccine.`, 2: `OPA has no treatment.`, 3: `Deworming and moving pasture control lungworms.`, 4: `Avoiding colostrum and milk from positives is OPPV and CAE control.` }, flags: "None." };
Q.p6 = { lec: PROD, stem: `Two days after a cow was given fluids through an orogastric tube, she has fetid breath, fever, and dyspnea. Which diagnosis is most likely?`,
  options: ["Aspiration pneumonia", "Shipping fever", "Fog fever (ABPEE)", "Verminous pneumonia", "Atypical interstitial pneumonia"],
  why: `Aspiration pneumonia is most commonly iatrogenic, from placing a stomach tube or esophageal feeder. Necrotizing pneumonia gives stinky breath, and treatment is antibiotics, NSAIDs, and supportive care.`,
  wrong: { 1: `Shipping fever follows transport of beef cattle.`, 2: `ABPEE follows a move to lush pasture.`, 3: `Verminous pneumonia is lungworm disease.`, 4: `AIP causes edema and emphysema, not stinky breath.` }, flags: "None." };
// ---------- PIGS ----------
Q.g1 = { lec: PIG, stem: `A group of 12-week-old grower pigs has a chronic dry cough with low mortality. Lungs at necropsy show cranioventral purple-red consolidation. Which pathogen is most likely?`,
  options: ["Mycoplasma hyopneumoniae", "Actinobacillus pleuropneumoniae", "Pasteurella multocida", "Swine influenza A virus", "Glaesserella parasuis"],
  why: `Enzootic pneumonia from M. hyopneumoniae causes a chronic nonproductive cough with low mortality and cranioventral consolidation. It is confirmed by serum ELISA and PCR on nasal swabs.`,
  wrong: { 1: `APP causes sudden death and dorsocaudal lesions with pleuritis.`, 2: `P. multocida causes suppurative bronchopneumonia.`, 3: `Influenza has rapid onset and rapid disappearance.`, 4: `Glaesserella causes polyserositis.` }, flags: "None." };
Q.g2 = { lec: PIG, stem: `Seven-week-old nursery pigs show lameness, neurologic signs, and deaths. Necropsy shows fibrin on the pleura, pericardium, peritoneum, and joint surfaces. Which pathogen is most likely?`,
  options: ["Glaesserella parasuis", "Streptococcus suis", "Actinobacillus pleuropneumoniae", "Mycoplasma hyopneumoniae", "Pasteurella multocida"],
  why: `Glaesserella (formerly Haemophilus) parasuis causes polyserositis, meningitis, and arthritis, with fibrin on multiple serosal surfaces. The table lists Glasser's disease at 5-16 weeks, confirmed by ELISA and culture.`,
  wrong: { 1: `S. suis is listed as more neurologic, but the polyserositis description belongs to Glaesserella.`, 2: `APP causes dorsocaudal necrotizing pneumonia.`, 3: `M. hyo causes cranioventral consolidation and cough.`, 4: `P. multocida causes suppurative bronchopneumonia.` }, flags: "None." };
Q.g3 = { lec: PIG, stem: `Pigs of all ages in a barn suddenly cough and run a fever, and the outbreak resolves within about a week. Necropsy of one pig shows sharp cranioventral plum-red consolidation in multiple lobes. Which agent is most likely?`,
  options: ["Swine influenza A virus", "Porcine reproductive and respiratory syndrome virus", "Mycoplasma hyopneumoniae", "Porcine circovirus type 2", "Pasteurella multocida"],
  why: `Influenza affects all ages with rapid onset and rapid disappearance, and the lecture lists sharp cranioventral plum-red consolidation affecting multiple lobes. It is confirmed by ELISA and PCR on nasal swabs.`,
  wrong: { 1: `PRRSV causes diffuse tan-gray non-collapsing lungs.`, 2: `M. hyo causes a chronic cough.`, 3: `PCV2 is listed as a cause, but no rapid-onset pattern is given for it.`, 4: `P. multocida causes suppurative bronchopneumonia.` }, flags: "None." };
Q.g4 = { lec: PIG, stem: `A producer runs continuous flow, with pigs of different ages sharing one airspace, and has recurrent respiratory disease. Which production practice from the lecture best addresses this?`,
  options: ["All-in/all-out flow", "Feed-grade antimicrobials", "Higher stocking density", "Reduced ventilation for warmth", "Mixing pigs of different ages"],
  why: `The lecture's production practices are all-in/all-out flow, avoiding age mixing, and minimizing stress, alongside biosecurity, vaccination, and environmental management.`,
  wrong: { 1: `Feed-grade antimicrobials failed in the lecture's first case.`, 2: `The slide calls for proper stocking density.`, 3: `The slide calls for optimized ventilation.`, 4: `The slide says to avoid age mixing.` }, flags: "None." };
// ---------- EQUINE ----------
Q.q1 = { lec: EQ, stem: `A 2-year-old Thoroughbred has a respiratory noise and occasional dysphagia. On endoscopy, a smooth mass pops in and out of view below the epiglottis as the horse swallows, and the soft palate displaces intermittently. Which treatment does the lecture describe?`,
  options: ["Oral snare removal under GA", "Laser transection of entrapping tissue", "Laser resection of aryepiglottic folds", "Prosthetic laryngoplasty", "Endoscopic formalin injection"],
  why: `Subepiglottic cysts are congenital, and large ones displace the soft palate and cause distress or dysphagia. They are removed with a snare via the oral cavity (Gigli wire) under GA, leaving the mucosa to heal by second intention; prognosis is good.`,
  wrong: { 1: `Transecting the tissue treats epiglottic entrapment.`, 2: `Fold resection treats ADAF.`, 3: `Tie-back treats RLN.`, 4: `Formalin injection treats ethmoid hematoma.` }, flags: "None." };
Q.q2 = { lec: EQ, stem: `A 2-year-old Thoroughbred racehorse in training has a harsh inspiratory noise and is diagnosed with axial deviation of the aryepiglottic folds. Which treatment does the lecture list?`,
  options: ["Laser resection of the folds", "Prosthetic laryngoplasty", "Partial arytenoidectomy", "Ventriculocordectomy", "Modified Forssell's procedure"],
  why: `ADAF is seen in young racing Thoroughbreds with a harsh inspiratory noise and can be associated with DDSP. Treatment is laser resection of the aryepiglottic folds, and prognosis is fair.`,
  wrong: { 1: `Tie-back treats RLN.`, 2: `Partial arytenoidectomy treats arytenoid chondritis.`, 3: `Ventriculocordectomy reduces RLN noise.`, 4: `Modified Forssell's treats aerophagia.` }, flags: "None." };
Q.q3 = { lec: EQ, stem: `A 5-year-old Thoroughbred hurdler performs poorly. Endoscopy shows a thickened, distorted left arytenoid with granulation tissue projections, a contact lesion on the right arytenoid, and little left arytenoid movement. Medical treatment failed. Which surgery fits?`,
  options: ["Partial arytenoidectomy", "Prosthetic laryngoplasty", "Laser debridement of the lesion", "Ventriculocordectomy", "Laryngeal re-innervation"],
  why: `This is arytenoid chondritis. If arytenoid function is acceptable, the lesion can be lasered or debrided; if function is impaired or the cartilage chronically thickened, the lecture lists partial arytenoidectomy. Prognosis is guarded.`,
  wrong: { 1: `Tie-back is the lecture's surgery for RLN.`, 2: `Debridement is for chondritis with acceptable function.`, 3: `Ventriculocordectomy reduces RLN noise.`, 4: `Re-innervation is an RLN option.` }, flags: "None." };
Q.q4 = { lec: EQ, stem: `A 14-year-old pleasure horse has recurrent laryngeal neuropathy. The noise annoys the owner, but the horse copes with its light work. The owner wants the noise reduced, ideally with standing sedation. Which surgery fits?`,
  options: ["Ventriculocordectomy", "Prosthetic laryngoplasty", "Laryngeal re-innervation", "Arytenoidectomy", "Permanent tracheostomy"],
  why: `RLN management depends on use, age, owner expectations, complications, and cost. Ventriculocordectomy removes the vocal cord and ventricle that collapse into the airway, is the only surgery needed when noise is the main aim, and can be done standing with a laser.`,
  wrong: { 1: `Tie-back restores abduction for athletic function.`, 2: `Re-innervation is a different RLN option, not aimed at noise alone.`, 3: `Arytenoidectomy is a salvage procedure.`, 4: `Tracheostomy is for obstruction.` }, flags: "None." };
Q.q5 = { lec: EQ, stem: `A 9-year-old gelding keeps crib-biting despite removal from fixed objects, a cribbing strap, and management changes, and he has had epiploic foramen entrapment colic. The owner wants surgery with the best cosmetic result and success rate. Which procedure fits?`,
  options: ["Modified Forssell's", "Original Forssell's", "Prosthetic laryngoplasty", "Ventriculocordectomy", "Permanent tracheostomy"],
  why: `Modified Forssell's (omohyoideus and sternothyrohyoideus myotenectomy with bilateral spinal accessory neurectomy) gives the best cosmetic appearance and success, with more than 80% remission or improvement.`,
  wrong: { 1: `The original Forssell's also removes the sternomandibularis and is called brutal.`, 2: `Tie-back treats RLN.`, 3: `Ventriculocordectomy reduces RLN noise.`, 4: `Tracheostomy is for airway obstruction.` }, flags: "None." };
Q.q6 = { lec: EQ, stem: `A horse with acute upper airway obstruction needs an emergency tracheostomy. After a vertical skin incision and blunt division of the sternothyrohyoideus, how far around the trachea may the horizontal incision between rings extend?`,
  options: ["Up to one third", "Up to one half", "Full circumference", "Remove 3-4 rings", "Up to one quarter"],
  why: `The lecture's technique uses the midline at the middle or upper third of the neck, an 8-10 cm vertical incision, blunt division of the sternothyrohyoideus, and a horizontal incision between rings of up to one third of the circumference.`,
  wrong: { 1: `The slide limit is one third.`, 2: `A full circumference cut is not part of the technique.`, 3: `Removing 3-4 rings creates a permanent tracheostomy.`, 4: `The slide value is one third.` }, flags: "None." };
// ---------- CBL ----------
Q.b1 = { lec: CBL, stem: `A 6-year-old cat with known feline asthma arrives open-mouth breathing with severe expiratory effort. Which first step best fits the case's guidance?`,
  options: ["Oxygen and injectable terbutaline", "Restraint for immediate radiographs", "Oral prednisolone 1-2 mg/kg", "Cough suppressant", "Inhaled fluticasone"],
  why: `These cats can die easily if stressed. For distress, the case lists an oxygen cage, bronchodilators (injectable terbutaline for status asthmaticus), and possibly sedation and steroids.`,
  wrong: { 1: `Stress can kill a cat in distress; stabilize first.`, 2: `Oral steroids are long-term treatment.`, 3: `Cough suppressants are generally avoided.`, 4: `Inhaled steroids are maintenance therapy.` }, flags: "None." };
Q.b2 = { lec: CBL, stem: `Two weeks after weaning, transport, and commingling, several steers have fever and respiratory distress. Stress and viral damage have let a commensal bacterium proliferate in the lower airway. Which lesion is characteristic?`,
  options: ["Acute fibrinous bronchopneumonia", "Diffuse interstitial pneumonia", "Pulmonary edema and emphysema", "Hemorrhagic necrotizing dorsocaudal pneumonia", "Eosinophilic bronchopneumopathy"],
  why: `In shipping fever, stress impairs immunity and viruses damage innate defenses, letting commensal Mannheimia haemolytica proliferate. This causes acute fibrinous bronchopneumonia, severe toxemia, fever, and respiratory distress.`,
  wrong: { 1: `Diffuse interstitial pneumonia fits PRRSV in pigs.`, 2: `Edema and emphysema fit ABPEE and AIP.`, 3: `This is APP in pigs.`, 4: `EBP is a canine disease.` }, flags: "None." };
Q.b3 = { lec: CBL, stem: `A producer plans to buy 120 weaned calves. Which plan from the case best reduces BRD risk in the new arrivals?`,
  options: ["Complete vaccines before transport", "Buy from many small sources", "MLV vaccination on arrival", "Mix groups during transport", "Mix with resident cattle on arrival day"],
  why: `The case's buying-in plan is a known source, as few sources as possible, no transport when diseased or mixing, quarantine on arrival, and completing the vaccine course before transport.`,
  wrong: { 1: `The case says buy from as few sources as possible.`, 2: `MLV on arrival at a feedlot increases BRD risk.`, 3: `The case says not to transport when mixing.`, 4: `New arrivals should be quarantined.` }, flags: "None." };

const order = [
  "c1","a1","q1","p1","s1","l1","g1","c2","q2","b1",
  "p2","c3","a2","s2","q3","l2","p3","g2","c4","b2",
  "a3","q4","s3","p4","l3","c5","g3","q5","a4","s4",
  "p5","l4","c6","q6","a5","s5","g4","l5","p6","b3",
];
const pos = [2,0,3,1,4, 1,4,0,3,2, 3,2,4,0,1, 4,1,2,0,3, 0,3,1,4,2, 2,4,3,1,0, 1,0,4,2,3, 3,2,0,4,1];
const qs = order.map((k, i) => {
  const q = Q[k], p = pos[i];
  const idx = [1, 2, 3, 4]; idx.splice(p, 0, 0);
  const wrong = {}; idx.forEach((o, n) => { if (o) wrong[n] = q.wrong[o]; });
  return { lec: q.lec, stem: q.stem, options: idx.map((o) => q.options[o]), correct: p, why: q.why, wrong, flags: q.flags, key: k };
});
module.exports = { qs };
