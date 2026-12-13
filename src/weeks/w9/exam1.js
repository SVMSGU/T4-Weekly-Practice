// Week 9 Exam Mode: 40 questions, correct-first then placed
const { COAG, RESP, IMG, LAC, LAV, PERI, SHOCK, HTN, HW, CBL } = require("./lec");
const Q = {};
// ---------- COAGULATION ----------
Q.c1 = { lec: COAG, stem: `A 3-year-old Jack Russell Terrier ate a brodifacoum bait block 4 days ago and now has a hemothorax. Which enzyme does this rodenticide inhibit to cause the coagulopathy?`,
  options: ["Vitamin K epoxide reductase", "Factor Xa", "Prekallikrein", "von Willebrand factor release", "Platelet activation pathway"],
  why: `Anticoagulant rodenticides inhibit vitamin K epoxide reductase, decreasing hepatic stores of functional vitamin K. New coagulation factors cannot be activated and old ones cannot be recycled, so circulating factor levels fall.`,
  wrong: { 1: `Factor Xa is the target of rivaroxaban, a drug for venous thrombi.`, 2: `Prekallikrein deficiency is a rare inherited disorder in Belgians and Miniature horses.`, 3: `vWF release is what desmopressin stimulates in type 1 vWD.`, 4: `Platelet activation drives arterial thrombi and is blocked by clopidogrel and aspirin.` }, flags: "None." };
Q.c2 = { lec: COAG, stem: `A dairy calf fed moldy sweet clover hay develops large hematomas after dehorning. Moldy sweet clover blocks the same factors as warfarin. Which clotting factors are affected?`,
  options: ["II, VII, IX, X", "VIII only", "VII only", "II, VII, VIII, IX, X", "von Willebrand factor and VIII"],
  why: `Moldy sweet clover and warfarin block the vitamin K-dependent factors, II, VII, IX, and X, and the lecture treats them with vitamin K and plasma. Factor VII has the shortest half-life, but all four are depleted.`,
  wrong: { 1: `Factor VIII is the hemophilia A factor and is not vitamin K-dependent.`, 2: `VII is depleted first, but it is one of four vitamin K-dependent factors.`, 3: `This list wrongly adds factor VIII, which is not vitamin K-dependent.`, 4: `vWF deficiency is a primary hemostatic disorder, not a vitamin K problem.` }, flags: "Calf signalment is supplied; the slide lists moldy sweet clover under secondary disorders with vitamin K and plasma treatment." };
Q.c3 = { lec: COAG, stem: `A 6-year-old Beagle has finished 4 weeks of oral vitamin K1 after eating an unknown second-generation rodenticide. How does the lecture recommend confirming that treatment was long enough?`,
  options: ["PT 72 hours after the last dose", "PT on the last day of treatment", "Platelet count at 72 hours", "BMBT one week later", "Stop once all bleeding has resolved"],
  why: `Treatment length depends on the generation of rodenticide, up to 6 weeks. The lecture says to monitor PT 72 hours after the last dose of vitamin K, or treat longer.`,
  wrong: { 1: `While the dog is still on vitamin K the PT will be normal, so it cannot show whether factors stay normal without it.`, 2: `Platelets are not the target of vitamin K antagonists.`, 3: `BMBT tests primary hemostasis, not vitamin K-dependent factors.`, 4: `PT prolongs before clinical bleeding, so absence of bleeding is a poor guide.` }, flags: "None." };
Q.c4 = { lec: COAG, stem: `An 8-year-old Golden Retriever with protein-losing nephropathy (albumin 1.6 g/dL, reference 2.4-5.5 g/dL) suddenly becomes dyspneic, and pulmonary thromboembolism is suspected. Which test is the only one that can provide information about hypercoagulability?`,
  options: ["Thromboelastography", "D-dimers", "PT and aPTT", "Buccal mucosal bleeding time", "Platelet count"],
  why: `TEG is a global assessment of coagulation and, per the lecture, the only test that can provide information about hypercoagulability. PLN is one of the hypercoagulable states that invoke Virchow's triad.`,
  wrong: { 1: `D-dimers reflect fibrinolysis and are supportive, but they do not measure hypercoagulability.`, 2: `PT and aPTT detect prolonged clotting, not a tendency to clot.`, 3: `BMBT assesses primary hemostasis for bleeding disorders.`, 4: `A low count may suggest consumption, but it does not measure hypercoagulability.` }, flags: "Albumin value supplied; reference interval from the Sparkles case." };
// ---------- HERD RESPIRATORY ----------
Q.r1 = { lec: RESP, stem: `Several 6-week-old pigs in a crowded, poorly ventilated barn have sneezing, epiphora, intermittent epistaxis, and deviated snouts, and growth is poor. Which agent causes this progressive form of the disease?`,
  options: ["Toxigenic P. multocida type D", "Bordetella bronchiseptica alone", "Fusobacterium necrophorum", "Swine influenza virus", "Actinobacillus spp."],
  why: `Epistaxis and snout deviation are signs of progressive atrophic rhinitis, caused by toxigenic Pasteurella multocida type D. Pigs 3-9 weeks old are most affected, and crowding and poor ventilation are risk factors.`,
  wrong: { 1: `B. bronchiseptica alone causes the nonprogressive form.`, 2: `F. necrophorum causes calf diphtheria.`, 3: `Swine flu is listed as a cause of rhinitis in pigs, not atrophic rhinitis.`, 4: `Actinobacillus is listed for rhinitis and sinusitis in cattle.` }, flags: "None." };
Q.r2 = { lec: RESP, stem: `A swine producer has recurring atrophic rhinitis in each batch of piglets and cannot depopulate. Which measure prevents disease in the piglets?`,
  options: ["Vaccinate sows and gilts", "Treat every pig with tylosin to cure", "Mix litters early to build immunity", "Raise stocking density in winter", "Parenteral avermectin for sows"],
  why: `Transmission is direct, often sow to litter, and sows and boars are often carriers. The lecture's prevention list includes vaccinating sows and gilts to prevent disease in piglets, plus better housing and judicious antimicrobials in at-risk litters.`,
  wrong: { 1: `Antimicrobials such as tylosin reduce severity but are not a cure.`, 2: `Mixing pigs is listed as a risk factor.`, 3: `Crowding is a risk factor.`, 4: `Avermectins treat nasal bots in small ruminants.` }, flags: "None." };
Q.r3 = { lec: RESP, stem: `A 10-month-old feedlot heifer with known necrotic laryngitis is now honking with severe inspiratory dyspnea and is starting to look cyanotic. What should be done first?`,
  options: ["Tracheostomy", "Single dose of corticosteroids", "Oxytetracycline alone", "Laser debridement now", "Rumen fistula for feeding"],
  why: `The lecture stresses establishing an airway in an emergency, and tracheostomy is listed for severe calf diphtheria. Antibiotics, one steroid dose, and later surgery follow once she can breathe.`,
  wrong: { 1: `One steroid dose is for severe cases but will not open the airway fast enough.`, 2: `Antibiotics treat the infection but not the obstruction.`, 3: `Laser debridement needs general anesthesia because of aspiration risk; it is not the emergency step.`, 4: `A rumen fistula supports feeding, not breathing.` }, flags: "None." };
Q.r4 = { lec: RESP, stem: `A 2-year-old Angus bull was dosed with a balling gun a week ago. He now drools, has a firm swelling behind the jaw, halitosis, and a fever, and ultrasound shows a fluid-filled pharyngeal abscess. Which treatment is most appropriate?`,
  options: ["Drain the abscess", "Sodium iodide IV", "Laser debridement of the larynx", "Antihistamines", "Parenteral avermectin"],
  why: `Iatrogenic injury from balling guns causes pharyngeal trauma and abscesses. The lecture's treatment is to establish an airway if needed, drain the abscess (in or out), lavage, and give systemic antibiotics.`,
  wrong: { 1: `Sodium iodide treats mycotic nasal granulomas.`, 2: `Laser debridement is for calf diphtheria granulation tissue.`, 3: `Antihistamines treat allergic rhinitis.`, 4: `Avermectins treat nasal bots.` }, flags: "None." };
// ---------- IMAGING ----------
Q.i1 = { lec: IMG, stem: `A 7-year-old Great Dane has ascites and labored breathing. Which radiographic finding points specifically to right-sided congestive heart failure?`,
  options: ["Widened caudal vena cava", "Distended pulmonary veins", "Perihilar interstitial pattern", "Ductus bump", "Enlarged aortic arch"],
  why: `The lecture lists pleural effusion, a widened caudal vena cava, hepatomegaly, ascites, and pericardial effusion as radiographic signs of right-sided CHF.`,
  wrong: { 1: `Venous distension reflects pulmonary venous hypertension on the left side.`, 2: `Perihilar edema is a sign of left-sided CHF in dogs.`, 3: `The ductus bump is part of the PDA triad.`, 4: `An enlarged aortic arch suggests aortic stenosis.` }, flags: "None." };
Q.i2 = { lec: IMG, stem: `A 12-year-old Shih Tzu with mitral valve disease has radiographs showing pulmonary veins larger than the corresponding lobar arteries, with clear lung fields and no pleural effusion. What does this finding indicate?`,
  options: ["Pulmonary venous hypertension", "Left-sided congestive heart failure", "Right-sided congestive heart failure", "Pulmonary thromboembolism", "Pericardial effusion"],
  why: `The lecture states that veins larger than their lobar arteries mean pulmonary venous hypertension, but not heart failure. Failure appears when fluid moves into the interstitium as cardiogenic edema.`,
  wrong: { 1: `Left CHF needs pulmonary edema; the lungs are clear.`, 2: `Right CHF shows a wide CdVC, hepatomegaly, or ascites.`, 3: `PTE causes focal alveolar patterns, as in heartworm disease.`, 4: `Effusion gives a large globoid silhouette, not venous distension.` }, flags: "None." };
Q.i3 = { lec: IMG, stem: `A 1-year-old Boxer with a murmur has thoracic radiographs showing an enlarged aortic arch and an elongated left ventricle, with a normal left atrium and normal pulmonary vessels. Which diagnosis fits best?`,
  options: ["Aortic stenosis", "Patent ductus arteriosus", "Pulmonic stenosis", "Ventricular septal defect", "Hypertrophic cardiomyopathy"],
  why: `The lecture's aortic stenosis signs are an enlarged aortic arch and an elongated left ventricle from hypertrophy, with left atrial dilation only if mitral dysfunction develops. Radiographs may be normal in mild disease.`,
  wrong: { 1: `PDA enlarges the main PA and left atrium and adds a ductus bump.`, 2: `PS dilates the main pulmonary artery and enlarges the right ventricle.`, 3: `VSD causes mild right-sided enlargement.`, 4: `The lecture describes HCM in cats, with a valentine-shaped heart.` }, flags: "None." };
Q.i4 = { lec: IMG, stem: `On a normal right parasternal long-axis four-chamber view in a dog, how thick should the right ventricular wall be compared with the left ventricular wall?`,
  options: ["One half", "One third", "Equal", "Twice as thick", "One quarter"],
  why: `In a normal RPLA four-chamber view, the RV wall is half the LV wall, and the RV chamber diameter is one third of the LV chamber. The RV is crescent-shaped and the LV bullet-shaped.`,
  wrong: { 1: `One third is the normal RV to LV chamber diameter, not wall thickness.`, 2: `Equal walls would suggest right ventricular hypertrophy.`, 3: `A thicker RV wall is abnormal hypertrophy.`, 4: `The slide's normal value is one half.` }, flags: "None." };
// ---------- LA CARDIAC ----------
Q.l1 = { lec: LAC, stem: `A 4-year-old Holstein cow with a left displaced abomasum has an irregularly irregular heart rhythm, and the ECG shows no P waves and baseline flutter. Which tests address the likely trigger?`,
  options: ["Electrolytes and ketones", "Blood culture", "Pulmonary arterial pressure", "Selenium level", "Cardiac troponin"],
  why: `This is atrial fibrillation, the most common primary pathologic arrhythmia in livestock. The lecture links it to vagal issues from forestomach disease and says to look at electrolytes and ketones.`,
  wrong: { 1: `Blood culture is for suspected endocarditis.`, 2: `PAP is used for high mountain disease.`, 3: `Selenium deficiency causes cardiomyopathy.`, 4: `Troponin rises with myocardial damage such as myocarditis.` }, flags: "None." };
Q.l2 = { lec: LAC, stem: `A 12-year-old Thoroughbred has a heart rate of 140 bpm with runs of uniform ventricular premature complexes on ECG. Which drug does the lecture list for ventricular tachycardia in the field before referral?`,
  options: ["Lidocaine", "Quinidine", "Digoxin", "Hydralazine", "Enalapril"],
  why: `VT is more than 4 VPCs in a row, with a high heart rate; the table says to treat if HR exceeds 120 and refer. Lidocaine, a class Ib antiarrhythmic, is listed for VT in the field before referral.`,
  wrong: { 1: `Quinidine converts AF or VT, but it is not the field drug and is never used with CHF.`, 2: `Digoxin slows conduction for CHF and rate control.`, 3: `Hydralazine is an arterial vasodilator for left-sided CHF.`, 4: `Enalapril is an ACE inhibitor for CHF.` }, flags: "None." };
Q.l3 = { lec: LAC, stem: `Several 2-month-old beef calves on a farm with known mineral deficiencies die suddenly, and necropsy shows pale streaks in the heart and skeletal muscle. Which deficiency is the most common nutritional cause of cardiomyopathy in livestock?`,
  options: ["Selenium", "Copper", "Calcium", "Magnesium", "Vitamin K"],
  why: `The lecture ranks deficiencies causing cardiomyopathy as Se > Cu >> other minerals. Selenium deficiency is white muscle disease.`,
  wrong: { 1: `Copper is second to selenium.`, 2: `Calcium is grouped with other minerals well behind Se and Cu.`, 3: `Magnesium is also in the minor group.`, 4: `Vitamin K deficiency causes bleeding, not cardiomyopathy.` }, flags: "Necropsy description supplied." };
Q.l4 = { lec: LAC, stem: `A 10-day-old Arabian foal is weak, cyanotic, and not growing. There is a pansystolic grade V/VI murmur with a palpable thrill. Which defect is most likely?`,
  options: ["Tetralogy of Fallot", "Patent ductus arteriosus", "Ventricular septal defect", "Physiologic flow murmur", "Bacterial endocarditis"],
  why: `The lecture's foal murmur list describes tetralogy of Fallot as a pansystolic murmur of grade IV or higher with a thrill in a cyanotic, weak, poorly growing foal, with euthanasia raised.`,
  wrong: { 1: `PDA causes a continuous left-sided murmur.`, 2: `A VSD causes a systolic right-sided murmur.`, 3: `Physiologic murmurs are systolic, left-sided, in healthy foals.`, 4: `Endocarditis presents with fever and a new murmur.` }, flags: "None." };
Q.l5 = { lec: LAC, stem: `A 14-year-old Warmblood mare that had a hoof abscess last month now has a fever and a new murmur. Bloodwork shows evidence of chronic inflammation. If valvular disease is present, which valves are most commonly affected in horses?`,
  options: ["Mitral and aortic", "Tricuspid and pulmonic", "Tricuspid only", "Pulmonic only", "Pulmonic and aortic"],
  why: `The lecture says any horse with a fever and a new murmur should have its valves checked. Equine valvular disease is age-related degeneration or bacterial endocarditis after a transient bacteremia, and the mitral and aortic valves are most commonly affected. Treatment is based on blood culture with long-term antibiotics.`,
  wrong: { 1: `The lecture names mitral and aortic, not the right-sided valves, as most common in horses.`, 2: `Tricuspid endocarditis is the common pattern in cattle, not horses.`, 3: `The pulmonic valve is not one the lecture names as commonly affected.`, 4: `Aortic is one of the two, but its partner is the mitral valve.` }, flags: "Hoof abscess as the bacteremic source is supplied." };
// ---------- LA VASCULAR ----------
Q.v1 = { lec: LAV, stem: `A valuable Angus bull with brisket disease is started on sildenafil to reduce pulmonary arterial pressure. How does sildenafil cause pulmonary vasodilation?`,
  options: ["PDE5 inhibition raising cGMP", "Angiotensin-converting enzyme inhibition", "Calcium channel blockade", "Loop diuresis", "Positive inotropy"],
  why: `Sildenafil inhibits phosphodiesterase-5, which increases cGMP. cGMP relaxes the smooth muscle of the lung's arteries, causing vasodilation and lowering pulmonary pressure.`,
  wrong: { 1: `ACE inhibition is how enalapril works.`, 2: `Calcium channel blockade is amlodipine.`, 3: `Loop diuresis is furosemide.`, 4: `Positive inotropy is digoxin.` }, flags: "None." };
Q.v2 = { lec: LAV, stem: `A ranch at 6,500 ft loses several calves to brisket disease every year. Which long-term measure targets the heritable risk?`,
  options: ["PAP testing of breeding stock", "Prophylactic furosemide", "Herd-wide low-dose heparin", "Sires for fast growth and heavy muscle", "Digoxin for all calves"],
  why: `High mountain disease is heritable. The lecture recommends genetic selection using the PAP test, breeding for altitude, moving susceptible cattle lower, preventing locoweed ingestion, and reducing pneumonia.`,
  wrong: { 1: `Furosemide is a treatment, not prevention.`, 2: `Heparin is for animals in CHF.`, 3: `Fast-growing, heavily muscled cattle are predisposed.`, 4: `Digoxin is a CHF treatment.` }, flags: "None." };
Q.v3 = { lec: LAV, stem: `A gelding with suspected purpura hemorrhagica after strangles is scheduled for a skin biopsy. When should the biopsy be taken?`,
  options: ["Early lesions, before steroids", "After a week of steroids", "Healed lesions only", "Only if SeM antibody is negative", "Any lesion, at any time"],
  why: `The lecture says to biopsy early lesions, before steroid treatment, and to interpret results with other findings such as SeM antibody. The hallmark is leukocytoclastic vasculitis.`,
  wrong: { 1: `Steroids are the treatment and should follow the biopsy.`, 2: `The slide specifies early lesions.`, 3: `SeM antibody is interpreted alongside the biopsy.`, 4: `Timing matters: early and before steroids.` }, flags: "None." };
Q.v4 = { lec: LAV, stem: `A 9-year-old Friesian gelding has recurrent colic, exercise intolerance, and a persistent tachycardia. Which test can diagnose the suspected aortic aneurysm before death?`,
  options: ["Echocardiography", "Fecal egg count", "Cardiac troponin I", "Blood culture", "Skin biopsy"],
  why: `Friesians are predisposed to aortic aneurysm, which presents with colic, exercise intolerance, and persistent tachycardia. It is diagnosed premortem with echo, and there is no treatment.`,
  wrong: { 1: `S. vulgaris migration can cause aneurysms, but a FEC cannot show one.`, 2: `Troponin indicates myocardial damage.`, 3: `Blood culture is for endocarditis.`, 4: `Skin biopsy is for purpura hemorrhagica.` }, flags: "None." };
// ---------- PERICARDIAL ----------
Q.p1 = { lec: PERI, stem: `A 9-year-old Golden Retriever with cardiac tamponade needs pericardiocentesis, and the clinician wants the approach the lecture describes as having less chance of hitting a coronary artery. Which site should be used?`,
  options: ["Right 4th or 5th space", "Left 6th intercostal space", "Right 6th intercostal space", "Left 4th or 5th intercostal space", "Left 8th intercostal space"],
  why: `The lecture gives two sites: the right 4th or 5th intercostal space, with less chance of hitting a coronary artery, and the left 6th intercostal space, where the needle is less likely to pierce or lacerate the myocardium. A local block is placed just above the costochondral junction, and continuous ECG monitoring is used.`,
  wrong: { 1: `The left 6th space is the other listed site, chosen to avoid lacerating the myocardium, not the coronary arteries.`, 2: `The slide pairs the 6th space with the left side, not the right.`, 3: `The slide pairs the 4th and 5th spaces with the right side, not the left.`, 4: `The 8th space is not a pericardiocentesis site on the slides.` }, flags: "None." };
Q.p2 = { lec: PERI, stem: `A dog has a pericardial effusion confirmed on ultrasound. Which type of effusion is most common in dogs?`,
  options: ["Hemorrhagic", "Transudate", "Septic exudate", "Sterile exudate", "Fungal exudate"],
  why: `The lecture states hemorrhagic effusion is most common in dogs. Causes include idiopathic effusion, HSA, chemodectoma, and other heart base tumors, coagulopathy, trauma, and atrial tears.`,
  wrong: { 1: `Transudates come from hernias, cysts, CHF, or hypoproteinemia.`, 2: `Septic exudates follow perforation or infection.`, 3: `Sterile exudates are less common than hemorrhagic.`, 4: `Fungal causes are listed for dogs but are uncommon.` }, flags: "None." };
Q.p3 = { lec: PERI, stem: `Cattle imported to a Caribbean island develop high fever, respiratory distress, and circling, and necropsy of one shows hydropericardium. Amblyomma ticks are common. Which measure prevents this disease?`,
  options: ["Tick control with acaricides", "Magnets in each cow", "Fly control", "Monthly macrocyclic lactone preventive", "All-in, all-out housing"],
  why: `This is heartwater, caused by Ehrlichia ruminantium and transmitted by Amblyomma ticks in sub-Saharan Africa and the Caribbean. It targets endothelium, causing hydropericardium, and prevention is tick control with acaricides.`,
  wrong: { 1: `Magnets prevent hardware disease.`, 2: `Fly control prevents nasal bots.`, 3: `Macrocyclic lactones prevent heartworm.`, 4: `All-in, all-out helps control Glasser's disease.` }, flags: "None." };
Q.p4 = { lec: PERI, stem: `You remove a wire from a cow with traumatic pericarditis. What do you recommend for the rest of the herd?`,
  options: ["Magnets and clean-up", "Pericardectomy for any cow off feed", "Herd-wide NSAIDs", "Tick control", "Routine pericardiocentesis"],
  why: `Prevention is better than cure: keep hardware out of the cattle by cleaning up, knowing the risk factors, and giving magnets.`,
  wrong: { 1: `Pericardectomy is for valuable animals and has a grave prognosis if not acute.`, 2: `NSAIDs treat affected cows, not prevent wires.`, 3: `Tick control prevents heartwater.`, 4: `Pericardiocentesis relieves tamponade in an affected cow.` }, flags: "None." };
// ---------- SHOCK ----------
Q.s1 = { lec: SHOCK, stem: `A 30-kg dog has vomited for 3 days. It has dry mucous membranes, weak pulses, and a systolic pressure of 80 mmHg. A colleague suggests hypertonic saline. Which fluid should be given instead?`,
  options: ["Isotonic crystalloid boluses", "Hypertonic saline 7.5%", "Synthetic colloid", "Packed red blood cells", "Vasopressor infusion before any fluids"],
  why: `The lecture says not to use hypertonic saline in dehydrated patients. Isotonic crystalloids (LRS, Normosol-R, Plasmalyte-148) are the replacement fluid, given in 15-20 mL/kg aliquots.`,
  wrong: { 1: `HTS is contraindicated in dehydration.`, 2: `Colloids are for hypoproteinemia (TP below 3.5 g/dL).`, 3: `Blood products are for anemia, hemorrhage, or coagulopathy.`, 4: `Fluids are the cornerstone; pressors come later.` }, flags: "None." };
Q.s2 = { lec: SHOCK, stem: `A dog hit by a car is in shock with fractured ribs and is restless and painful. Which analgesic class fits the lecture's guidance?`,
  options: ["Opioid", "NSAID", "Alpha-2 agonist", "Acepromazine", "Aspirin"],
  why: `Pain mimics shock and can prevent response to fluids. Multimodal analgesia uses opioids, lidocaine, and ketamine, and alpha-2 agonists and NSAIDs should not be used.`,
  wrong: { 1: `NSAIDs are on the do not use list.`, 2: `Alpha-2 agonists are on the do not use list.`, 3: `Acepromazine is an alpha-1 blocker that lowers blood pressure.`, 4: `Aspirin causes a thrombopathy.` }, flags: "None." };
Q.s3 = { lec: SHOCK, stem: `A dog with septic peritonitis remains hypotensive after adequate fluid resuscitation, needs norepinephrine to keep MAP at 65 mmHg, and has a lactate of 4.0 mmol/L. Which term fits?`,
  options: ["Septic shock", "Sepsis without shock", "Bacteremia", "Endotoxemia", "Compensated shock"],
  why: `Septic shock is identified by persistent hypotension that needs vasopressors to keep MAP at or above 65 mmHg and lactate above 2.5 mmol/L despite adequate volume resuscitation.`,
  wrong: { 1: `Sepsis is organ dysfunction from infection; here hypotension persists.`, 2: `Bacteremia is viable bacteria in blood, often without signs.`, 3: `Endotoxemia is LPS in blood, which can lead to shock.`, 4: `Compensated shock is normotensive.` }, flags: "None." };
Q.s4 = { lec: SHOCK, stem: `A 20-kg dog with protein-losing enteropathy is in hypovolemic shock, and total protein is 3.0 g/dL. Which fluid addition does the lecture suggest?`,
  options: ["Synthetic colloid", "Hypertonic saline", "Dobutamine", "Norepinephrine", "Packed red blood cells"],
  why: `Synthetic colloids raise oncotic pressure and expand the vascular space by about twice the volume infused, for 4-6 hours. They are indicated with hypoproteinemia (TP below 3.5 g/dL); the dog dose is 5-10 mL/kg.`,
  wrong: { 1: `HTS is for very large animals and brain injury.`, 2: `Dobutamine treats poor contractility.`, 3: `Vasopressors treat vasodilation.`, 4: `pRBCs treat severe anemia.` }, flags: "None." };
// ---------- HYPERTENSION ----------
Q.h1 = { lec: HTN, stem: `A 10-year-old dog with chronic kidney disease has persistent systemic hypertension. Amlodipine is planned. According to the lecture, which drug class should it be combined with in dogs?`,
  options: ["ACE inhibitor", "PDE5 inhibitor", "Loop diuretic", "Beta-blocker", "Alpha-1 blocker"],
  why: `Amlodipine is first choice in cats but is not used alone in dogs; it is added to another RAAS inhibitor, such as an ACE inhibitor (enalapril, benazepril) or an ARB (telmisartan).`,
  wrong: { 1: `PDE5 inhibitors treat precapillary PH.`, 2: `Diuretics are on the list but are not a RAAS inhibitor.`, 3: `Beta-blockers are listed but are not the named partner.`, 4: `Alpha-1 blockers are listed but are not RAAS inhibitors.` }, flags: "None." };
Q.h2 = { lec: HTN, stem: `A 9-year-old Poodle with confirmed hyperadrenocorticism has a calm, repeated systolic pressure of 190 mmHg. How is this hypertension classified?`,
  options: ["Secondary hypertension", "White coat effect", "Idiopathic hypertension", "Pulmonary hypertension", "Target organ damage"],
  why: `Hypertension concurrent with clinical disease or drug administration is secondary hypertension, the most common form. HAC is on the lecture's list of causes.`,
  wrong: { 1: `White coat effect is sympathetic activation during measurement.`, 2: `Idiopathic hypertension has no concurrent disease.`, 3: `PH is pressure in the pulmonary circulation.`, 4: `TOD is a consequence of hypertension, not a type.` }, flags: "BP value supplied." };
Q.h3 = { lec: HTN, stem: `A 7-year-old intact female Border Collie has pulmonary hypertension from chronic airway disease. Which recommendation fits the lecture?`,
  options: ["Postpone elective dental work", "Breed her before signs progress", "Relax her vaccine schedule", "Pause her parasite preventive", "Daily vigorous exercise"],
  why: `The lecture's additional considerations for PH are exercise restriction, strict vaccination, preventives, avoiding pregnancy, avoiding altitude and air travel, and avoiding non-essential procedures such as dentals.`,
  wrong: { 1: `Pregnancy worsens PH.`, 2: `Strict vaccination avoids respiratory disease.`, 3: `Preventives avoid parasitic PH.`, 4: `Exercise should be restricted.` }, flags: "None." };
Q.h4 = { lec: HTN, stem: `A 12-year-old terrier with chronic respiratory disease has precapillary pulmonary hypertension and no left heart disease. Which drug targets the pulmonary hypertension?`,
  options: ["Tadalafil", "Amlodipine", "Enalapril", "Hydrochlorothiazide", "Atenolol"],
  why: `PDE5 inhibitors such as tadalafil and sildenafil are used for precapillary PH, alongside treatment of the primary disease. They are not first line for left heart disease.`,
  wrong: { 1: `Amlodipine treats systemic hypertension.`, 2: `Enalapril is an ACE inhibitor for systemic hypertension.`, 3: `Hydrochlorothiazide is a diuretic for systemic hypertension.`, 4: `Atenolol is a beta-blocker for systemic hypertension.` }, flags: "None." };
// ---------- HEARTWORM ----------
Q.w1 = { lec: HW, stem: `A heartworm-positive dog starts doxycycline 10 mg/kg BID for 28 days before melarsomine. Why is doxycycline given?`,
  options: ["Targets Wolbachia", "Kills adult worms", "Kills L3 and L4 larvae", "Steroid-like anti-inflammatory", "Treats secondary pneumonia"],
  why: `Doxycycline targets Wolbachia, the endosymbiotic bacteria in heartworms. This reduces microfilarial viability and transmission and limits pulmonary inflammation when adults die.`,
  wrong: { 1: `Melarsomine kills adults.`, 2: `Macrocyclic lactones kill L3 and L4.`, 3: `Prednisone reduces inflammation from dying worms.`, 4: `The slides give doxycycline for Wolbachia, not pneumonia.` }, flags: "None." };
Q.w2 = { lec: HW, stem: `A 5-year-old dog in Louisiana has a cough, and echocardiography shows parallel-line worm echoes in the pulmonary artery. The antigen test and modified Knott's test are both negative. What best explains the antigen result?`,
  options: ["All-male infection", "Acanthocheilonema infection", "Microfilariae from the dam", "Feline-type HARD", "Antigen test is insensitive in dogs"],
  why: `The antigen test detects uterine antigen from adult female worms. False negatives occur with male-only infections or low worm burden, which also explains the absent microfilariae.`,
  wrong: { 1: `Acanthocheilonema produces microfilariae, and the Knott's is negative.`, 2: `Dam-derived microfilariae would make the Knott's positive.`, 3: `HARD is a cat syndrome caused by immature worms.`, 4: `In dogs the antigen test is highly sensitive.` }, flags: "None." };
Q.w3 = { lec: HW, stem: `A modified Knott's test in an antigen-negative dog shows small, curved microfilariae with a blunt head and hooked tail and progressive motility. Which organism is this?`,
  options: ["Acanthocheilonema reconditum", "Dirofilaria immitis", "Strongylus vulgaris larvae", "Oestrus ovis larvae", "Immature Dirofilaria immitis larvae"],
  why: `Acanthocheilonema reconditum is a non-pathogenic filaria that resembles heartworm microfilariae. It is smaller and curved, with progressive motility, a blunt head, and a hooked tail.`,
  wrong: { 1: `D. immitis microfilariae must be differentiated from these.`, 2: `S. vulgaris is an equine strongyle found in feces.`, 3: `Oestrus ovis larvae live in the nasal passages of sheep.`, 4: `Immature worms do not circulate as microfilariae.` }, flags: "D. immitis microfilarial morphology is not described on the slides." };
Q.w4 = { lec: HW, stem: `A 4-year-old heartworm-positive dog collapses with pale mucous membranes and red-brown urine, and echo shows worms in the right heart and vena cava. What is required?`,
  options: ["Surgical worm extraction", "Melarsomine injection today", "Doxycycline, then wait", "Prednisone alone", "Non-arsenical slow kill"],
  why: `Caval syndrome is a large worm burden in the right heart and vena cava, obstructing the tricuspid valve and causing hemoglobinemia, hemoglobinuria, and collapse. It is an emergency requiring surgical extraction.`,
  wrong: { 1: `Melarsomine would kill worms in place and is given on a set schedule.`, 2: `Doxycycline is a pre-adulticide step.`, 3: `Prednisone reduces inflammation but leaves the obstruction.`, 4: `Slow kill leaves adults for months to years.` }, flags: "None." };
// ---------- CBL ----------
Q.b1 = { lec: CBL, stem: `A show horse had atrial fibrillation converted successfully and is now in sinus rhythm. When can it return to full work?`,
  options: ["About 6 weeks", "The next day", "About 2 weeks", "About 6 months", "Never, retire the horse"],
  why: `The follow-up plan is a slow reintroduction to work, back to full work around 6 weeks, and no riding if there are any worries or wobbles.`,
  wrong: { 1: `The CBL plans a gradual return, not immediate riding.`, 2: `Two weeks is too short for the 6-week plan.`, 3: `Six months is longer than the CBL plan.`, 4: `Successful conversion permits a gradual return.` }, flags: "None." };
Q.b2 = { lec: CBL, stem: `Two months after AF conversion, a horse is back in work but still underperforming. Which test should be done first?`,
  options: ["ECG", "Repeat cardioversion", "Blood culture", "Pulmonary arterial pressure", "Fecal egg count"],
  why: `If the horse is still not performing well, the CBL plan starts with an ECG, since AF may recur even after successful treatment. Other tests are repeated if there is evidence of heart damage.`,
  wrong: { 1: `Cardioversion is needed only if AF has returned.`, 2: `Blood culture is for endocarditis.`, 3: `PAP is used for brisket disease.`, 4: `FEC screens for parasites.` }, flags: "None." };
Q.b3 = { lec: CBL, stem: `A dog with heart disease is being discharged on a cardiology plan. What does the CBL teach the client to do daily at home?`,
  options: ["Palpate pulses and count heart rate", "Measure blood pressure at home each morning", "Record a daily ECG", "Adjust drug doses as needed", "Weigh the dog hourly"],
  why: `The CBL plan teaches the client to palpate pulses and calculate a heart rate, monitor daily, and call with concerns. The safety net is to return for any change.`,
  wrong: { 1: `Blood pressure is rechecked at the clinic.`, 2: `ECGs are clinic tests.`, 3: `Dose changes are made by the clinician.`, 4: `Hourly weights are not part of the plan.` }, flags: "None." };

const order = [
  "c1","r1","i1","l1","v1","p1","s1","h1","w1","b1",
  "l2","c2","r2","i2","v2","s2","p2","w2","h2","l3",
  "i3","c3","b2","r3","l4","v3","s3","h3","p3","w3",
  "c4","l5","r4","i4","v4","p4","s4","h4","w4","b3",
];
const pos = [2,0,3,1,4, 1,4,0,3,2, 3,2,4,0,1, 4,1,2,0,3, 0,3,1,4,2, 2,4,3,1,0, 1,0,4,2,3, 3,2,0,4,1];
const qs = order.map((k, i) => {
  const q = Q[k], p = pos[i];
  const idx = [1, 2, 3, 4]; idx.splice(p, 0, 0);
  const wrong = {}; idx.forEach((o, n) => { if (o) wrong[n] = q.wrong[o]; });
  return { lec: q.lec, stem: q.stem, options: idx.map((o) => q.options[o]), correct: p, why: q.why, wrong, flags: q.flags, key: k };
});
module.exports = { qs };
