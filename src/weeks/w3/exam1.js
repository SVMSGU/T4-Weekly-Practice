// Week 3 Exam Mode: 40 questions. Options are written correct-first; the builder below
// moves the correct option to its assigned letter and remaps the wrong-option feedback.
const { SURG, CBL, WND, US, THX, ABD, BONE, JNT } = require("./lec");
const Q = {};
// ---------------- SURGERY ----------------
Q.s1 = { lec: SURG, stem: `A 6-year-old Holstein cow has decreased milk yield, a stiff gait, and a positive grunt test. A metal detector is positive over the cranioventral abdomen, and the clinician suspects traumatic reticuloperitonitis. A standing rumenotomy is planned to remove the foreign body. Where should the laparotomy incision be made?`,
  options: ["Left paralumbar fossa", "Right paralumbar fossa", "Left paramedian", "Right paramedian", "Ventral midline"],
  why: `The rumen and reticulum are reached from the left side, so a rumenotomy for hardware disease is done through the left paralumbar fossa with the cow standing. The lecture's left-sided exploration covers the rumen, reticulum, spleen, left kidney, and diaphragm.`,
  wrong: { 1: `The right flank reaches the abomasum, intestines, and cecum, not the rumen.`, 2: `A paramedian incision needs dorsal recumbency and does not give access for a rumenotomy.`, 3: `The right paramedian approach is on the wrong side and needs dorsal recumbency.`, 4: `Ventral midline in cattle needs dorsal recumbency and has the highest incisional infection rate.` },
  flags: "Grunt test and metal detector are general knowledge used to set up the case." };
Q.s2 = { lec: SURG, stem: `During a standing left flank laparotomy in a cow, the surgeon has incised the skin, subcutaneous tissue, and the external and internal abdominal oblique muscles. The aponeurosis of the transversus abdominis now lies directly over the rumen. Which of the following is the most appropriate way to open this layer?`,
  options: ["Elevate, then small incision", "Full-length scalpel stroke", "Blunt finger dissection", "Electrocautery through all layers", "Leave it closed and work through it"],
  why: `The lecture says to elevate the transversus aponeurosis with forceps and make a small incision, then extend it with scissors or a scalpel blade facing outward. This avoids accidentally cutting into the rumen, which lies directly beneath.`,
  wrong: { 1: `A full-length stroke through the last layer risks cutting straight into the rumen.`, 2: `Blunt dissection is not the lecture's technique for this layer and tears tissue unevenly.`, 3: `Cautery through all layers removes the control that protects the rumen.`, 4: `The peritoneal cavity must be entered to explore and perform the rumenotomy.` },
  flags: "Electrocautery and blunt dissection are general-knowledge distractors." };
Q.s3 = { lec: SURG, stem: `A healthy 4-year-old beef cow is having a standing right flank exploratory laparotomy for a suspected abomasal problem. No viscus will be opened, the surgery is expected to last 45 minutes, and the cow has no pre-existing infection. The owner asks whether antibiotics are needed. Which of the following is the most appropriate plan?`,
  options: ["No prophylactic antimicrobials", "Pre-op penicillin only", "Pre- and post-op ceftiofur", "Long-acting oxytetracycline for 5 days", "Culture-guided therapy"],
  why: `The lecture classes an exploratory laparotomy without opening a viscus as clean surgery and lists prophylactic antimicrobials as not necessary. The flank approach also has a low incisional infection rate (2.4-5%). Good surgical technique (Halsted's principles) matters most in reducing infection.`,
  wrong: { 1: `Pre-op dosing is listed for clean-contaminated procedures such as enterotomy or cesarean, not a clean exploratory.`, 2: `Pre- and post-op coverage is reserved for dirty procedures such as foot or joint infections.`, 3: `A long oxytetracycline course is not indicated and adds a withdrawal period for no benefit.`, 4: `Culture and sensitivity are for pre-existing infection, which this cow does not have.` },
  flags: "None." };
Q.s4 = { lec: SURG, stem: `An 8-year-old Warmblood gelding with colic is in dorsal recumbency for a ventral midline exploratory celiotomy. The cecum is exteriorized and a 1-m segment of strangulated jejunum is found and resected. The surgeon begins to close. Which of the following steps did the surgeon skip?`,
  options: ["Run the entire intestine", "Exteriorize the colon first", "Lavage the cecum", "Remove the falciform fat", "Close the peritoneum separately"],
  why: `The lecture says to run all of the intestine even after a primary lesion is found, so that secondary lesions are not missed. About 75% of the equine GI tract can be exteriorized through the ventral midline approach.`,
  wrong: { 1: `The pelvic flexure can be exteriorized, but there is no required order once a lesion is found.`, 2: `Cecal lavage is not a listed step in the lecture.`, 3: `Falciform management is part of the small animal midline approach, not equine closure.`, 4: `The equine closure listed is linea alba, subcutis, and skin; no separate peritoneal layer is described.` },
  flags: "None." };
Q.s5 = { lec: SURG, stem: `A 20-kg dog is recovering from an ovariohysterectomy. Before closure the surgeon gave an intraperitoneal splash block of lidocaine 2% at 4 mg/kg, diluted to 10 mL. She now wants to add an incisional line block with more lidocaine 2%. Which of the following is the maximum additional lidocaine dose she can give?`,
  options: ["2-4 mg/kg", "6-8 mg/kg", "1-2 mg/kg", "No more lidocaine", "10-12 mg/kg"],
  why: `The lecture caps total lidocaine 2% at 6-8 mg/kg. After 4 mg/kg in the splash block, 2-4 mg/kg remains for the line block. The splash volume of 10 mL also fits the recommended 0.4-0.6 mL/kg.`,
  wrong: { 1: `6-8 mg/kg is the total cap, not the amount left after a 4 mg/kg splash block.`, 2: `1-2 mg/kg is the bupivacaine splash dose, not the lidocaine remainder.`, 3: `There is still room under the 6-8 mg/kg total, so a line block is allowed.`, 4: `10-12 mg/kg would bring the total far above the 6-8 mg/kg limit.` },
  flags: "None. Values from the splash block slide." };
// ---------------- CBL ----------------
Q.c1 = { lec: CBL, stem: `A producer castrated a group of 6-week-old bull calves with a Burdizzo emasculatome. Three months later, two of the steers have normal-sized, firm testes and are mounting other cattle. Which of the following best explains this outcome?`,
  options: ["Cord not fully crushed", "Calves too young", "Tetanus complication", "Hernia through the scrotum", "Testes descended late"],
  why: `Burdizzo crushes the cord inside the scrotum so the testis atrophies. Its listed disadvantage is failure, with a cord that stays viable. It is quick and bloodless and used in calves over 1 month.`,
  wrong: { 1: `At 6 weeks the calves meet the over-1-month indication for Burdizzo.`, 2: `Tetanus is the listed risk of banding, especially in lambs.`, 3: `Hernia-related intestinal necrosis is a banding complication.`, 4: `Late descent was not part of the history, and both testes were treated.` },
  flags: "None." };
Q.c2 = { lec: CBL, stem: `A 2-year-old American Saddlebred colt has one testis in the scrotum; the other cannot be palpated. The owner wants him castrated. Which of the following settings is most appropriate?`,
  options: ["Surgical suite under GA", "Standing in the field", "Field recumbency", "Henderson tool, standing", "Delay until age 3"],
  why: `The CBL indications table puts cryptorchids, high-herniation-risk horses, and certain breeds in the surgical suite. A sterile setting allows ligation, external inguinal ring closure, and scrotal ablation and closure.`,
  wrong: { 1: `Standing castration needs both testes in the scrotum.`, 2: `Field recumbency does not give the sterile access needed to find a retained testis.`, 3: `The Henderson tool still needs both testes descended.`, 4: `Waiting does not change the need for a surgical approach to a retained testis.` },
  flags: "None." };
Q.c3 = { lec: CBL, stem: `A 2-year-old Quarter Horse colt was castrated standing yesterday. The owner asks what pain medication to give and for how long, noting that his last horse had marked swelling after castration. Which of the following is the most appropriate plan?`,
  options: ["Phenylbutazone for 3-5 days", "Flunixin for 1 day", "Meloxicam for 1 day", "No analgesia after the first day", "Phenylbutazone for 14 days"],
  why: `The CBL lists phenylbutazone as the equine NSAID and gives analgesia for 3-5 days in horses to reduce edema. Flunixin is the NSAID listed for production animals.`,
  wrong: { 1: `Flunixin is listed for production animals, and a single day is too short for edema control.`, 2: `Meloxicam is mentioned, but one day does not match the 3-5 days for horses.`, 3: `Stopping after day 1 leaves the edema the 3-5 day course is meant to reduce.`, 4: `Fourteen days goes well beyond the 3-5 days in the lecture.` },
  flags: "None." };
Q.c4 = { lec: CBL, stem: `A 3-year-old breeding boar weighing 220 kg is being retired and castrated. The farm's usual method for piglets is a scrotal incision with pull and twist. Which of the following methods is most appropriate for this boar?`,
  options: ["GA, closed, two ligatures", "Scrotal pull and twist", "Pre-scrotal pull and twist", "Burdizzo crushing", "Elastic banding under deep sedation"],
  why: `For adult boars the CBL table lists closed castration under general anesthesia with two ligatures. Its advantage is a reduced risk of hemorrhage from the large cord; its disadvantage is an open incision.`,
  wrong: { 1: `Pull and twist is for piglets about 2 weeks old.`, 2: `Pre-scrotal pull and twist is also a piglet method.`, 3: `Burdizzo is not listed for pigs.`, 4: `Banding is not a pig method in this lecture.` },
  flags: "None." };
Q.c5 = { lec: CBL, stem: `A 9-month-old tomcat is having an open castration through scrotal incisions. The surgeon has incised the vaginal tunic and has no hemostat available for a ligature. How can the spermatic cord be secured?`,
  options: ["Hand-tie vas to vessels", "Autoligate the tunic", "Leave the cord unligated", "Burdizzo crush", "Cautery only"],
  why: `In the tomcat open technique, the vaginal tunic is incised and the vas deferens is tied to the spermatic vessels with hand ties, so no hemostat is needed. The listed disadvantages are possible discharge and slight bleeding.`,
  wrong: { 1: `Autoligation is part of the closed technique, in which the tunic is not incised.`, 2: `An unligated cord risks hemorrhage.`, 3: `Burdizzo is a ruminant method.`, 4: `Cautery alone is not the lecture's method for the cat.` },
  flags: "Cautery is a general-knowledge distractor." };
// ---------------- WOUND ----------------
Q.w1 = { lec: WND, stem: `A 3-year-old dog has a 30-hour-old laceration on the antebrachium with mild infection. It has been lavaged and debrided, and the dog is on systemic antibiotics. On day 3 the wound is clean, with no granulation tissue yet. Which of the following closures is most appropriate?`,
  options: ["Delayed primary closure", "Primary closure", "Secondary closure", "Second-intention healing only", "Free mesh graft"],
  why: `Delayed primary closure is repair within 5 days of injury, before granulation tissue forms, for mild to moderately infected wounds after infection is controlled. It still heals by first intention.`,
  wrong: { 1: `Primary closure is within 24 hours for clean or cleaned wounds.`, 2: `Secondary closure comes after granulation tissue forms.`, 3: `Leaving it to heal alone is reserved for wounds that cannot be closed.`, 4: `Grafts need a healthy granulation bed.` },
  flags: "None." };
Q.w2 = { lec: WND, stem: `A Penrose drain is being placed under a large subcutaneous dead space after mass removal from a dog's lateral thorax. Which of the following placement details is correct?`,
  options: ["Exit at a ventral dependent site", "Fenestrate the drain", "Exit through the surgical incision", "Exit at a dorsal site", "Remove after 10-14 days"],
  why: `A Penrose drain is a flat, passive drain that works by gravity. It needs a single exit at a ventrally dependent site, is secured at the top and bottom, is never fenestrated, and is removed in 2-5 days.`,
  wrong: { 1: `Fenestrating a Penrose drain is specifically prohibited.`, 2: `The drain should not exit through the incision.`, 3: `A dorsal exit defeats gravity drainage.`, 4: `Drains are usually removed within 2-5 days.` },
  flags: "Exit away from the incision is general knowledge; the slide stresses a ventrally dependent single exit." };
Q.w3 = { lec: WND, stem: `A 25-kg dog has had a Jackson-Pratt drain for 3 days after an axillary wound repair. The fluid has changed from purulent to serosanguineous, and output has fallen to 30 mL per 24 hours. Which of the following is the most appropriate decision?`,
  options: ["Remove the drain", "Leave for 7 more days", "Flush the drain with saline", "Replace with a Penrose drain", "Add a second drain"],
  why: `The lecture removes drains when the exudate changes to serous or serosanguineous and the volume decreases to about 1-2 mL/kg/day; 30 mL in a 25-kg dog is 1.2 mL/kg/day. Drains are typically removed within 2-5 days, and the buried tip can be cultured if infection is a concern.`,
  wrong: { 1: `Leaving drains longer adds risk of ascending infection.`, 2: `Flushing is not a removal criterion and adds contamination risk.`, 3: `Switching to a passive drain is not needed once output criteria are met.`, 4: `Falling output means less drainage is needed, not more.` },
  flags: "None." };
Q.w4 = { lec: WND, stem: `A 7-year-old Thoroughbred mare has a 6-week-old wound over the dorsal metatarsus. Pink, bulging tissue now protrudes above the skin edges, and the wound has stopped shrinking. She is turned out in a small paddock daily. Which of the following is the most appropriate management?`,
  options: ["Fix cause, then sharp debulking", "Wet-to-dry bandages only", "Secondary closure now", "Free mesh graft now", "Daily topical antiseptic soaks and wraps"],
  why: `Exuberant granulation tissue (proud flesh) develops in horses, which have slower repair and a prolonged inflammatory phase, when healing is delayed by movement, infection, a foreign body, poor blood supply, or malnutrition. The lecture says to address the cause first and then debulk with sharp dissection.`,
  wrong: { 1: `Adherent bandages are never used on granulation tissue.`, 2: `Closing over proud flesh without removing it and fixing the cause will not heal well.`, 3: `Grafts need a healthy, level granulation bed.`, 4: `Antiseptics are used only early and are cytotoxic with prolonged use.` },
  flags: "None." };
Q.w5 = { lec: WND, stem: `A cat has a large flank abscess that has been lanced. The cavity contains thick purulent material and necrotic tissue. The clinician wants an antiseptic for the initial lavage. Which of the following is most appropriate?`,
  options: ["Dilute chlorhexidine", "Dilute povidone-iodine", "Povidone-iodine scrub", "Undiluted antiseptic", "Chlorhexidine scrub"],
  why: `The antiseptic selection table marks chlorhexidine as suitable for purulent or necrotic wounds and abscesses, and povidone-iodine as not ideal because organic material inactivates its free iodine. Chlorhexidine 0.05% has residual activity up to 48 hours.`,
  wrong: { 1: `Povidone-iodine is inactivated by organic debris.`, 2: `Scrub formulations are not used in wounds, and povidone-iodine is inactivated here.`, 3: `Stronger is not better; all antiseptics are cytotoxic at high concentration.`, 4: `Use the solution, not the scrub, in wounds.` },
  flags: "None." };
// ---------------- ULTRASOUND ----------------
Q.u1 = { lec: US, stem: `A 5-year-old dog is sedated with acepromazine for an abdominal ultrasound before a routine dental. The spleen appears diffusely enlarged with normal, homogeneous echotexture and no nodules. Bloodwork is normal. Which of the following is the most likely explanation?`,
  options: ["Sedation effect", "Lymphoma", "Hemangiosarcoma", "Splenic infarction", "Extramedullary hematopoiesis"],
  why: `The lecture notes that tranquilization or anesthesia (ketamine, diazepam, acepromazine, alpha-2 agonists) can change splenic size and even echogenicity. A uniformly enlarged spleen with normal texture in a healthy, sedated dog fits this.`,
  wrong: { 1: `Lymphoma usually makes the spleen hypoechoic, inhomogeneous, or nodular.`, 2: `Hemangiosarcoma forms a mixed, cavitated mass.`, 3: `Infarction is a differential for hypoechoic nodules.`, 4: `EMH is listed with nodular changes.` },
  flags: "None." };
Q.u2 = { lec: US, stem: `A 10-year-old neutered male Golden Retriever has chronic vomiting and weight loss. On ultrasound the duodenal wall is severely thickened and its five wall layers can no longer be distinguished. Which of the following is the best interpretation?`,
  options: ["Infiltrative disease or neoplasia", "Normal for the duodenum", "Intussusception", "Linear foreign body", "Gastric pyloric outflow obstruction"],
  why: `The descending duodenum is normally the thickest small intestinal segment in dogs, but it keeps its layering. Severe thickening with loss of layer distinction is listed with lymphocytic-plasmacytic enteritis, infiltrative disease, and neoplasia.`,
  wrong: { 1: `The duodenum is thick normally but keeps five layers.`, 2: `Intussusception adds layers in a target pattern.`, 3: `A linear foreign body causes folding and bunching.`, 4: `Outflow obstruction is judged by gastric dilation, not duodenal layering.` },
  flags: "None." };
Q.u3 = { lec: US, stem: `A 6-year-old Persian cat has azotemia and bilaterally enlarged, irregular kidneys on palpation. On ultrasound, multiple round anechoic structures of varying size occupy the renal cortex of both kidneys. Which of the following is the most likely diagnosis?`,
  options: ["Polycystic kidney disease", "Hydronephrosis", "Perinephric pseudocyst", "Renal lymphoma", "Chronic kidney disease, end stage"],
  why: `Polycystic kidney disease causes renomegaly with multiple anechoic structures in the renal cortex. The radiographic lecture lists PKD among causes of renomegaly with an irregular contour.`,
  wrong: { 1: `Hydronephrosis dilates the renal pelvis.`, 2: `Pseudocyst fluid surrounds the kidney.`, 3: `Lymphoma enlarges kidneys without cortical cysts.`, 4: `End-stage kidneys are small and irregular.` },
  flags: "Persian predisposition is general knowledge." };
Q.u4 = { lec: US, stem: `An obese 8-year-old cat has been anorexic for 10 days and is icteric. On ultrasound the liver is enlarged with rounded lobe tips and is diffusely hyperechoic, so the liver and spleen now have similar echogenicity. Which of the following is the most likely diagnosis?`,
  options: ["Hepatic lipidosis", "Acute hepatitis", "Passive congestion", "Nodular hyperplasia", "Metastatic disease"],
  why: `A diffusely hyperechoic liver with echogenicity comparable to the spleen is listed with lipidosis, lymphoma, and cirrhosis. Normally the liver is hypoechoic to the spleen. An obese, anorexic cat fits lipidosis.`,
  wrong: { 1: `Acute hepatitis makes the liver hypoechoic.`, 2: `Passive congestion also causes diffuse hypoechogenicity.`, 3: `Nodular hyperplasia causes focal nodules.`, 4: `Metastases form focal hypoechoic nodules.` },
  flags: "Obesity and anorexia risk for lipidosis is general knowledge." };
Q.u5 = { lec: US, stem: `A 9-year-old neutered male Beagle has an abdominal ultrasound for an unrelated liver enzyme elevation. The prostate is small, hypoechoic, and homogeneous with smooth margins. Which of the following is the best interpretation?`,
  options: ["Normal for a neutered dog", "Benign prostatic hyperplasia", "Prostatic cysts", "Prostatic neoplasia", "Prostatitis"],
  why: `The lecture describes the prostate of neutered dogs as small, hypoechoic, and homogeneous. Intact dogs have a moderately echogenic, homogeneous gland, and BPH makes it larger, hyperechoic, and symmetrical.`,
  wrong: { 1: `BPH enlarges the gland and makes it hyperechoic.`, 2: `Cysts appear as anechoic areas.`, 3: `Neoplasia enlarges the gland, and in neutered dogs an enlarged prostate is a concern.`, 4: `Prostatitis is listed with prostatic enlargement.` },
  flags: "None." };
// ---------------- THORAX ----------------
Q.t1 = { lec: THX, stem: `A 7-year-old DSH has open-mouth breathing and a heart murmur. On the lateral thoracic radiograph, thin radiopaque lines separate the lung lobes, the lobes are retracted from the thoracic wall with scalloped margins, and the cardiac silhouette and diaphragm are effaced. Which of the following is the most likely radiographic diagnosis?`,
  options: ["Pleural effusion", "Alveolar pneumonia", "Pneumothorax", "Diaphragmatic hernia", "Mediastinal mass"],
  why: `Widened interlobar fissure lines, leafing of retracted lobes, and border effacement with the heart and diaphragm are the lecture's signs of pleural effusion. In cats, heart failure (right and left sided) can cause hydrothorax.`,
  wrong: { 1: `An alveolar pattern does not create fissure lines or retract the lobes.`, 2: `Pneumothorax retracts lobes but with gas, not soft tissue, around them.`, 3: `Hernia shows abdominal contents in the thorax.`, 4: `A mass displaces structures and widens the mediastinum focally.` },
  flags: "None." };
Q.t2 = { lec: THX, stem: `An 8-year-old Yorkshire terrier has a chronic "goose-honk" cough. A single lateral thoracic radiograph shows a normal tracheal diameter. Which of the following is the most appropriate next imaging step?`,
  options: ["Inspiratory and expiratory views", "Repeat the same view", "VD view only", "Abdominal radiographs", "Oblique views of the cervical trachea"],
  why: `The thoracic trachea widens on inspiration and narrows on expiration in tracheal collapse, so the lecture recommends inspiratory and expiratory views when checking for collapse. One view can miss it.`,
  wrong: { 1: `Repeating the same phase can miss dynamic collapse.`, 2: `A VD view alone does not show tracheal diameter changes.`, 3: `Abdominal films do not image the trachea.`, 4: `Obliques are not the lecture's method.` },
  flags: "Goose-honk cough and breed are general knowledge." };
Q.t3 = { lec: THX, stem: `A 2-year-old neutered male Beagle from an endemic area has coughing and exercise intolerance. On the VD thoracic view there is a bulge at the 1:00-2:00 position, a reversed-D cardiac shape, and enlarged, tortuous pulmonary arteries with normal-sized veins. Which of the following is the most likely cause?`,
  options: ["Heartworm disease", "Patent ductus arteriosus", "Mitral valve disease", "Dilated cardiomyopathy", "Hypovolemia"],
  why: `A 1:00-2:00 bulge is main pulmonary artery enlargement, and a reversed D means right ventricular enlargement. Big arteries with normal veins point to heartworm, which the lecture lists for pulmonary hypertension, RV hypertrophy, and pulmonary artery enlargement.`,
  wrong: { 1: `PDA enlarges both arteries and veins (left-to-right shunt).`, 2: `Mitral disease causes left atrial and venous enlargement.`, 3: `DCM causes generalized cardiomegaly.`, 4: `Hypovolemia makes vessels and heart small.` },
  flags: "Endemic area is a general-knowledge case detail." };
Q.t4 = { lec: THX, stem: `A 3-year-old German Shepherd with regurgitation has a diffusely gas- and fluid-distended esophagus on thoracic radiographs. He now has a fever and a soft cough. Which of the following findings should you look for next on these radiographs?`,
  options: ["Aspiration pneumonia", "Pneumomediastinum", "Left atrial enlargement", "Tracheal collapse", "Pleural effusion"],
  why: `The megaesophagus slide reminds you to look for pneumonia from aspiration. Idiopathic megaesophagus is the most common cause, and others include myasthenia gravis, foreign body, and esophagitis.`,
  wrong: { 1: `Pneumomediastinum is linked to esophageal perforation, not megaesophagus alone.`, 2: `LAE causes cough through bronchial compression, not fever.`, 3: `Collapse causes a dry cough without fever.`, 4: `Effusion is not a listed megaesophagus complication.` },
  flags: "None." };
Q.t5 = { lec: THX, stem: `A healthy 5-month-old mixed-breed puppy has pre-anesthetic thoracic radiographs before a spay. On the VD view a triangular soft tissue opacity extends from the cranial mediastinum toward the left, cranial to the heart. Which of the following is the best interpretation?`,
  options: ["Normal thymus", "Cranial mediastinal mass", "Sternal lymphadenopathy", "Mediastinal fat", "Aortic arch dilation"],
  why: `The thymus is normally seen in young animals as the "sail sign" and may be seen up to 3 years of age. A healthy 5-month-old puppy fits a normal thymus.`,
  wrong: { 1: `A mass usually causes signs and displaces the trachea or heart.`, 2: `Sternal nodes sit ventrally on the lateral view.`, 3: `Fat is the most common cause of mediastinal widening, but the sail shape in a puppy is the thymus.`, 4: `Aortic arch dilation widens the cranial mediastinum in older animals or with SAS or PDA.` },
  flags: "None." };
// ---------------- ABDOMINAL RADS II ----------------
Q.a1 = { lec: ABD, stem: `A 9-year-old neutered male DSH has not passed feces for 6 days. On the lateral abdominal radiograph the colon is filled with hard feces, and its maximum diameter is 1.7 times the length of the L5 vertebral body. Which of the following is the best radiographic interpretation?`,
  options: ["Megacolon", "Constipation", "Normal colon", "Cecal inversion", "Colonic intussusception"],
  why: `The lecture uses the ratio of maximum colon diameter to L5 length: 1.28-1.48 suggests constipation, and above 1.48 suggests megacolon. A ratio of 1.7 exceeds that, and mechanical causes such as pelvic stenosis or masses still need to be ruled out.`,
  wrong: { 1: `Constipation fits a ratio of 1.28-1.48.`, 2: `A ratio of 1.7 is well above normal.`, 3: `Cecal inversion shows a soft tissue opacity without the cecal gas.`, 4: `Intussusception causes obstruction, not a diffusely fecal-distended colon.` },
  flags: "The slide reads 'a ratio 1.48 is suggestive of megacolon'; the greater-than symbol appears to be missing. Confirm the cutoff with faculty." };
Q.a2 = { lec: ABD, stem: `A 3-year-old male mixed-breed dog was hit by a car 18 hours ago. He is collapsed with a distended abdomen. Radiographs show loss of serosal detail in the caudal abdomen and retroperitoneal space, and a small, partially filled bladder. Which of the following is the most likely diagnosis?`,
  options: ["Urinary bladder rupture", "Inguinal hernia", "Normal, partially empty bladder", "Perineal hernia", "Emphysematous cystitis"],
  why: `Bladder rupture after trauma presents with collapse and abdominal distension, and radiographs show decreased serosal definition of the caudal abdomen and retroperitoneal space. The lecture notes that a partially filled bladder does not rule out rupture.`,
  wrong: { 1: `Inguinal hernia displaces the bladder ventrally.`, 2: `A small bladder with loss of serosal detail after trauma is not normal.`, 3: `Perineal hernia displaces the bladder caudally.`, 4: `Emphysematous cystitis shows gas in the bladder wall.` },
  flags: "None." };
Q.a3 = { lec: ABD, stem: `A 5-year-old German Shepherd that had a prophylactic gastropexy 2 years ago develops acute collapse, vomiting, and bloody diarrhea. Radiographs show severe, generalized gas distension of the small intestine. Which of the following is the most likely diagnosis?`,
  options: ["Mesenteric torsion", "Gastric dilatation-volvulus", "Enteritis", "Linear foreign body", "Functional ileus"],
  why: `Mesenteric torsion is torsion of the small intestine with occlusion of the cranial mesenteric artery. The lecture links it to GSDs and possibly to a prior gastropexy and calls it an emergency.`,
  wrong: { 1: `A gastropexy fixes the stomach, and GDV shows a displaced pylorus.`, 2: `Enteritis does not cause severe generalized gas distension.`, 3: `A linear FB causes plication.`, 4: `Functional ileus is less likely with this acute collapse and history.` },
  flags: "Bloody diarrhea is a general-knowledge detail." };
Q.a4 = { lec: ABD, stem: `A 7-year-old intact female mixed-breed dog had estrus 6 weeks ago and now has fever, anorexia, and abdominal distension. Radiographs show tubular, fluid-filled, soft tissue loops in the mid- and caudoventral abdomen, separating the bladder and colon. No fetal skeletons are visible. Which of the following is the most likely diagnosis?`,
  options: ["Pyometra", "Normal pregnancy", "Splenic torsion", "GIT foreign bodies", "Renomegaly"],
  why: `An enlarged, fluid-filled, tortuous uterus separates the bladder and colon. In an older intact female with fever, the lecture's abnormal progesterone response and infection lead to pyometra. Its differentials for an enlarged uterus include pregnancy before mineralization, hydrometra, and mucometra.`,
  wrong: { 1: `Pregnancy can look similar early, but fever and anorexia point to infection.`, 2: `Splenic torsion is not tubular loops.`, 3: `FBs cause plication or obstruction.`, 4: `Kidneys sit dorsally, not as tubular loops.` },
  flags: "Fetal skeletal mineralization timing is general knowledge; the slide shows the last two lecture poll answers." };
Q.a5 = { lec: ABD, stem: `A 10-year-old neutered male Scottish Terrier has stranguria. Radiographs show an enlarged, irregular prostate with mineralization, cranial displacement of the bladder, and new bone along the ventral bodies of the caudal lumbar vertebrae. Which of the following is the most likely diagnosis?`,
  options: ["Prostatic neoplasia", "Benign prostatic hyperplasia", "Paraprostatic cyst", "Normal Scottish Terrier prostate", "Prostatic atrophy"],
  why: `A neutered dog should have a small prostate, so enlargement is a concern. Mineralization and bony reaction along the ventral caudal lumbar vertebrae or pelvis point to neoplasia; prostatic carcinoma metastasizes there.`,
  wrong: { 1: `BPH is a disease of intact dogs and is not mineralized.`, 2: `A cyst shows eggshell mineralization, not vertebral new bone.`, 3: `Scotties can have a large normal gland, but not with vertebral reaction.`, 4: `Atrophy makes the gland small.` },
  flags: "None." };
// ---------------- BONE ----------------
Q.b1 = { lec: BONE, stem: `A 4-year-old dog living in Grenada has fever of unknown origin, mild weight loss, and lameness in several limbs. Radiographs show smooth, solid periosteal new bone along the diaphyses of several long bones, with little to no lysis. Which of the following is the most likely diagnosis?`,
  options: ["Hepatozoonosis", "Osteosarcoma", "Multiple myeloma", "Coccidioidomycosis", "Retained cartilaginous core"],
  why: `Hepatozoonosis is seen in the southeastern USA, Texas, and the Caribbean. It is commonly polyostotic with little to no lysis and a solid periosteal response, and causes fever of unknown origin, lameness, and mild weight loss.`,
  wrong: { 1: `Osteosarcoma is monostotic and aggressive.`, 2: `Myeloma is purely lytic with punched-out lesions.`, 3: `Coccidioidomycosis is metaphyseal and often has lung lesions.`, 4: `A retained cartilaginous core shows no periosteal response.` },
  flags: "None." };
Q.b2 = { lec: BONE, stem: `A 10-year-old dog has painful swelling of all four distal limbs. Radiographs show solid to columnar periosteal new bone that started along the lateral aspect of the 2nd and 5th digits and spread proximally. Which of the following is the most appropriate next diagnostic step?`,
  options: ["Thoracic radiographs", "Bone biopsy of a digit", "Joint fluid analysis", "Fungal serology", "Spinal radiographs"],
  why: `This is hypertrophic osteopathy, which typically begins on the 2nd and 5th digits and moves proximally. It most often develops in response to a thoracic mass, or an abdominal mass (especially urinary), so the next step is to look for the cause with thoracic radiographs.`,
  wrong: { 1: `Biopsying the periosteal reaction does not find the underlying mass.`, 2: `The joints are not the problem.`, 3: `Fungal disease is a different aggressive pattern.`, 4: `Spinal films do not search for the thoracic mass.` },
  flags: "None." };
Q.b3 = { lec: BONE, stem: `A 6-month-old Great Dane has a carpal valgus that developed after a fall 6 weeks ago. Initial radiographs looked normal. Recheck films show premature closure of the distal ulnar physis and a curved radius. Which of the following injuries most likely occurred?`,
  options: ["Salter-Harris type V", "Salter-Harris type I", "Salter-Harris type II", "Salter-Harris type III", "Salter-Harris type IV"],
  why: `Salter-Harris type V is a crush or impaction injury of the physis, classically the distal ulna. Initial films can look normal, and the injury causes asynchronous growth of the antebrachium.`,
  wrong: { 1: `Type I runs across the physis and is usually visible.`, 2: `Type II crosses the physis and metaphysis.`, 3: `Type III crosses the physis and epiphysis into the joint.`, 4: `Type IV crosses all three and is articular.` },
  flags: "Normal initial radiographs is general knowledge consistent with crush injury." };
Q.b4 = { lec: BONE, stem: `A dog's tibial fracture was plated 8 weeks ago. On the recheck orthogonal views a bridging callus crosses the cranial, caudal, and medial cortices, and the lateral cortex still shows a thin line. The implants are unchanged. Which of the following best describes the healing?`,
  options: ["Radiographically healed", "Delayed union", "Non-union", "No evidence of healing yet", "Implant failure"],
  why: `Using ABCDS, the lecture defines "radiographically healed" as a bridging callus on 3 of 4 cortices. The device is in proper position, compared with previous films.`,
  wrong: { 1: `Delayed union shows a persistent fracture line without bridging.`, 2: `Non-union shows sealed, sclerotic ends.`, 3: `Three bridged cortices show healing.`, 4: `The implants are unchanged.` },
  flags: "None." };
Q.b5 = { lec: BONE, stem: `An 11-year-old dog has back pain and hypercalcemia. Radiographs show multiple well-circumscribed, purely lytic "punched-out" lesions in several vertebrae and the pelvis, with no periosteal reaction, and a compression fracture of L2. Which of the following is the most likely diagnosis?`,
  options: ["Multiple myeloma", "Osteosarcoma", "Hepatozoonosis", "Multilobular tumor of bone", "Discospondylitis"],
  why: `Multiple myeloma is a B-cell round cell tumor of older dogs that is purely lytic with well-circumscribed, punched-out lesions, and it can cause vertebral compression fractures. The lecture warns that an old dog with a compression fracture has cancer until proven otherwise.`,
  wrong: { 1: `Osteosarcoma is mixed lytic and proliferative and usually monostotic.`, 2: `Hepatozoonosis is proliferative with little lysis.`, 3: `MLO has a popcorn appearance in the skull.`, 4: `Discospondylitis is not covered as a punched-out lytic pattern here.` },
  flags: "Hypercalcemia is a general-knowledge case detail; discospondylitis is mentioned only as a cause of bacteremia." };
// ---------------- JOINTS ----------------
Q.j1 = { lec: JNT, stem: `A 2-year-old overweight neutered male Maine Coon has an acute right hind lameness with no known trauma. VD and frog-legged VD pelvic views show a fracture line through the femoral capital physis. Which of the following best describes this injury?`,
  options: ["Salter-Harris I capital physeal fracture", "Legg-Calve-Perthes disease", "Hip dysplasia", "Femoral neck fracture through the metaphysis", "Coxofemoral luxation"],
  why: `Capital physeal fractures are Salter-Harris type I injuries seen more in cats than dogs, especially fat, neutered males, with Maine Coons 12 times more likely. They occur from 4-42 months, can be spontaneous, and may be bilateral; VD and frog-legged VD views are used.`,
  wrong: { 1: `LCP is a disease of young toy-breed dogs.`, 2: `Feline hip dysplasia changes the craniodorsal acetabulum.`, 3: `The line runs through the physis, not the metaphysis.`, 4: `Luxation displaces the head from the acetabulum without a physeal line.` },
  flags: "None." };
Q.j2 = { lec: JNT, stem: `A 6-year-old Labrador used for agility has a forelimb lameness. A shoulder radiograph shows mineralization cranial to the greater tubercle of the humerus. Which of the following is the most likely diagnosis?`,
  options: ["Supraspinatus tendinopathy", "Bicipital tenosynovitis", "Shoulder OCD", "Medial shoulder instability", "Iliopsoas strain"],
  why: `Supraspinatus tendinopathy is similar to bicipital tenosynovitis, but its mineralization lies cranial to the greater tubercle. Bicipital tenosynovitis shows sclerosis and osteophytes of the intertubercular groove on a skyline view.`,
  wrong: { 1: `Bicipital changes are in the intertubercular groove.`, 2: `OCD affects the humeral head joint surface.`, 3: `Instability is not a mineralization pattern here.`, 4: `The iliopsoas inserts on the lesser trochanter of the femur.` },
  flags: "None." };
Q.j3 = { lec: JNT, stem: `A 5-year-old Rottweiler has acute right hind lameness. Stifle radiographs show compression of the infrapatellar fat pad and distal displacement of the popliteal sesamoid bone. No osteophytes are seen. Which of the following is the most likely diagnosis?`,
  options: ["Cranial cruciate rupture", "Patellar luxation", "Stifle OCD", "Septic arthritis of the stifle", "Calcanean tendon rupture"],
  why: `Radiographic signs of cranial cruciate disease include joint effusion (compressed infrapatellar fat pad), cranial drawer, an avulsion fragment, and distal deviation of the popliteal sesamoid. Osteophytes appear with chronicity, from about 2 weeks after onset. Diagnosis is made on physical exam.`,
  wrong: { 1: `Patellar luxation is not covered as a sesamoid sign.`, 2: `OCD shows a subchondral defect.`, 3: `Septic arthritis causes erosions.`, 4: `The calcanean tendon is at the hock.` },
  flags: "Patellar luxation and stifle OCD are general-knowledge distractors." };
Q.j4 = { lec: JNT, stem: `A 4-year-old dog had a bite wound over the left carpus 2 weeks ago and is now non-weight-bearing with a swollen, hot carpus. Radiographs show soft tissue swelling and erosion of the articular bones. Which of the following is the most important diagnostic step?`,
  options: ["Joint fluid cytology", "Chest radiographs", "Tick-borne disease panel", "Recheck in 3-6 months", "Bone biopsy"],
  why: `Monoarticular septic arthritis often follows a penetrating wound. Radiographs show swelling and erosive changes, and the lecture emphasizes "NEED JOINT CYTOLOGY."`,
  wrong: { 1: `Chest films stage neoplasia, not septic arthritis.`, 2: `Tick-borne testing fits polyarthropathy.`, 3: `Waiting delays treatment of an infected joint.`, 4: `Biopsy is for aggressive bone lesions.` },
  flags: "None." };
Q.j5 = { lec: JNT, stem: `A 7-year-old Bernese Mountain Dog has a progressive left elbow lameness. Radiographs show soft tissue swelling within the joint and multiple punctate lytic lesions in the humerus, radius, and ulna around that single elbow. Other joints are normal. Which of the following is the most likely diagnosis?`,
  options: ["Histiocytic sarcoma", "Elbow dysplasia", "Immune-mediated polyarthropathy", "Osteosarcoma", "Degenerative joint disease"],
  why: `Joint neoplasia arises from the synovium and is polyostotic around one joint, with soft tissue swelling and punctate, cyst-like periarticular lysis. Histiocytic sarcoma is listed for Bernese Mountain Dogs and Rottweilers.`,
  wrong: { 1: `Dysplasia appears young and is developmental.`, 2: `IMPA involves many joints.`, 3: `Osteosarcoma is monostotic and metaphyseal.`, 4: `DJD is slow and degenerative, not lytic.` },
  flags: "None." };

// Lecture rotation so no two adjacent questions share a lecture
const order = [
  "s1","t1","c1","b1","w1","a1","u1","j1",
  "t2","s2","b2","c2","a2","w2","j2","u2",
  "c3","w3","s3","u3","t3","j3","a3","b3",
  "w4","c4","u4","s4","j4","t4","b4","a4",
  "u5","b5","a5","j5","c5","s5","w5","t5",
];
const pos = [2,0,3,1,4, 1,4,0,3,2, 3,2,4,0,1, 4,1,2,0,3, 0,3,1,4,2, 2,4,3,1,0, 1,0,4,2,3, 3,2,0,4,1];
const qs = order.map((k, i) => {
  const q = Q[k], p = pos[i];
  const idx = [1, 2, 3, 4]; idx.splice(p, 0, 0); // idx[newPos] = original index
  const options = idx.map((o) => q.options[o]);
  const wrong = {};
  idx.forEach((o, n) => { if (o !== 0) wrong[n] = q.wrong[o]; });
  return { lec: q.lec, stem: q.stem, options, correct: p, why: q.why, wrong, flags: q.flags, key: k };
});
module.exports = { SURG, CBL, WND, US, THX, ABD, BONE, JNT, qs };
