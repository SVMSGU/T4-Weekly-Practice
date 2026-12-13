// Week 8 Exam Mode: 40 questions, correct-first then placed
const { ARR, ECG, ACQ, CONG, CHF, IMG, CBL } = require("./lec");
const Q = {};
// ---------- ARRHYTHMIAS PART 1 ----------
Q.a1 = { lec: ARR, stem: `An 8-year-old Great Dane with DCM has atrial fibrillation with a ventricular rate of 230 bpm. Which goal should guide his drug therapy?`,
  options: ["Rate below 150 bpm", "Rate below 180 bpm", "Conversion to sinus rhythm", "Rate below 50 bpm", "Elimination of f waves"],
  why: `Sinus conversion is rare in atrial fibrillation, so the slide's goal is to slow AV conduction: under 150 bpm in dogs, using diltiazem or digoxin, with or without amiodarone or a beta-blocker. AF often accompanies the marked atrial enlargement of DCM.`,
  wrong: { 1: `Under 180 bpm is the slide's target for cats.`, 2: `The slide states sinus conversion is rare; the goal is rate control.`, 3: `Under 50 bpm is where sinus bradycardia usually causes clinical signs in dogs.`, 4: `The atria keep fibrillating; the goal is slowing AV conduction, not ending atrial activity.` }, flags: "None." };
Q.a2 = { lec: ARR, stem: `An 11-year-old mixed-breed dog has weakness with sinus bradycardia at 45 bpm. Tests for underlying disease are negative, and an atropine challenge raises the heart rate to 90 bpm. The owner wants an oral drug. Which choice is closest to oral atropine?`,
  options: ["Hyoscyamine", "Terbutaline", "Theophylline", "Albuterol", "Diltiazem"],
  why: `A rise to 150% or more of the starting rate is a positive atropine challenge, so oral anticholinergics or sympathomimetics can be considered. The sinus bradycardia slide names hyoscyamine as the closest to oral atropine.`,
  wrong: { 1: `Terbutaline is a sympathomimetic, not an anticholinergic.`, 2: `Theophylline is a sympathomimetic with availability problems, and compounding decreases its efficacy.`, 3: `Albuterol is a sympathomimetic, not an atropine-like drug.`, 4: `Diltiazem slows conduction and would worsen bradycardia.` }, flags: "None." };
Q.a3 = { lec: ARR, stem: `A 5-year-old Labrador Retriever has a sustained supraventricular tachycardia at 300 bpm, thought to use a reentrant circuit through the AV node. While drugs are drawn up, which bedside maneuver may slow or block it temporarily?`,
  options: ["Bilateral ocular pressure", "Atropine challenge", "Defibrillation", "Calcium gluconate bolus", "Lidocaine followed by sotalol"],
  why: `A vagal maneuver can slow or block a reentrant SVT involving the AV node temporarily. The slide's methods are bilateral ocular pressure for 15-20 seconds or massage of the carotid sinuses below the mandible in the jugular furrow.`,
  wrong: { 1: `An atropine challenge tests vagal influence in bradyarrhythmias, not a tachycardia.`, 2: `Defibrillation is only for pulseless VT and ventricular fibrillation.`, 3: `Calcium gluconate is the first treatment for hyperkalemia.`, 4: `Lidocaine and sotalol target ventricular arrhythmias, and they are drugs, not a bedside maneuver.` }, flags: "None." };
Q.a4 = { lec: ARR, stem: `A 4-year-old mixed-breed dog was hit by a car 24 hours ago. He now has sustained ventricular tachycardia at 280 bpm with weak pulses and pale mucous membranes. Which drug is the emergent first choice?`,
  options: ["IV lidocaine", "IV diltiazem", "Oral sotalol", "Digoxin", "Oral mexiletine with sotalol"],
  why: `Thoracic trauma is a predisposing factor in the first 24-48 hours, and this dog is compromised. The V-tac therapy slide lists IV lidocaine first among emergent options, and lidocaine (class Ib) is usually first line for ventricular tachyarrhythmias.`,
  wrong: { 1: `Diltiazem is a class IV drug for SVT.`, 2: `Oral sotalol prevents VT long term, not as the emergent first choice.`, 3: `Digoxin is an SVT and AF drug that is also pro-arrhythmic.`, 4: `Mexiletine with sotalol is the slide's chronic VT combination.` }, flags: "None." };
Q.a5 = { lec: ARR, stem: `A 6-year-old dog that has vomited for 2 days develops ventricular tachycardia that does not respond to IV lidocaine. Serum potassium is 2.6 mmol/L (reference interval 3.5-5.5). Which step should come next?`,
  options: ["Correct the hypokalemia", "Add IV amiodarone", "Calcium gluconate", "Defibrillation", "Add IV procainamide infusion"],
  why: `The V-tac therapy slide says to check electrolytes, especially K+ and Mg++, because hypokalemia can decrease the effects of antiarrhythmics. Correcting K+ gives the drugs a chance to work.`,
  wrong: { 1: `Amiodarone is another emergent option, but low K+ would blunt it as well.`, 2: `Calcium gluconate treats high K+, not low K+.`, 3: `Defibrillation is only for pulseless VT or VF; this dog has a pulse.`, 4: `Procainamide is also an emergent option, but hypokalemia would still blunt it.` }, flags: "Potassium value and reference interval supplied." };
Q.a6 = { lec: ARR, stem: `A 12-year-old dog collapses on walks. The ECG shows regular P waves at 140 bpm and regular QRS complexes at 40 bpm, with P-R intervals that vary from beat to beat and no consistent link between P waves and QRS complexes. Which rhythm is this?`,
  options: ["Third-degree AV block", "Atrial standstill", "Sinus bradycardia", "Second-degree Mobitz II", "First-degree AV block"],
  why: `No relationship between P waves and QRS complexes defines third-degree AV block; the slow ventricular rate comes from ventricular escape or AV nodal beats. The heart block poem: "If Ps and Qs don't agree, then you have a third degree." Treatment is a pacemaker.`,
  wrong: { 1: `Atrial standstill is a slow regular rhythm with ventricular escape and no working atria; these P waves are regular.`, 2: `In sinus bradycardia every P is followed by a QRS.`, 3: `Mobitz II has a steady P-R on conducted beats.`, 4: `In first-degree block every P is conducted, with a long P-R.` }, flags: "None." };
Q.a7 = { lec: ARR, stem: `A 3-year-old dog is hypovolemic from 2 days of profuse diarrhea. The ECG shows a regular sinus tachycardia at 200 bpm. Which treatment addresses the tachycardia?`,
  options: ["Treat the hypovolemia", "IV diltiazem", "Atenolol", "Digoxin", "IV procainamide infusion"],
  why: `Hypovolemia is on the slide's list of causes of sinus tachycardia, with fear, hyperthyroidism, cardiac tamponade, and heart failure. The treatment is the underlying cause. The slide also warns that sinus tachycardia can look like SVT, which is when antiarrhythmics are tempting.`,
  wrong: { 1: `Diltiazem is an SVT drug; this is a sinus rhythm with a cause.`, 2: `Beta-blockers treat SVT and need caution; they do not fix hypovolemia.`, 3: `Digoxin slows nodal conduction for SVT and AF.`, 4: `Procainamide is for emergent SVT or VT, not sinus tachycardia.` }, flags: "None." };
// ---------- INTERPRETING ECGs ----------
Q.g1 = { lec: ECG, stem: `A rhythm strip from a 5-year-old dog is recorded at 25 mm/sec. The R-R interval is a steady 2 large boxes. What is the heart rate?`,
  options: ["150 bpm", "300 bpm", "750 bpm", "75 bpm", "1,500 bpm"],
  why: `With large squares, the rate slide divides 600 by the count at 50 mm/sec, or 300 at 25 mm/sec. Here 300 / 2 = 150 bpm.`,
  wrong: { 1: `600 is the large-box numerator for 50 mm/sec paper.`, 2: `1500 is the small-box numerator at 25 mm/sec, not the large-box one.`, 3: `75 bpm would need an R-R of 4 large boxes.`, 4: `3000 is the small-box numerator at 50 mm/sec.` }, flags: "None." };
Q.g2 = { lec: ECG, stem: `A 1-year-old, 25-kg dog has a lead II ECG at 50 mm/sec with deep S waves of normal duration. The QRS is 0.05 seconds, the R wave is 1.5 mV, and the P waves are 0.03 seconds and 0.2 mV. Which interpretation fits?`,
  options: ["RV enlargement", "LV enlargement", "Right bundle branch block", "Left bundle branch block", "Atrial enlargement"],
  why: `On the "quick and dirty" slide, increased S-wave amplitude means right ventricular enlargement, and increased S-wave duration means right bundle branch block. These S waves are deep with normal duration.`,
  wrong: { 1: `LV enlargement is a tall R wave; this R is 1.5 mV.`, 2: `RBBB is a wide S wave; these are normal in duration.`, 3: `LBBB is a wide R wave; this QRS is 0.05 seconds.`, 4: `These P waves are within normal duration and amplitude.` }, flags: "None." };
Q.g3 = { lec: ECG, stem: `A resting 4-year-old Beagle has a heart rate that rises as she breathes in and falls as she breathes out. Every QRS follows a normal P wave with a constant P-R interval. Which rhythm is this?`,
  options: ["Sinus arrhythmia", "Atrial fibrillation", "Second-degree AV block", "Sick sinus syndrome", "Accelerated idioventricular rhythm"],
  why: `Sinus arrhythmia is phasic with respiration, increasing with inspiration and decreasing with expiration, at slower rates from vagal tone. It is a normal canine rhythm on the measurement table.`,
  wrong: { 1: `AF is irregularly irregular with f waves instead of P waves.`, 2: `Second-degree block drops QRS complexes after some P waves.`, 3: `Sick sinus syndrome alternates long pauses with paroxysmal SVT.`, 4: `AIVR is made of ventricular beats, not sinus beats.` }, flags: "None." };
Q.g4 = { lec: ECG, stem: `A technician has recorded a lead II strip only at 25 mm/sec. The clinician wants to measure P-wave duration and the P-R interval. What is the next step?`,
  options: ["Record again at 50 mm/sec", "Measure the 25 mm/sec strip", "Count complexes per pen length", "Measure in lead aVL instead", "Order a Holter recording"],
  why: `25 mm/sec puts more complexes on the paper to check rhythm and morphology, but the slides say to do measurements of size and shape only on 50 mm/sec paper. The reference measurements are given for lead II.`,
  wrong: { 1: `The slides reserve measurements for 50 mm/sec paper.`, 2: `A pen count gives the rate, not interval durations.`, 3: `The reference measurements are for lead II.`, 4: `A Holter assesses rhythm over time, as in ARVC rechecks, not wave durations.` }, flags: "None." };
Q.g5 = { lec: ECG, stem: `A 10-year-old, 30-kg dog has a lead II ECG at 50 mm/sec. The heart rate is 110 bpm, every P wave is followed by a QRS complex, the P-R interval is 0.18 seconds, and the QRS is 0.05 seconds. Which finding is present?`,
  options: ["First-degree AV block", "Second-degree Mobitz I", "Third-degree AV block", "Left bundle branch block", "Sinus bradycardia"],
  why: `The canine P-R range is 0.06-0.13 seconds, so 0.18 seconds is prolonged while every beat is still conducted. The heart block poem: "If the R is far from P, then you have a first degree."`,
  wrong: { 1: `Mobitz I lengthens the P-R until a beat drops; no beats drop here.`, 2: `Third-degree block has no P-QRS relationship.`, 3: `LBBB widens the R wave; this QRS is 0.05 seconds.`, 4: `110 bpm is within the adult canine range of 70-160.` }, flags: "None." };
Q.g6 = { lec: ECG, stem: `A calm 6-year-old cat has an ECG with a regular rhythm at 220 bpm. Every P wave is followed by a QRS, the P-R interval is 0.07 seconds, the QRS is 0.03 seconds, and the R wave is 0.5 mV. Which interpretation fits?`,
  options: ["Normal feline ECG", "Prolonged P-R interval", "Supraventricular tachycardia", "LV enlargement", "Wide QRS complexes"],
  why: `The feline column of the measurement table gives a heart rate of 160-240, a P-R of 0.05-0.09 seconds, a QRS under 0.04 seconds, and an R wave under 0.9 mV. Every value here is within range, and sinus tachycardia is a normal feline rhythm on the table.`,
  wrong: { 1: `0.07 seconds is within the feline P-R range of 0.05-0.09.`, 2: `220 bpm is within the feline range of 160-240.`, 3: `The feline R-wave limit is 0.9 mV; this R is 0.5.`, 4: `The feline QRS limit is 0.04 seconds; this QRS is 0.03.` }, flags: "None." };
// ---------- ACQUIRED ----------
Q.c1 = { lec: ACQ, stem: `A 10-year-old Cavalier King Charles Spaniel has stage B2 myxomatous mitral valve disease and starts treatment. Which home measurement should the owner track as the earliest sign of pulmonary edema?`,
  options: ["Resting respiratory rate", "Coughing frequency", "Exercise tolerance", "Abdominal girth measurement", "Syncope episodes"],
  why: `Client education on the valvular endocardiosis slide is to monitor the respiratory rate at rest, the earliest sign of pulmonary edema. B2 is the stage the ACVIM table marks for treatment.`,
  wrong: { 1: `Cough has cardiac and many non-cardiac causes.`, 2: `Exercise intolerance is a low-output (forward) sign that usually comes later.`, 3: `Abdominal distention (ascites) reflects right-sided failure, not pulmonary edema.`, 4: `Syncope is a low-output sign, not an early sign of edema.` }, flags: "None." };
Q.c2 = { lec: ACQ, stem: `A 5-month-old grower pig recovered from diamond-shaped skin lesions several weeks ago. It now grows poorly, and at necropsy vegetative lesions are found on a heart valve. Which organism is most likely?`,
  options: ["Erysipelothrix", "Streptococcus suis", "Escherichia coli", "Staphylococcus", "Bartonella"],
  why: `The swine endocarditis slide states that pigs with Erysipelothrix rhusiopathiae (diamond skin disease) can develop endocarditis after surviving the skin disease. Lesions are vegetative and can affect any valve.`,
  wrong: { 1: `S. suis is the other swine agent, linked to skin, meningitis, and endocarditis, not diamond skin lesions.`, 2: `E. coli is a small-animal endocarditis agent on the slides.`, 3: `Staph is a small-animal endocarditis agent.`, 4: `Bartonella is the small-animal culture-negative agent.` }, flags: "None." };
Q.c3 = { lec: ACQ, stem: `Several young Red Holstein cows in one herd have exercise intolerance, falling milk yield, subcutaneous edema, and jugular congestion. Echocardiography shows ventricular dilation, and a hereditary cardiomyopathy is confirmed. Which herd-level step is most appropriate?`,
  options: ["Carrier genetic testing", "Pimobendan for affected cows", "Taurine supplementation", "Selenium supplementation", "Monensin-free feed"],
  why: `Bovine hereditary DCM is autosomal recessive (an OPA3 nonsense mutation in Red Holsteins), terminal, and not cost-effective to treat. The slide's prevention is genetic testing to identify carriers for targeted breeding.`,
  wrong: { 1: `Treatment is generally not cost-effective in BDCMP.`, 2: `Taurine deficiency is the historic feline nutritional cause.`, 3: `Selenium deficiency is a secondary DCM cause in dogs, not a hereditary disease.`, 4: `Monensin is a toxic cause of secondary DCM; this disease is hereditary.` }, flags: "None." };
Q.c4 = { lec: ACQ, stem: `A young dog with known exposure to reduviid bugs has several types of tachyarrhythmia and AV conduction disturbances. Which agent is most likely causing the myocarditis?`,
  options: ["Trypanosoma", "Toxoplasma", "Neospora", "Hepatozoon", "Canine distemper virus"],
  why: `Chagas' disease is caused by Trypanosoma and spread by reduviid bugs. Acute disease brings tachyarrhythmias, AV conduction disturbances, and sudden death; chronic myocarditis brings generalized or right-sided cardiomegaly.`,
  wrong: { 1: `Toxoplasma is a protozoal myocarditis cause, but not reduviid-borne.`, 2: `Neospora is another protozoal cause without the reduviid link.`, 3: `Hepatozoon is on the protozoal list but is not Chagas' disease.`, 4: `Distemper myocarditis is dominated by multisystemic signs.` }, flags: "None." };
Q.c5 = { lec: ACQ, stem: `Ultrasound of a 7-year-old beef cow shows a soft-tissue mass at the heart base. Which lesion is most likely?`,
  options: ["Lymphoma", "Chemodectoma", "Hemangiosarcoma", "Valve vegetation", "Cavitary lung nodule"],
  why: `The "heart base tumors of note" slide lists chemodectoma for brachycephalic animals, hemangiosarcoma for dogs, and lymphoma for cattle.`,
  wrong: { 1: `Chemodectoma is listed for brachycephalic animals.`, 2: `Hemangiosarcoma is listed for dogs.`, 3: `Vegetations sit on valves (the tricuspid in cows), not as a heart base mass.`, 4: `A cavitary nodule (abscess or tumor) is a lung lesion.` }, flags: "None." };
Q.c6 = { lec: ACQ, stem: `A 10-year-old male neutered Maine Coon is in congestive heart failure from HCM with systolic anterior motion and dynamic outflow obstruction (HOCM). Furosemide and clopidogrel are started. Which drug should be avoided?`,
  options: ["Pimobendan", "Torsemide", "Ultra-low-dose aspirin", "Atenolol", "Benazepril"],
  why: `The feline treatment slide lists pimobendan as an option in CHF but marks it "NOT HOCM." Outflow obstruction is the exception that rules it out.`,
  wrong: { 1: `Torsemide is the slide's option if furosemide is refractory.`, 2: `Ultra-low-dose aspirin may be added to clopidogrel.`, 3: `Beta-blockers are listed for HCM and HOCM.`, 4: `Benazepril is the slide's choice if the cat is hypertensive.` }, flags: "None." };
Q.c7 = { lec: ACQ, stem: `A 12-year-old female spayed cat with subclinical HCM has severe left atrial enlargement with "smoke" in the left atrium and a normal rhythm. Which drug is recommended?`,
  options: ["Clopidogrel", "Pimobendan", "Furosemide", "Atenolol", "Unfractionated heparin"],
  why: `Smoke in the LA signals thrombus risk and is a negative prognostic factor. For subclinical HCM, the slide recommends clopidogrel with or without ultra-low-dose aspirin; clopidogrel blocks the P2Y12 ADP receptor on platelets.`,
  wrong: { 1: `Pimobendan is a plus-or-minus option in CHF, not in subclinical cats.`, 2: `Furosemide treats CHF; this cat is subclinical.`, 3: `Beta-blockers are for obvious LV dysfunction or a malignant tachyarrhythmia.`, 4: `Heparin is an injectable anticoagulant on the table, not the subclinical recommendation.` }, flags: "None." };
// ---------- CONGENITAL ----------
Q.k1 = { lec: CONG, stem: `A 10-week-old female Maltese has a continuous murmur at the left heart base and bounding pulses, and a patent ductus arteriosus is suspected. Which radiographic finding is expected?`,
  options: ["Overcirculated pulmonary vessels", "Under-perfused lungs", "Post-stenotic pulmonary artery dilation", "Right heart enlargement", "Flattened diaphragm"],
  why: `A left-to-right PDA volume-overloads the pulmonary circulation, LA, and LV. The PDA radiograph slide lists an enlarged LV and LA, over-circulated pulmonary vessels, and a ductus bump.`,
  wrong: { 1: `Under-perfused lungs are the TOF finding.`, 2: `Post-stenotic dilation is the PS (and SAS) finding.`, 3: `Right heart enlargement fits tricuspid dysplasia.`, 4: `A flattened diaphragm is hyperinflation in feline asthma.` }, flags: "None." };
Q.k2 = { lec: CONG, stem: `A 6-month-old puppy has a holosystolic murmur loudest on the right. Echocardiography shows a small membranous ventricular septal defect with no chamber enlargement. Which prognosis is most accurate?`,
  options: ["Normal life span possible", "50% die within a year", "Over 50% sudden death in 3 years", "Guarded to poor prognosis", "Survival under 6 months"],
  why: `VSD signs depend on severity. The slide says small defects can have a normal life span, and some close by 2 years of age.`,
  wrong: { 1: `50% death within a year is the untreated PDA figure.`, 2: `Sudden death in over 50% within 3 years is SAS with a high gradient.`, 3: `Guarded to poor is the tricuspid dysplasia prognosis.`, 4: `Under 6 months is ARVC with CHF.` }, flags: "None." };
Q.k3 = { lec: CONG, stem: `An 8-month-old male English Bulldog has a systolic crescendo-decrescendo murmur with a click at the left heart base. Doppler across a dysplastic pulmonic valve shows a gradient of 110 mmHg, and balloon valvuloplasty is planned. Which anatomy must be evaluated first?`,
  options: ["Coronary artery anatomy", "Ductus arteriosus patency", "Tricuspid leaflet position", "Mitral chordae length", "Membranous septum"],
  why: `A gradient over 80 mmHg is severe PS. The PS repair slide flags a single anomalous coronary artery in Bulldogs and Boxers before balloon valvuloplasty, which is done under fluoroscopy.`,
  wrong: { 1: `Ductal patency matters for PDA, not PS ballooning.`, 2: `Leaflet displacement defines tricuspid dysplasia.`, 3: `Chordae abnormalities define mitral dysplasia.`, 4: `The membranous septum is the usual VSD site.` }, flags: "None." };
Q.k4 = { lec: CONG, stem: `A 5-month-old male Labrador Retriever has ascites and jugular pulses. Echocardiography shows a displaced tricuspid valve leaflet and right heart enlargement. Which diagnosis fits?`,
  options: ["Tricuspid valve dysplasia", "Pulmonic stenosis", "Mitral valve dysplasia", "Tetralogy of Fallot", "Reversed patent ductus arteriosus"],
  why: `Labradors top the tricuspid dysplasia breed list (M>F). A displaced, Ebstein-like leaflet causes right heart enlargement and right CHF, with a guarded to poor prognosis.`,
  wrong: { 1: `PS thickens the RV against a stenotic valve; the leaflet is not displaced.`, 2: `Mitral dysplasia affects the left heart.`, 3: `TOF causes cyanosis with a VSD and an overriding aorta.`, 4: `Reversed PDA causes differential cyanosis.` }, flags: "None." };
Q.k5 = { lec: CONG, stem: `A 2-year-old male Bull Terrier has a left apical holosystolic murmur, a cough, and pulmonary edema. Echocardiography shows shortened chordae tendineae and abnormal cusp attachment of the mitral valve. Which diagnosis fits?`,
  options: ["Mitral valve dysplasia", "Myxomatous mitral valve disease", "Subaortic stenosis", "Infective endocarditis", "Dilated cardiomyopathy"],
  why: `Bull Terriers lead the mitral dysplasia list (M>F). Shortened or elongated chordae and abnormal cusp attachment are the lesions, and the slide says signs resemble DVD except in younger dogs.`,
  wrong: { 1: `MMVD is degenerative in older small to mid-sized breeds.`, 2: `SAS causes a left basilar ejection murmur.`, 3: `Endocarditis brings fever and systemic illness.`, 4: `DCM is loss of contractility, not a chordal defect.` }, flags: "None." };
Q.k6 = { lec: CONG, stem: `A 3-year-old Golden Retriever has subaortic stenosis with a Doppler gradient of 90 mmHg. The owner asks what complication the defect predisposes the dog to. Which is correct?`,
  options: ["Infective endocarditis", "Shunt reversal", "Polycythemia", "Differential cyanosis", "Pulmonary overcirculation"],
  why: `The SAS treatment slide ends with a starred point: predisposition for infective endocarditis. The acquired lecture also lists SAS as a predisposing cause of endocarditis.`,
  wrong: { 1: `Shunt reversal is a PDA complication.`, 2: `Polycythemia is the TOF complication.`, 3: `Differential cyanosis marks a reversed PDA.`, 4: `Overcirculation is the left-to-right PDA finding.` }, flags: "None." };
Q.k7 = { lec: CONG, stem: `A 9-year-old dog with heart disease has a systolic blood pressure of 180 mmHg on repeated Doppler readings. Which mechanism best explains why many cardiac patients are hypertensive?`,
  options: ["RAAS activation", "Increased parasympathetic tone", "Decreased sympathetic tone", "Eccentric hypertrophy", "Pulmonary overcirculation"],
  why: `The pulse pressure slide reminds students that most cardiac patients will be hypertensive, and gives the reason: RAAS. Neurohormonal activation also raises sympathetic tone and lowers parasympathetic tone.`,
  wrong: { 1: `Parasympathetic tone decreases in heart disease.`, 2: `Sympathetic tone increases in heart disease.`, 3: `Eccentric hypertrophy is a response to volume overload, not a cause of hypertension.`, 4: `Overcirculation is a pulmonary finding in PDA.` }, flags: "None." };
// ---------- CHF ----------
Q.h1 = { lec: CHF, stem: `A dog's murmur is loud, and a thrill can be felt over the precordium, but the murmur cannot be heard once the stethoscope is lifted off the chest wall. Which grade is it?`,
  options: ["Grade V", "Grade IV", "Grade VI", "Grade III", "Grade II"],
  why: `Grade V is a loud murmur with a precordial thrill. Grade VI is very loud and can be heard with the stethoscope off the body wall.`,
  wrong: { 1: `Grade IV is loud without a thrill.`, 2: `Grade VI is heard off the chest wall.`, 3: `Grade III is of moderate intensity.`, 4: `Grade II is soft but consistent in a quiet room.` }, flags: "None." };
Q.h2 = { lec: CHF, stem: `A 10-year-old dog has a fluid wave on abdominal palpation and jugular pulses. Lung sounds are normal, and there is no cough. Which process explains these findings?`,
  options: ["Right-sided backward failure", "Left-sided backward failure", "Low-output forward failure", "Biventricular backward failure", "Mainstem bronchus compression"],
  why: `Hepatic congestion and ascites come from right-sided backward heart failure in any species, and jugular pulses reflect increased venous pressure from right-sided failure. Hearts like to fail backwards.`,
  wrong: { 1: `Left-sided backward failure causes pulmonary edema in dogs.`, 2: `Forward failure brings exercise intolerance, syncope, and pre-renal azotemia.`, 3: `Normal lungs argue against a left-sided component.`, 4: `Bronchial compression by an enlarged heart causes cough, which this dog does not have.` }, flags: "None." };
Q.h3 = { lec: CHF, stem: `A dog with first-time congestive heart failure is discharged on furosemide and benazepril. When should renal parameters be rechecked?`,
  options: ["In 3 days", "In 3-10 days", "In 18 months", "Every 2-4 months", "In 6-8 weeks"],
  why: `The chronic CHF therapy slides say to recheck renal parameters 3 days after starting furosemide, and the ACE inhibitor slide gives the same 3-day recheck.`,
  wrong: { 1: `3-10 days is the feline stage C recheck.`, 2: `18 months is the echo recheck for B1 and B2 cats.`, 3: `Every 2-4 months is the later feline stage C schedule.`, 4: `6-8 weeks is the endocarditis antibiotic course.` }, flags: "None." };
Q.h4 = { lec: CHF, stem: `A 10-year-old dog has severe mitral regurgitation causing chronic volume overload of the left heart. Which remodeling pattern is expected in the left ventricle?`,
  options: ["Eccentric hypertrophy", "Concentric hypertrophy", "Fatty infiltration", "Endomyocardial fibrosis", "Loss of half the myocytes"],
  why: `Increased volume causes eccentric hypertrophy, with myocardial fibers added in series. Increased pressure causes concentric hypertrophy, with fibers added in parallel.`,
  wrong: { 1: `Concentric hypertrophy follows pressure overload, as in SAS.`, 2: `Fatty infiltration is part of ARVC.`, 3: `Endomyocardial fibrosis is feline RCM.`, 4: `Loss of over 50% of cardiomyocytes is bovine hereditary DCM.` }, flags: "None." };
Q.h5 = { lec: CHF, stem: `A 13-year-old cat with chronic kidney disease has repeated Doppler systolic readings of 200 mmHg. Target-organ evaluation begins with the organ whose damage would speed her CKD. Which test addresses this?`,
  options: ["Urine protein measurement", "Fundic examination", "Brain MRI", "Echocardiography", "Thoracic radiographs for heart size"],
  why: `On the target organ damage slide, the kidneys suffer progression of CKD, evaluated with creatinine, proteinuria, and GFR. Proteinuria is one of the listed kidney tests.`,
  wrong: { 1: `A fundic exam evaluates the eyes for retinopathy.`, 2: `MRI evaluates the brain for encephalopathy or stroke.`, 3: `Echo evaluates the heart for LV hypertrophy.`, 4: `Radiographs assess heart size, a cardiac target.` }, flags: "None." };
Q.h6 = { lec: CHF, stem: `A dog in acute congestive heart failure is on oxygen and IV furosemide. Which drug on the emergency list works by venodilation to redistribute volume?`,
  options: ["Nitroglycerin ointment", "Hydralazine", "Amlodipine", "Dobutamine", "Enalapril (ACE inhibitor)"],
  why: `The emergency therapy slide lists venodilators for volume redistribution: nitroglycerin ointment, and nitroprusside in the ICU.`,
  wrong: { 1: `Hydralazine is an arterial vasodilator that lowers afterload.`, 2: `Amlodipine is listed for afterload reduction.`, 3: `Dobutamine increases contractility; monitor the ECG.`, 4: `Enalapril is listed for afterload reduction.` }, flags: "None." };
Q.h7 = { lec: CHF, stem: `A 7-year-old dog has a new arrhythmia after blunt chest trauma. Which serum marker reflects myocardial damage and can be monitored over time?`,
  options: ["Cardiac troponin I", "NT-proBNP", "Creatinine", "Potassium", "Total thyroxine (tT4)"],
  why: `The cardiac markers slide lists troponin I (and high-sensitivity troponin I) for myocardial damage, monitored over time. NT-proBNP reflects ventricular stretch instead.`,
  wrong: { 1: `NT-proBNP reflects ventricular stretch.`, 2: `Creatinine evaluates kidney target-organ damage.`, 3: `Potassium is checked for antiarrhythmic effect, not myocardial injury.`, 4: `Thyroid function is part of the systemic workup.` }, flags: "None." };
// ---------- IMAGING ----------
Q.i1 = { lec: IMG, stem: `A 3-year-old dog with fever and a productive cough has an alveolar pattern with air bronchograms confined to the ventral lung fields. Which cause best fits this distribution?`,
  options: ["Pneumonia", "Cardiogenic pulmonary edema", "Non-cardiogenic edema", "Pulmonary hemorrhage", "Atelectasis"],
  why: `In the alveolar causes table, pneumonia has a ventral distribution, while non-cardiogenic edema is caudodorsal and the other causes are variable.`,
  wrong: { 1: `Cardiogenic edema has a variable distribution.`, 2: `Non-cardiogenic edema is caudodorsal.`, 3: `Hemorrhage follows trauma or coagulopathy and is variable.`, 4: `Atelectasis has a variable distribution, not a ventral one.` }, flags: "None." };
Q.i2 = { lec: IMG, stem: `A 9-year-old dog with tracheal collapse has a chronic cough. Radiographs show bronchi that do not taper toward the periphery and have nonlinear walls. Which finding is this?`,
  options: ["Bronchiectasis", "Bronchial mineralization", "Pulmonary hyperinflation", "Lobar collapse", "Air bronchograms"],
  why: `Bronchiectasis is permanent abnormal dilation of the bronchi. Its signs are increased bronchial diameter with no tapering and a nonlinear wall, and in dogs it coincides with tracheal collapse.`,
  wrong: { 1: `Mineralization is a calcified wall or plug.`, 2: `Hyperinflation flattens the diaphragm.`, 3: `Lobar collapse is the feline asthma finding.`, 4: `Air bronchograms mark an alveolar pattern.` }, flags: "None." };
Q.i3 = { lec: IMG, stem: `A heavily sedated, obese dog with no respiratory signs has a hazy, unstructured interstitial opacity on a single lateral radiograph. Before calling this disease, what is the next step?`,
  options: ["Confirm on orthogonal views", "Treat for pneumonia", "Treat for cardiogenic pulmonary edema", "Repeat the same lateral view", "Report a miliary pattern"],
  why: `The unstructured interstitial slide warns the pattern can be falsely caused by body habitus and by atelectasis from poor ventilation, sedation, or gravity. It must be confirmed on orthogonal views.`,
  wrong: { 1: `Treatment would follow a pattern that may be artifact.`, 2: `Treating edema assumes a real pattern.`, 3: `The slide asks for orthogonal views, not the same view.`, 4: `Miliary is a structured nodular pattern.` }, flags: "None." };
// ---------- CBL ----------
Q.e1 = { lec: CBL, stem: `An 8-year-old Warmblood show jumper performs poorly. At rest the rhythm is irregular, and the ECG shows atrial fibrillation. Cardiac troponin is within normal limits. What does the troponin result indicate?`,
  options: ["No myocardial damage", "No respiratory infection", "No anemia", "No electrolyte derangement", "No structural heart disease"],
  why: `In the CBL racehorse workup, cardiac troponins within normal limits meant no evidence of myocardial damage. Each test ruled out something different.`,
  wrong: { 1: `The tracheal wash and CBC address infection.`, 2: `The CBC rules out anemia.`, 3: `The biochemistry panel rules out electrolyte derangement.`, 4: `Echocardiography rules out structural heart disease.` }, flags: "None." };
Q.e2 = { lec: CBL, stem: `An 11-year-old male neutered Ragdoll cat is presented for labored breathing. Thoracocentesis yields clear fluid, and he stabilizes. He has a systolic murmur at the sternum, and the owner cannot afford any further diagnostics. Which working diagnosis is most reasonable?`,
  options: ["Presumed HCM", "Feline asthma", "Mitral dysplasia", "Tetralogy of Fallot", "Patent ductus arteriosus"],
  why: `When the CBL owner could not afford diagnostics, the final diagnosis was presumed HCM. One in three older cats has an HCM phenotype, Ragdolls are a genetic HCM breed, and a sternal systolic murmur fits HCM.`,
  wrong: { 1: `Asthma is a bronchial disease (wheezes, bronchial pattern); the slides tie feline pleural effusion to backward heart failure.`, 2: `Mitral dysplasia is a congenital defect in young animals.`, 3: `TOF causes cyanosis in young animals.`, 4: `PDA causes a continuous left basilar murmur.` }, flags: "None." };
Q.e3 = { lec: CBL, stem: `A 14-year-old cat is in respiratory distress. A focused ultrasound exam shows B-lines and an enlarged left atrium, with no pleural fluid. Full echocardiography is not available today. What should happen next?`,
  options: ["Treat for CHF now", "Await echocardiography", "Thoracic radiographs first", "Thoracocentesis", "NT-proBNP first"],
  why: `The CBL "generalities to treat" slide for a cat in respiratory distress: B-lines, LA enlargement, or pleural or pericardial effusion means treat for CHF. The feline slide adds that if echo is not possible, treat CHF.`,
  wrong: { 1: `The slides say to treat CHF if echo is not possible.`, 2: `Radiographs are taken only if possible in an unstable cat.`, 3: `There is no pleural fluid to drain.`, 4: `An elevated NT-proBNP needs caution, and the POCUS findings already justify treatment.` }, flags: "None." };

const order = [
  "a1","k1","c1","h1","g1","i1","e1","a2","c2","k2",
  "h2","g2","a3","c3","k3","e2","h3","g3","a4","c4",
  "k4","i2","h4","a5","g4","c5","e3","k5","h5","a6",
  "g5","c6","k6","i3","h6","a7","g6","c7","k7","h7",
];
const pos = [2,0,3,1,4, 1,4,0,3,2, 3,2,4,0,1, 4,1,2,0,3, 0,3,1,4,2, 2,4,3,1,0, 1,0,4,2,3, 3,2,0,4,1];
const qs = order.map((k, i) => {
  const q = Q[k], p = pos[i];
  const idx = [1, 2, 3, 4]; idx.splice(p, 0, 0);
  const wrong = {}; idx.forEach((o, n) => { if (o) wrong[n] = q.wrong[o]; });
  return { lec: q.lec, stem: q.stem, options: idx.map((o) => q.options[o]), correct: p, why: q.why, wrong, flags: q.flags, key: k };
});
module.exports = { qs };
