// Week 10 Exam Mode: 40 questions, correct-first then placed
const { EFF, REM, NAS, EQ, SAT, TT, VAD, BOAS, F411 } = require("./lec");
const Q = {};
// ---------- EFFUSIONS ----------
Q.f1 = { lec: EFF, stem: `A 7-year-old Warmblood mare has had colic for 6 hours. Abdominocentesis yields 40 mL of serosanguinous, sticky fluid with a TNCC of 14,000/µL, total protein of 4.8 g/dL, and over 90% neutrophils with some bands. Which lesion best fits this fluid?`,
  options: ["Strangulation", "Simple obstruction", "Septic peritonitis", "Colitis or enteritis", "Normal peritoneal fluid"],
  why: `The equine colic table lists strangulation as serosanguinous, sticky fluid with a TNCC above 10,000/µL, protein above 4 g/dL, and over 90% neutrophils with some degenerate cells and bands. Normal volume is under 5 mL (10 mL maximum), and a shift toward red reflects rising RBCs, common with strangulating lesions.`,
  wrong: { 1: `Obstruction gives yellow fluid, TNCC 3,000-8,000/µL, and protein under 4 g/dL.`, 2: `Peritonitis fluid is cloudy and may smell, with TNCC over 100,000/µL and bacteria.`, 3: `Colitis or enteritis gives high protein with only a moderate count of non-degenerate neutrophils.`, 4: `Normal fluid is clear and straw-colored, under 5 mL, with TNCC under 5,000/µL and zero RBCs.` },
  flags: "Fluid values supplied. The lactate row of the colic table is cut off on the slide and was not tested." };
Q.f2 = { lec: EFF, stem: `A 12-year-old cat is presented for labored, rapid, and shallow breathing. There is no cough. Heart and lung sounds are muffled ventrally, and thoracic percussion is dull ventrally. Which problem best fits these findings?`,
  options: ["Pleural effusion", "Cardiogenic pulmonary edema", "Pulmonary contusions", "Upper airway obstruction", "Bronchial disease"],
  why: `Effusions cause labored, rapid, and shallow breathing with minimal to no cough, muffled lung and heart sounds, and dull percussion; 70-90% are bilateral. The lecture's comparison table pairs pulmonary edema with cough, frothy sputum, and crackles instead.`,
  wrong: { 1: `Pulmonary edema brings cough with frothy sputum and crackles.`, 2: `Contusions follow trauma and cause increased, uneven lung sounds.`, 3: `Upper airway disease gives referred upper airway noise, not dull percussion.`, 4: `Abnormal bronchial noises are wheezes, which are not described.` },
  flags: "None." };
Q.f3 = { lec: EFF, stem: `A 6-year-old Jersey cow has a distended abdomen, and you plan abdominocentesis at the lecture's primary (cranial abdominal) site. Where do you insert the needle?`,
  options: ["8-10 cm caudal to xiphoid, right", "8-10 cm caudal to xiphoid, left", "Right flank, cranial to udder", "Near the left mammary vein foramen", "Ventral 7th-9th intercostal space"],
  why: `The primary site in cattle is 8-10 cm caudal to the xiphoid and 4-10 cm to the right of midline. The lower flank site is on the right just cranial to the udder attachment, and the left cranioventral site is 3-4 cm medial and 5-7 cm cranial to the foramen where the left mammary vein enters the body wall.`,
  wrong: { 1: `The primary site is to the right of midline, not the left.`, 2: `This is the caudal (lower flank) site, not the primary cranial site.`, 3: `This is the left cranioventral site.`, 4: `The 7th-9th intercostal spaces are thoracocentesis sites.` },
  flags: "None." };
Q.f4 = { lec: EFF, stem: `A 6-year-old Afghan Hound has idiopathic chylothorax that has not responded to repeated thoracocentesis, a low-fat diet, and rutin. Which surgical management does the lecture list?`,
  options: ["Duct ligation with pericardectomy", "Duct ligation via median sternotomy", "Bilateral chest tubes and lavage", "Pericardiocentesis alone", "Lung lobectomy"],
  why: `Chylothorax management starts with treating the primary disease if possible, thoracocentesis, supportive care, a low-fat diet, and rutin or octreotide. The surgical option is thoracic duct ligation with pericardectomy, and lymphangiography assesses the duct before and after surgery.`,
  wrong: { 1: `The thoracic approaches lecture says median sternotomy is not ideal for the thoracic duct.`, 2: `Bilateral chest tubes with lavage are pyothorax drainage.`, 3: `Pericardiocentesis treats pericardial effusion, not chyle.`, 4: `Lung lobectomy is not on the chylothorax treatment list.` },
  flags: "Signalment supplied." };
Q.f5 = { lec: EFF, stem: `A 10-year-old dog with early congestive heart failure has a pleural effusion. Fluid analysis shows total protein of 1.0 g/dL and 600 nucleated cells/µL. Using the lecture's fluid analysis table, how is this fluid classified?`,
  options: ["Pure transudate", "Modified transudate", "Nonseptic exudate", "Septic exudate", "Chylous effusion"],
  why: `The fluid analysis table classifies a transudate by total protein under 1.5 g/dL and fewer than 1,000 cells/µL, and lists early CHF and hypoproteinemia as its associations. Initial fluid analysis is TNCC, TP, and cytology.`,
  wrong: { 1: `Modified transudates have TP 2.5-5 g/dL and 1,000-7,000 cells/µL.`, 2: `Nonseptic exudates have TP 3-6 g/dL and 5,000-20,000 cells/µL.`, 3: `Septic exudates have TP 3-7 g/dL and up to 300,000 cells/µL.`, 4: `Chylous effusions have TP 2.5-6 g/dL and 1,000-20,000 cells/µL.` },
  flags: "Fluid values supplied. Table values read from the image-only 'Fluid Analysis Example' slide; the Violet cytology slide gives different cutoffs (TP <2.5, TNCC <5) without units." };
// ---------- RESPIRATORY EMERGENCY ----------
Q.r1 = { lec: REM, stem: `A 10-year-old cat with a large pleural effusion has an arterial blood gas before thoracocentesis: pH 7.26, PaO2 62 mmHg, PaCO2 56 mmHg, HCO3 23 mmol/L. Using the lecture's reference values, how should you interpret this result?`,
  options: ["Hypoxemia, respiratory acidosis", "Hypoxemia, metabolic acidosis", "Normoxemia, respiratory acidosis", "Hypoxemia, respiratory alkalosis", "Normal arterial blood gas"],
  why: `The lecture's arterial values are PaO2 85-100 mmHg, PaCO2 35-45 mmHg, HCO3 21-27 mmol/L, and pH 7.35-7.45. A low PaO2, a low pH, and a high PaCO2 with normal bicarbonate match the hypoxemia and respiratory acidosis listed under blood gases.`,
  wrong: { 1: `HCO3 is normal at 23 mmol/L, so the acidosis is not metabolic.`, 2: `A PaO2 of 62 mmHg is below 85-100 mmHg.`, 3: `A pH below 7.35 is acidosis, not alkalosis.`, 4: `pH, PaO2, and PaCO2 are all outside the reference ranges.` },
  flags: "Blood gas values supplied; interpretation uses the slide's arterial reference ranges." };
Q.r2 = { lec: REM, stem: `A 4-year-old Jack Russell Terrier was hit by a car 8 months ago and recovered. He now has exercise intolerance. Lung sounds are decreased ventrally, borborygmi are heard on thoracic auscultation, and the abdomen feels like it has "not enough stuff." Which diagnosis is most likely?`,
  options: ["Diaphragmatic hernia", "Pulmonary contusions", "Spontaneous pneumothorax", "Pyothorax", "Pericardial effusion"],
  why: `Diaphragmatic hernia follows blunt or penetrating trauma, with rapid compression of the abdomen and force directed cranially, and can present months to years later. Findings include decreased ventral or diffuse lung sounds, borborygmi on thoracic auscultation, "not enough stuff" in the abdomen, and +/- pleural effusion.`,
  wrong: { 1: `Contusions follow trauma closely and cause increased, uneven lung sounds.`, 2: `Spontaneous pneumothorax occurs without trauma and does not explain gut sounds in the chest.`, 3: `Pyothorax is a septic exudate and does not explain gut sounds in the chest.`, 4: `Pericardial effusion causes muffled heart sounds and pulsus paradoxus.` },
  flags: "None." };
Q.r3 = { lec: REM, stem: `A 5-year-old male Siberian Husky has sudden dyspnea with no trauma history. After thoracocentesis for a bilateral pneumothorax, the team wants the best imaging to look for blebs or bullae. Which modality does the lecture favor?`,
  options: ["Computed tomography", "Thoracic radiographs", "T-FAST ultrasound", "Echocardiography", "Contrast radiography"],
  why: `Spontaneous pneumothorax is often bilateral, can become a tension pneumothorax, and is seen in deep-chested large breeds and Huskies. Blebs and bullae are common causes, and the lecture notes that CT/MRI is really nice for bullae, blebs, and masses under 3 mm.`,
  wrong: { 1: `Radiographs are part of the workup, but CT/MRI is the modality named for blebs and bullae.`, 2: `T-FAST is the point-of-care triage scan, not the test named for blebs.`, 3: `Echocardiography is the test of choice for pericardial effusion.`, 4: `Contrast studies are listed for questions such as diaphragmatic hernia.` },
  flags: "None." };
Q.r4 = { lec: REM, stem: `During a dental procedure, an intubated 9-year-old cat becomes progressively dyspneic after a technician turns it from one side to the other. Thoracocentesis yields air. Which change in practice would most directly prevent this complication?`,
  options: ["Disconnect before turning", "Inflate the cuff more firmly", "Extubate with the cuff inflated", "Use higher ventilation pressures", "Delay thoracocentesis"],
  why: `The lecture lists iatrogenic pneumothorax with intubation, especially in cats: traumatic intubation, over-inflation of cuffs, moving the patient without disconnecting the tubing, and extubating without deflating the cuff. Ventilation, FNA, and chest taps or tubes are other iatrogenic causes.`,
  wrong: { 1: `Over-inflation of cuffs is itself a listed cause.`, 2: `Extubating without decuffing is another listed cause.`, 3: `Ventilation is a listed iatrogenic cause.`, 4: `Thoracocentesis treats pneumothorax; delaying it prevents nothing.` },
  flags: "Dental procedure context supplied." };
Q.r5 = { lec: REM, stem: `A 9-year-old dog hit by a car 1 day ago has pale mucous membranes, a slow CRT, muffled heart sounds, jugular pulses, and pulsus paradoxus. The ECG shows electrical alternans. Which test does the lecture call maybe the diagnostic of choice?`,
  options: ["Echocardiography", "Thoracic radiographs", "Thoracocentesis", "Arterial blood gas", "Computed tomography"],
  why: `Pericardial effusion presents with pale membranes, slow CRT, muffled heart sounds, pulsus paradoxus, and jugular pulses, with electrical alternans on the ECG. The lecture names echocardiography as maybe the diagnostic of choice; patients can present in shock and need pericardiocentesis, sometimes surgery.`,
  wrong: { 1: `Radiographs are listed, but echocardiography is the named test of choice.`, 2: `Thoracocentesis drains the pleural space, not the pericardium.`, 3: `An ABG measures gas exchange, not pericardial fluid.`, 4: `CT is singled out for bullae, blebs, and small masses.` },
  flags: "None." };
// ---------- NASAL ----------
Q.n1 = { lec: NAS, stem: `A 9-year-old neutered male German Shepherd has had unilateral epistaxis for 1 week. Before anesthesia for imaging and rhinoscopy, which tests does the lecture list for all patients with nasal hemorrhage?`,
  options: ["CBC, platelets, coagulation panel", "Aspergillosis titer and thoracic radiographs", "Cryptococcal antigen titer", "Nasal swab cytology", "FeLV/FIV testing"],
  why: `Epistaxis can come from nasal disease (trauma, foreign body, neoplasia, fungal infection) or systemic disease such as clotting disorders, vasculitis, hyperviscosity, polycythemia, and hypertension. The table lists CBC, platelet count, coagulation panel, and +/- BMBT for all patients with hemorrhage, plus a tick-borne panel and +/- vWF assay in dogs.`,
  wrong: { 1: `These come from the dog and all-patient columns, but they do not screen for clotting disorders.`, 2: `The cryptococcal antigen titer is a cat test.`, 3: `Nasal swab cytology is listed for cats.`, 4: `FeLV/FIV testing is part of the feline workup.` },
  flags: "Signalment supplied." };
Q.n2 = { lec: NAS, stem: `A 3-year-old spayed female cat began sneezing with a serous nasal discharge 2 weeks after the owner switched to a new scented litter. She is otherwise well, with a normal oral exam and no facial deformity. Which next step best fits the lecture's approach to the likely cause?`,
  options: ["Remove the new litter", "Rhinoscopy with biopsy", "Cryptococcal antigen titer", "Doxycycline trial", "Turbinectomy"],
  why: `Allergic rhinitis is associated with irritants such as cigarettes, new perfume, or kitty litter. It is diagnosed by the historical link between signs and exposure and by improvement after the irritant is removed; chlorpheniramine or cetirizine can help.`,
  wrong: { 1: `Rhinoscopy and biopsy are advanced diagnostics under anesthesia, not the first step here.`, 2: `Nothing here suggests a fungal cause such as facial swelling.`, 3: `Doxycycline is for Bordetella, Chlamydophila, or Mycoplasma.`, 4: `Turbinectomy is the salvage option for idiopathic rhinitis.` },
  flags: "Case details supplied." };
Q.n3 = { lec: NAS, stem: `A 10-year-old neutered male Collie has nasal adenocarcinoma confirmed by rhinoscopic biopsy, and thoracic radiographs show no metastasis. The owner chooses radiation therapy. Which outcome does the lecture quote for dogs treated this way?`,
  options: ["MST about 13 months", "85% cured after one treatment", "Excellent; mass may return", "Poor, like untreated dogs", "90% improve if under 2 years"],
  why: `Nasal tumors are usually seen in older, dolichocephalic dogs and are highly radiation responsive. Untreated, the prognosis is poor; with radiation therapy, dogs have a median survival of about 13 months, 45% are alive at 2 years, and quality of life is excellent.`,
  wrong: { 1: `85% cure after one treatment is the clotrimazole figure for aspergillosis.`, 2: `Excellent with possible return describes nasopharyngeal polyps.`, 3: `Poor is the prognosis for untreated nasal tumors.`, 4: `90% improvement is the BOAS surgery figure for dogs under 2 years.` },
  flags: "None." };
Q.n4 = { lec: NAS, stem: `A 12-year-old neutered male cat has progressive unilateral nasal discharge and stertor. Thoracic radiographs are clear, and rhinoscopic biopsy confirms nasal lymphoma. Beyond radiation, which treatment does the lecture add for this tumor type?`,
  options: ["Chemotherapy", "Surgical removal alone", "Topical clotrimazole", "Bulla osteotomy", "NSAIDs and analgesics alone"],
  why: `Lymphoma is the example of a nasal tumor in cats. Malignant nasal tumors (adenocarcinoma, SCC, undifferentiated, lymphoma) are highly radiation responsive, and the slide adds chemotherapy for lymphoma. Biopsy with histopathology is the definitive diagnosis.`,
  wrong: { 1: `Surgical removal or chemo is listed for benign tumors.`, 2: `Clotrimazole is the treatment of choice for canine nasal aspergillosis.`, 3: `Bulla osteotomy treats nasopharyngeal polyps.`, 4: `NSAIDs and analgesics are listed with benign tumors.` },
  flags: "None." };
Q.n5 = { lec: NAS, stem: `A 3-year-old male Golden Retriever from a boarding kennel has violent sneezing, reverse sneezing, head shaking, and pawing at the nose. Rhinoscopy shows nasal mites. Which treatment does the lecture list?`,
  options: ["Milbemycin oxime", "Topical clotrimazole", "Cetirizine", "Piroxicam", "Doxycycline"],
  why: `Pneumonyssoides caninum, the canine nasal mite, causes violent sneezing, head shaking and pawing at the nose, reverse sneezing, chronic nasal discharge, and epistaxis. Treatment is milbemycin oxime or ivermectin.`,
  wrong: { 1: `Clotrimazole treats nasal aspergillosis.`, 2: `Cetirizine is for allergic rhinitis.`, 3: `Piroxicam helps some dogs with lymphoplasmacytic rhinitis.`, 4: `Doxycycline targets Bordetella, Chlamydophila, or Mycoplasma.` },
  flags: "Rhinoscopy finding supplied." };
Q.n6 = { lec: NAS, stem: `A client adopting two kittens from a shelter asks what the feline herpesvirus and calicivirus vaccines will do for them. Which statement matches the lecture?`,
  options: ["Lessen severity, not infection", "Prevent infection completely", "Needed only for cattery cats", "Optional, like Chlamydophila", "Same role as the Bordetella vaccine"],
  why: `FHV and FCV vaccination is advised for all cats and protects against disease severity, not infection. Chlamydophila vaccination is optional, and Bordetella vaccination is not routinely needed. Shelter URI affects 30% or more of cats and worsens with longer stays.`,
  wrong: { 1: `The vaccines protect against severity, not infection.`, 2: `FHV and FCV vaccines are advised for all cats.`, 3: `Chlamydophila is optional; FHV and FCV are advised for all cats.`, 4: `Bordetella vaccination is not routinely needed.` },
  flags: "None." };
// ---------- EQUINE AIRWAY ----------
Q.q1 = { lec: EQ, stem: `A 7-year-old Hunter gelding makes a harsh noise at the canter. When he is pulled up, the noise continues for some time after work rather than stopping at once. Which condition does the lecture associate with this pattern?`,
  options: ["Laryngeal hemiplegia", "Intermittent DDSP", "High blowing", "Sheath noise", "Expiratory alar flutter"],
  why: `During exercise, note the noise (whistle, roar, gurgle), its phase, and how long it lasts after work. With laryngeal hemiplegia the noise can continue after work, whereas DDSP noise usually stops immediately.`,
  wrong: { 1: `DDSP noise usually stops immediately.`, 2: `High blowing is a normal noise.`, 3: `Sheath noise is listed as normal.`, 4: `Expiratory flutter of the alar folds is normal.` },
  flags: "Signalment supplied." };
Q.q2 = { lec: EQ, stem: `A 6-year-old Thoroughbred eventer has an inspiratory noise and exercise intolerance. Resting and dynamic endoscopy show no laryngeal or pharyngeal abnormality, and redundant alar folds are suspected. Which test does the lecture use to confirm their role?`,
  options: ["Suture tie-back of the folds", "Rebreathing bag examination", "Covering the nostrils at endoscopy", "Lateral skull radiograph", "Sinoscopy"],
  why: `Redundant alar folds can increase airway resistance, causing inspiratory noise and exercise intolerance; expiratory flutter is normal. The diagnostic test is to tie back the alar folds with a mattress suture over the dorsal nares and see whether exercise or performance improves.`,
  wrong: { 1: `A rebreathing bag increases the sensitivity of lung auscultation.`, 2: `Covering the nostrils at endoscopy is used to provoke DDSP.`, 3: `Skull radiographs are used for nasal and sinus disease.`, 4: `Sinoscopy examines the paranasal sinuses.` },
  flags: "None." };
Q.q3 = { lec: EQ, stem: `A 5-year-old Appaloosa has a round, non-painful swelling on the dorsolateral aspect of the false nostril. Aspiration yields material containing keratin and squamous epithelial cells. Which treatment does the lecture list first?`,
  options: ["Drain and inject 10% formalin", "Laser ablation", "Topical enilconazole", "Bilateral resection of the alar folds", "Frontal sinus trephination"],
  why: `A nasal atheroma (epidermal inclusion cyst) sits in the dorsolateral nasal diverticulum (false nostril) and contains keratin and squamous epithelial cells. Treatment is drainage with injection of 10% formalin, or surgical extirpation through skin or mucosa.`,
  wrong: { 1: `Laser ablation is listed for small (under 5 cm) ethmoid hematomas.`, 2: `Enilconazole is for fungal rhinitis and guttural pouch mycosis.`, 3: `Alar fold resection treats redundant alar folds.`, 4: `Trephination reaches the sinuses, not the false nostril.` },
  flags: "None." };
Q.q4 = { lec: EQ, stem: `A 2-year-old Thoroughbred recovering from strangles has intermittent purulent nasal discharge and parotid swelling. Endoscopy shows pus draining from the left guttural pouch ostium, and the pouch contains several chondroids. What prognosis does the lecture give?`,
  options: ["Guarded", "Good", "Very good", "Fair to guarded", "Poor"],
  why: `Guttural pouch empyema follows URT infection (Streptococcus equi equi) or ruptured retropharyngeal lymph nodes. Treatment is daily irrigation through an indwelling catheter and removal of chondroids. The prognosis is good with pus only and guarded with chondroids.`,
  wrong: { 1: `Good applies to pus only, without chondroids.`, 2: `Very good is the prognosis for paranasal sinus cysts.`, 3: `Fair to guarded is the prognosis for guttural pouch mycosis.`, 4: `Poor is given for rectus capitis rupture with neurologic signs.` },
  flags: "None." };
Q.q5 = { lec: EQ, stem: `A horse with sinusitis is trephined at the frontal sinus site (60% of the distance from the medial canthus to midline, about 0.5 cm caudal to the medial canthus). Which sinus can be reached from this portal only after the maxillary septal bulla is removed?`,
  options: ["Ventral conchal sinus", "Caudal maxillary sinus", "Dorsal conchal sinus", "Sphenopalatine sinus", "Frontal sinus"],
  why: `The frontal trephine gives access to the frontal, caudal maxillary, dorsal conchal, and sphenopalatine sinuses. The rostral maxillary and ventral conchal sinuses form the rostral group, and they are reached only if the maxillary septal bulla is removed.`,
  wrong: { 1: `The caudal maxillary sinus is reached directly from this portal.`, 2: `The dorsal conchal sinus is reached directly from this portal.`, 3: `The sphenopalatine sinus is reached directly from this portal.`, 4: `The frontal sinus is the portal itself.` },
  flags: "None." };
Q.q6 = { lec: EQ, stem: `A 2-year-old Thoroughbred in training has grade II pharyngeal lymphoid hyperplasia on resting endoscopy and no other abnormality. The trainer asks about laser treatment of the follicles. Which management does the lecture recommend?`,
  options: ["Rest and time", "Laser ablation of follicles", "Cryotherapy", "Tracheotomy", "Tie-forward surgery"],
  why: `PLH is enlargement of lymphoid follicles (grade I-IV) in young horses and is usually of little clinical significance. Most cases resolve with rest and time, the worst are treated with anti-inflammatories, and laser or cryotherapy is avoided because it can cause a nasopharyngeal cicatrix.`,
  wrong: { 1: `Laser treatment risks a nasopharyngeal cicatrix.`, 2: `Cryotherapy is also excessive management that risks a cicatrix.`, 3: `Tracheotomy is for persistent pharyngeal collapse or severe cicatrix.`, 4: `The tie-forward treats DDSP.` },
  flags: "None." };
// ---------- SURGICAL APPROACHES ----------
Q.a1 = { lec: SAT, stem: `A 20-kg dog has a thoracostomy tube after a lung lobectomy. Daily drainage has fallen from 300 to 160 to 80 to 40 mL, with no air, and radiographs show no free fluid or air. Which decision matches the lecture?`,
  options: ["Remove the tube now", "Wait until output reaches zero", "Start continuous suction", "Lavage through the tube", "Place a second tube"],
  why: `The tube comes out when fluid and air production keep falling, radiographs show no air or free fluid, and drainage reaches the volume the tube itself produces, about 2 mL/kg/day (about 40 mL/day for this dog). Watch the trend rather than one number.`,
  wrong: { 1: `The tube itself causes inflammation and fluid, so output will not reach zero.`, 2: `Continuous suction is for persistent pneumothorax or severe effusion.`, 3: `Lavage belongs to pyothorax drainage.`, 4: `A second tube is not needed once drainage is no longer clinically required.` },
  flags: "Daily volumes supplied; calculation uses the slide's 2 mL/kg/day." };
Q.a2 = { lec: SAT, stem: `A 6-year-old cat with a diaphragmatic hernia present for over a year is anesthetized for repair. One lung lobe has been collapsed for months. Which ventilation plan does the lecture recommend once the thorax is open?`,
  options: ["IPPV, avoiding high pressures", "Spontaneous breathing only", "IPPV with high pressure to reinflate", "Delay intubation until thorax opens", "Oxygen by face mask"],
  why: `Patients with respiratory dysfunction should be intubated promptly, and all patients with an open chest need intermittent positive pressure ventilation. High ventilation pressures should be avoided in patients with a chronically collapsed lung.`,
  wrong: { 1: `An open chest requires IPPV.`, 2: `High pressure is what the lecture says to avoid with chronic collapse.`, 3: `Intubation should be prompt in respiratory dysfunction.`, 4: `Mask oxygen cannot ventilate an open chest.` },
  flags: "None." };
Q.a3 = { lec: SAT, stem: `A surgeon is closing a left 5th intercostal thoracotomy in a 6-kg Miniature Poodle after a cranial lung lobectomy. The thoracostomy tube is already placed. Which closure step matches the lecture?`,
  options: ["Preplace sutures around the ribs", "Suture the intercostal muscles", "Overlap the ribs for a tight seal", "Close all muscles in one layer", "Skip the serratus ventralis"],
  why: `Closure starts with the thoracostomy tube, then sutures are preplaced around the ribs and the muscles are closed routinely. Do not suture the intercostal muscles (only in large patients), do not overlap the ribs, avoid rib compression, reappose the serratus ventralis, and close the latissimus dorsi separately if transected.`,
  wrong: { 1: `Intercostal muscles are sutured only in large patients.`, 2: `Ribs must not be overlapped or strangulated.`, 3: `Serratus and latissimus are closed as separate layers.`, 4: `The serratus ventralis is reapposed.` },
  flags: "None." };
Q.a4 = { lec: SAT, stem: `After a median sternotomy for bilateral thoracic exploration in a 25-kg dog, the surgeon begins closure. Which sternal closure matches the step the lecture calls most important?`,
  options: ["Figure-of-eight, one per sternebra", "Simple continuous pectoral closure only", "One wire every third sternebra", "Overlapped sternebrae with wire", "Skin closure over an open sternum"],
  why: `Sternal closure is the most important step: pre-place figure-of-eight sutures or wires (PDS 1 or 0, or orthopedic wire), about one per sternebra, include costal cartilage when appropriate, and tighten progressively for stable bony apposition. Stable sternal closure means less pain and better healing.`,
  wrong: { 1: `Pectoral closure is a later soft tissue layer.`, 2: `The lecture places about one suture per sternebra.`, 3: `The goal is stable bony apposition, not overlap.`, 4: `The sternum must be closed for stability.` },
  flags: "None." };
Q.a5 = { lec: SAT, stem: `A dog with a pleural effusion of unknown cause is a candidate for thoracoscopy. Ultrasound shows the fluid is divided into many small pockets by fibrin strands. Which lecture-listed limitation applies?`,
  options: ["Septation limits the view", "Too many biopsies are needed", "Morbidity exceeds open surgery", "Thoracoscopy cannot see pleura", "Ports cannot be triangulated"],
  why: `Thoracoscopy uses a rigid endoscope (usually 30-degree) and triangulated ports to give a magnified view of pleura, lungs, pericardium, mediastinum, and lymph nodes. Its limits are adhesions or septated fluid that limit visualization, hemorrhage needing conversion, and port-site tumor seeding.`,
  wrong: { 1: `Multiple biopsies are an advantage of thoracoscopy.`, 2: `Morbidity is generally lower than open approaches.`, 3: `The pleura is one of the structures it shows well.`, 4: `Ports are placed using triangulation.` },
  flags: "Ultrasound description supplied." };
// ---------- THORACIC TRAUMA ----------
Q.t1 = { lec: TT, stem: `A 3-year-old cat has a closed pneumothorax after a fall and needs thoracocentesis. Where does the lecture recommend placing the needle to remove air?`,
  options: ["Dorsal 7th-9th intercostal space", "Ventral 7th-9th intercostal space", "Dorsal 3rd-4th intercostal space", "Ventral 4th-5th intercostal space", "Xiphoid, right of midline"],
  why: `Air accumulates dorsally, so it is removed from the dorsal thorax, commonly around the 7th-9th intercostal spaces; lateral recumbency can be used. Fluid is drained from the ventral thorax at the same spaces, with the patient sternal or sitting.`,
  wrong: { 1: `The ventral 7th-9th spaces are for pleural fluid.`, 2: `The 3rd and 4th spaces appear as thoracotomy sites, not tap sites.`, 3: `The 4th and 5th spaces are thoracotomy sites.`, 4: `Sites near the xiphoid are for abdominocentesis in cattle.` },
  flags: "None." };
Q.t2 = { lec: TT, stem: `You are about to perform thoracocentesis on a dog with pleural effusion. How should the needle enter the intercostal space, and how is it directed once in the pleural space?`,
  options: ["Cranial to rib, angled 45 degrees", "Caudal to rib, angled 45 degrees", "Cranial to rib, advanced straight in", "Caudal to rib, advanced straight in", "Mid-rib, angled 45 degrees"],
  why: `The intercostal neurovascular bundle runs just caudal to the rib, so the needle passes just cranial to it. Once in the pleural space it is directed obliquely at 45 degrees, aspiration is slow, and you stop or reposition with resistance, coughing, pain, or lung contact.`,
  wrong: { 1: `Caudal entry risks the neurovascular bundle.`, 2: `The needle is angled obliquely at 45 degrees once inside.`, 3: `Caudal entry risks the bundle, and the needle should be angled.`, 4: `The needle passes through the intercostal space, not the rib.` },
  flags: "None." };
Q.t3 = { lec: TT, stem: `A 7-year-old dog has surgery for a diaphragmatic hernia that occurred 2 years ago; part of the liver was herniated, and the lung on one side has been collapsed for months. Which postoperative pleural drainage plan does the lecture recommend?`,
  options: ["Slow drainage over 8-12 hours", "Full evacuation at closure", "Rapid suction to negative pressure", "Remove the tube at extubation", "No thoracostomy tube"],
  why: `With chronic hernias or herniated liver, drainage may be needed for several days. To prevent re-expansion pulmonary edema, recover the patient with a minimal pneumothorax, drain slowly over 8-12 hours until negative pressure is achieved, and inflate the lungs gradually; remove the tube after 12-24 hours of negative pressure.`,
  wrong: { 1: `The lecture leaves a minimal pneumothorax rather than full evacuation.`, 2: `The lecture calls for slow drainage, not rapid evacuation.`, 3: `The tube stays until 12-24 hours of negative pressure.`, 4: `A 12-14 French tube in the 7th or 8th space is advised.` },
  flags: "None." };
Q.t4 = { lec: TT, stem: `A 1-year-old cat with no trauma history has an enlarged, globoid cardiac silhouette on radiographs. Bowel loops overlap the heart, the diaphragm blends with the heart border, and there is no mediastinal shift. Which diagnosis fits best?`,
  options: ["Peritoneopericardial hernia", "Traumatic diaphragmatic hernia", "Hiatal hernia", "Pleuroperitoneal hernia", "Tension pneumothorax"],
  why: `PPDH is a developmental defect in which abdominal contents (most often liver, gallbladder, and small intestine) herniate into the pericardial sac. The comparison table lists an enlarged or globoid cardiac silhouette, bowel overlapping the heart, a diaphragm blended with the heart border, and rare mediastinal shift.`,
  wrong: { 1: `Traumatic DH puts bowel in the pleural cavity, separate from the heart, often with mediastinal shift.`, 2: `Hiatal hernia is the type evaluated with fluoroscopy.`, 3: `Pleuroperitoneal hernias open into the pleural cavity, not the pericardial sac.`, 4: `Tension pneumothorax puts air, not bowel, in the chest.` },
  flags: "None." };
Q.t5 = { lec: TT, stem: `A 3-year-old dog has just had a traumatic diaphragmatic hernia repaired. The owner asks when the outlook improves. Which statement matches the lecture?`,
  options: ["Excellent after 24 hours post-op", "Excellent once contusions resolve", "Excellent only after 14 days", "Guarded for the first year", "Poor; most deaths occur late"],
  why: `The prognosis is guarded until the patient has survived 24 hours after surgery and excellent after that. About 15% die before presentation, many deaths occur during induction, complications reach up to 50%, and pre- and postoperative management have the greatest impact on mortality.`,
  wrong: { 1: `Contusions improve in 24-48 hours before surgery; the prognostic window is 24 hours after surgery.`, 2: `14 days defines an acute hernia in the case series.`, 3: `The 1-year figure comes from the 1987 timing report.`, 4: `Many deaths occur before presentation or at induction.` },
  flags: "None." };
// ---------- CBL: DARTH VADER ----------
Q.v1 = { lec: VAD, stem: `A 6-year-old Thoroughbred eventer has a regularly irregular rhythm at rest with occasional dropped beats and a heart rate of 32 beats/min, and second-degree AV block is suspected. How does the CBL suggest deciding whether it is physiological?`,
  options: ["Recheck after exercise", "Rebreathing examination", "Standing endoscopy", "Dynamic endoscopy", "Lung ultrasound"],
  why: `The CBL listed the regularly irregular rhythm as likely second-degree AV block and asked whether it matters. The answer was that it depends: exercise the horse and see whether the block remains or disappears, with an ECG to confirm.`,
  wrong: { 1: `Rebreathing increases the sensitivity of lung auscultation.`, 2: `Standing endoscopy evaluates the upper airway.`, 3: `Dynamic endoscopy evaluates the airway during exercise.`, 4: `Ultrasound assesses pleural and peripheral lung disease.` },
  flags: "Heart rate supplied (within the CBL's 28-44 reference interval)." };
Q.v2 = { lec: VAD, stem: `A 5-year-old Draft cross gelding has an inspiratory "roaring" noise and exercise intolerance, and endoscopy confirms left recurrent laryngeal neuropathy. Neurogenic atrophy of which muscle explains the failure of arytenoid abduction?`,
  options: ["Cricoarytenoideus dorsalis", "Omohyoideus", "Rectus capitis", "Extrinsic pharyngeal muscles", "Longus capitis"],
  why: `RLN is a degenerative, progressive axonopathy of the left recurrent laryngeal nerve that causes neurogenic atrophy of the cricoarytenoideus dorsalis (CAD), the main abductor. Signs are inspiratory noise, exercise intolerance, and altered phonation, and it is more common in larger horses.`,
  wrong: { 1: `The omohyoideus supplies the C1/C2 nerve for laryngeal reinnervation.`, 2: `Rectus capitis rupture bleeds into the guttural pouch.`, 3: `Extrinsic muscle is removed in myectomy for DDSP.`, 4: `Longus capitis rupture also bleeds into the guttural pouch.` },
  flags: "None." };
Q.v3 = { lec: VAD, stem: `Five days after prosthetic laryngoplasty, a 4-year-old racehorse has a soft, fluid-filled, non-painful swelling at the incision. He eats normally and has no cough. Which complication is this?`,
  options: ["Seroma", "Arytenoid chondritis", "Implant failure", "Aspiration pneumonia", "Suturitis"],
  why: `The CBL lists short-term complications of prosthetic laryngoplasty as seroma, dehiscence, wound infection, and excessive or insufficient abduction. Long-term complications are dysphagia, coughing, aspiration pneumonia, implant failure, and arytenoid chondritis, which follow-up endoscopy watches for.`,
  wrong: { 1: `Arytenoid chondritis is a long-term complication.`, 2: `Implant failure is long-term and checked by endoscopy.`, 3: `Aspiration pneumonia is long-term and brings cough.`, 4: `Suturitis is periostitis of facial suture lines in young horses.` },
  flags: "Description of the swelling supplied." };
// ---------- CBL: TYRANNOSNOREUS ----------
Q.b1 = { lec: BOAS, stem: `Two Pugs with BOAS are scheduled for the same corrective surgery: one is 14 months old and the other is 5 years old. Neither has laryngeal collapse. What does the CBL say about their expected improvement?`,
  options: ["Younger dog: better odds", "Older dog more likely to improve", "Age has no effect on outcome", "Both are cured by surgery", "Both need medical management only"],
  why: `Dogs under 2 years are more likely to improve (90%) than dogs over 2 years (70%), because prognosis worsens with time as anatomical and functional changes develop. Laryngeal collapse makes the outcome less favorable, and BOAS is not curable.`,
  wrong: { 1: `Older dogs have the lower rate (70%).`, 2: `Age matters: 90% versus 70%.`, 3: `BOAS is not curable; surgery improves quality of life.`, 4: `Medical management is palliative, not curative.` },
  flags: "None." };
Q.b2 = { lec: BOAS, stem: `A 2-year-old male Boston Terrier (11 kg) is scheduled for BOAS surgery. Which endotracheal tube preparation does the CBL recommend before premedication?`,
  options: ["3-5 tubes, smaller than expected", "One tube matched to body weight alone", "3-5 tubes, larger than expected", "One tube after premedication", "No tube; mask for the surgery"],
  why: `BOAS dogs have narrow tracheas and difficult intubation, so all equipment is ready before premedication: a leak-tested machine, laryngoscope, dry gauze for the tongue, a stylet, and 3-5 tubes smaller than expected (4.5-6 mm ID). Surgery is scheduled first thing in the morning.`,
  wrong: { 1: `Weight-based sizing ignores the narrow trachea.`, 2: `Tubes should be smaller than expected.`, 3: `Equipment is prepared before premedication.`, 4: `The plan is rapid induction and intubation; the mask is for preoxygenation.` },
  flags: "None." };
Q.b3 = { lec: BOAS, stem: `The owner of a 4-year-old overweight male English Bulldog with BOAS cannot afford surgery. You recommend strict confinement during flare-ups, anti-inflammatory medication, a cool environment, and weight loss. What can this plan achieve?`,
  options: ["Palliation, not cure", "Cure if started early", "Reversal of everted saccules", "Widening of the trachea", "Same outcome as surgery"],
  why: `Medical management aims to decrease airway turbulence and the resulting inflammation and edema with confinement, anti-inflammatories, a cool environment, avoiding heat and humidity, and weight reduction. It does nothing to change the anatomic deformity, so it is palliative but not curative.`,
  wrong: { 1: `BOAS is not curable.`, 2: `Everted saccules are removed surgically.`, 3: `No procedure corrects a hypoplastic trachea.`, 4: `Medication does not change the anatomy that surgery corrects.` },
  flags: "None." };
// ---------- CBL: WHAT'S THE 411 ----------
Q.x1 = { lec: F411, stem: `A feedlot has several 8-month-old steers with fever, tachypnea, and purulent nasal discharge a week after arrival. To identify the bacterial and viral pathogens in the group, which sample does the CBL plan submit for the respiratory disease panel and culture?`,
  options: ["Transtracheal lavage", "Pooled fecal sample", "Serum for BVD antibody", "Post mortem lung tissue", "Peritoneal fluid"],
  why: `The CBL plan was a respiratory disease panel on transtracheal lavage (TTL) from 6 animals plus one pooled bacterial culture on TTL, with a pooled fecal Baermann test. BVD antibody testing, PCR, and post mortem were listed as other options.`,
  wrong: { 1: `Pooled feces went to the Baermann test for lungworm.`, 2: `BVD antibody testing was only an additional option.`, 3: `Post mortem was an additional option.`, 4: `Peritoneal fluid is sampled for abdominal effusions.` },
  flags: "Case summary supplied." };
Q.x2 = { lec: F411, stem: `A feedlot has coughing 8-month-old steers that grazed outside before arrival. Along with transtracheal lavage, the veterinarian wants to check the group for lungworm. Which test fits the CBL's plan?`,
  options: ["Pooled fecal Baermann", "Bacterial culture of TTL", "BVD antibody test", "Respiratory pathogen PCR", "Heartworm ELISA"],
  why: `The CBL plan included a Baermann test on pooled feces, alongside the respiratory panel and a pooled culture on TTL; in the case it was negative. The respiratory emergency lecture also lists Baermann sedimentation for lungworms.`,
  wrong: { 1: `TTL culture identifies bacteria such as Mannheimia haemolytica.`, 2: `BVD antibody testing looks for a virus.`, 3: `PCR targets respiratory pathogens in airway samples.`, 4: `Heartworm ELISA is listed for heartworm.` },
  flags: "Grazing history from the CBL." };

const order = [
  "n1","f1","q1","r1","a1","t1","v1","n2","b1","q2",
  "f2","r2","x1","n3","a2","q3","t2","f3","b2","r3",
  "q4","n4","t3","v2","a3","f4","r4","n5","q5","t4",
  "f5","a4","b3","n6","r5","x2","q6","a5","v3","t5",
];
const pos = [2,0,3,1,4, 1,4,0,3,2, 3,2,4,0,1, 4,1,2,0,3, 0,3,1,4,2, 2,4,3,1,0, 1,0,4,2,3, 3,2,0,4,1];
const qs = order.map((k, i) => {
  const q = Q[k], p = pos[i];
  const idx = [1, 2, 3, 4]; idx.splice(p, 0, 0);
  const wrong = {}; idx.forEach((o, n) => { if (o) wrong[n] = q.wrong[o]; });
  return { lec: q.lec, stem: q.stem, options: idx.map((o) => q.options[o]), correct: p, why: q.why, wrong, flags: q.flags, key: k };
});
module.exports = { qs };
