// Week 4 Exam Mode: 40 questions, written correct-first, then placed
const { MORPH, IMMOD, IMD, TRANS, ANEM, VBDI, VBDSA, CBL } = require("./lec");
const Q = {};
// ---------- MORPHOLOGIC DIAGNOSIS ----------
Q.m1 = { lec: MORPH, stem: `A dog has nine raised, red skin nodules, 1-4 cm across, that developed over about 10 days. Fine-needle aspirates show a mix of neutrophils and macrophages. Which exudate term belongs in the morphologic diagnosis?`,
  options: ["Pyogranulomatous", "Granulomatous", "Suppurative", "Lymphoplasmacytic", "Fibrinous"],
  why: `Neutrophils plus macrophages make the exudate pyogranulomatous. The lecture's answer to this exact poll is "moderate, subacute, multifocal, pyogranulomatous dermatitis."`,
  wrong: { 1: `Granulomatous is macrophage-dominated, without the neutrophils.`, 2: `Suppurative is neutrophils alone.`, 3: `Lymphoplasmacytic is lymphocytes and plasma cells.`, 4: `Fibrin is a yellow, stringy protein exudate, not cells.` },
  flags: "None." };
Q.m2 = { lec: MORPH, stem: `A 9-year-old dog's kidney contains a large, pale, bulging tumor mass. Histology confirms neoplastic lymphocytes. Which of the following is the best morphologic diagnosis?`,
  options: ["Renal lymphoma", "Severe, chronic, diffuse, lymphoplasmacytic nephritis", "Severe, chronic, focal nephritis", "Lymphocytic nephritis, multifocal", "Lymphoid hyperplasia, renal"],
  why: `Neoplasia is the exception to the usual format: the morphologic diagnosis is the tissue plus the neoplasm, benign or malignant. Grading and staging carry the extra information. The lecture's examples are renal lymphoma and splenic hemangiosarcoma.`,
  wrong: { 1: `Inflammatory terms describe an infiltrate, not a tumor.`, 2: `Nephritis means inflammation, not neoplasia.`, 3: `Neoplastic lymphocytes are not an inflammatory lesion.`, 4: `Hyperplasia is not neoplasia.` },
  flags: "Hyperplasia is a general-knowledge distractor." };
Q.m3 = { lec: MORPH, stem: `A goat with acute neurologic signs dies. At necropsy, a single large region of meninges over one cerebral hemisphere is thickened by creamy yellow pus; the rest of the meninges are normal. Which distribution term fits?`,
  options: ["Locally extensive", "Focal", "Multifocal", "Diffuse, all meninges", "Segmental"],
  why: `One large, continuous area of involvement is locally extensive. The lecture's goat example is severe, acute, locally extensive, suppurative meningitis.`,
  wrong: { 1: `Focal is a single small lesion.`, 2: `Multifocal is many separate lesions.`, 3: `Diffuse would involve all of the meninges.`, 4: `Segmental is not one of the lecture's four distribution terms.` },
  flags: "Segmental is a general-knowledge distractor." };
Q.m4 = { lec: MORPH, stem: `A cow fed poor-quality feed has vitamin E/selenium deficiency. Large, pale, streaked areas of skeletal muscle are found in one hindlimb group at necropsy, and histology shows recent coagulative necrosis without inflammation. Which morphologic diagnosis is best?`,
  options: ["Severe, acute, locally extensive, coagulative muscle necrosis", "Severe, acute, locally extensive, suppurative myositis", "Nutritional myopathy", "Severe, chronic, locally extensive, granulomatous skeletal myositis", "Vitamin E/selenium deficiency myositis"],
  why: `Morphologic diagnoses are not just for exudates. Cell injury is described by severity, timeframe, distribution, and process in the tissue, and the timeframe may come from the history. The lecture's example is severe, acute, locally extensive, coagulative skeletal muscle necrosis.`,
  wrong: { 1: `There is no inflammation, so "-itis" does not apply.`, 2: `That is a disease name, not a morphologic description.`, 3: `There is no granulomatous inflammation or chronicity.`, 4: `Naming the cause makes it an etiologic diagnosis.` },
  flags: "None." };
Q.m5 = { lec: MORPH, stem: `A dog's spleen contains many separate, firm, tan nodules scattered throughout. Histology shows macrophages walling off the inciting cause, with fibrosis indicating a process of weeks. Most of the spleen is affected. Which morphologic diagnosis is best?`,
  options: ["Severe, chronic, multifocal, granulomatous splenitis", "Severe, acute, multifocal, suppurative splenitis", "Severe, subacute, diffuse, pyogranulomatous splenitis", "Mild, chronic, focal, granulomatous splenitis", "Splenic granulomas"],
  why: `Macrophages walling off a cause is granulomatous inflammation, separate nodules are multifocal, weeks of change is chronic, and wide involvement is severe. This matches the lecture's dog spleen example.`,
  wrong: { 1: `Suppurative means neutrophils and acute disease.`, 2: `Separate nodules are multifocal, not diffuse, and macrophages alone make it granulomatous.`, 3: `Many nodules are not focal or mild.`, 4: `This lacks severity, duration, distribution, and the "-itis" format.` },
  flags: "None." };
// ---------- IMMUNOMODULATION ----------
Q.i1 = { lec: IMMOD, stem: `A 9-year-old Labrador on cyclosporine for perianal fistulas develops osteoarthritis pain. The owner asks for a pain drug that will not add more immunosuppression. Which is most appropriate?`,
  options: ["Carprofen", "Prednisone", "Azathioprine", "Mycophenolate", "Higher cyclosporine dose"],
  why: `NSAIDs such as carprofen are anti-inflammatory but not immunosuppressive. The lecture lists carprofen for canine osteoarthritis and post-operative pain. Combining an NSAID with prednisone should be avoided.`,
  wrong: { 1: `Prednisone adds immunosuppression and should not be combined with an NSAID.`, 2: `Azathioprine is immunosuppressive and not used for anti-inflammatory effect.`, 3: `Mycophenolate is also purely immunosuppressive.`, 4: `More cyclosporine increases immunosuppression and does not treat arthritis.` },
  flags: "NSAID-steroid caution is general knowledge." };
Q.i2 = { lec: IMMOD, stem: `A dog has been on prednisone at 2 mg/kg/day for 5 months for immune-mediated thrombocytopenia and is in remission. The owner wants to stop the drug tomorrow because of panting and polyuria. Which is the most appropriate advice?`,
  options: ["Taper gradually", "Stop tomorrow", "Switch to dexamethasone", "Double for 1 week, then stop", "Add an NSAID and stop"],
  why: `The lecture says to taper immunosuppressive drugs gradually and never stop them abruptly. Weaning is about 25% every 2-4 weeks. Panting and PU/PD are expected side effects.`,
  wrong: { 1: `Stopping abruptly risks adrenal problems and relapse.`, 2: `Switching steroids does not remove the need to taper.`, 3: `Raising the dose adds side effects and still ends abruptly.`, 4: `NSAIDs with steroids risk GI ulceration and do not replace a taper.` },
  flags: "Adrenal suppression rationale is general knowledge." };
Q.i3 = { lec: IMMOD, stem: `An 8-year-old dog with suspected IMHA is admitted at 11 pm, too nauseous to take oral medication. Which glucocorticoid and route is most appropriate to start immunosuppression in hospital?`,
  options: ["Dexamethasone sodium phosphate IV", "Prednisone PO", "Methylprednisolone acetate IM, single dose", "Hydrocortisone topical", "Budesonide PO"],
  why: `The lecture's in-hospital plan is IV dexamethasone SP 0.2-0.4 mg/kg q24h until the patient is eating, then oral prednisone or prednisolone at 2-4 mg/kg/day at home.`,
  wrong: { 1: `Oral prednisone is the at-home drug once the dog is eating.`, 2: `A depot injection cannot be adjusted and is not the lecture's choice.`, 3: `Topical steroids do not suppress systemic immunity.`, 4: `Oral budesonide is not used, and the dog cannot take oral meds.` },
  flags: "Methylprednisolone acetate and budesonide are general-knowledge distractors." };
Q.i4 = { lec: IMMOD, stem: `A 10-year-old Scottish Terrier has a urothelial (transitional cell) carcinoma of the bladder trigone. The oncologist adds an NSAID to the plan for its off-label anticancer effect. Which NSAID is this?`,
  options: ["Piroxicam", "Carprofen", "Phenylbutazone", "Flunixin meglumine", "Aspirin"],
  why: `In the lecture's NSAID table, piroxicam is used off label for urothelial cell carcinoma (TCC) for its anti-inflammatory effect.`,
  wrong: { 1: `Carprofen is listed for canine osteoarthritis and post-op pain.`, 2: `Phenylbutazone is the equine NSAID.`, 3: `Flunixin is used in production animals and horses.`, 4: `Aspirin is listed as an antiplatelet option for IMHA thromboprophylaxis.` },
  flags: "None." };
Q.i5 = { lec: IMMOD, stem: `A dog with severe immune-mediated thrombocytopenia (platelets 3,000/µL) has started prednisone. The clinician wants an adjunctive drug that speeds platelet recovery. Which drug from the lecture fits?`,
  options: ["Vincristine", "Carprofen", "Doxycycline", "Clopidogrel antiplatelet", "Oclacitinib"],
  why: `The IMTP treatment slide lists vincristine and IVIg as adjunctive treatments with immunosuppression. The Immunomodulation lecture asks students to explain what kind of drug vincristine is and how it modulates immunity.`,
  wrong: { 1: `NSAIDs impair platelet function and are not used.`, 2: `Doxycycline treats tick-borne triggers, not the immune destruction.`, 3: `Clopidogrel is an antiplatelet drug and would worsen bleeding.`, 4: `Oclacitinib targets itch in allergic skin disease.` },
  flags: "Mechanisms of vincristine (platelet release) and oclacitinib are general knowledge; the slide poses them as questions." };
// ---------- IMMUNE-MEDIATED DISEASES ----------
Q.d1 = { lec: IMD, stem: `A dog with IMHA was weaned from prednisone 2 mg/kg/day to 0.5 mg/kg/day over 4 months. Her PCV, stable at 40%, has now dropped to 28% with new spherocytes. Which is the most appropriate change?`,
  options: ["Back to last dose, slower wean", "Stop prednisone", "Restart at 4 mg/kg/day for life", "Switch to an NSAID", "Euthanasia"],
  why: `All IMDs carry a 10-25% relapse risk during the wean or later. If relapse occurs, the lecture says you can usually go back up to the last effective dose and slow the wean.`,
  wrong: { 1: `Stopping during an active relapse removes treatment.`, 2: `Lifelong high doses are not needed and add side effects.`, 3: `NSAIDs are not immunosuppressive.`, 4: `Relapse is common and usually treatable.` },
  flags: "None." };
Q.d2 = { lec: IMD, stem: `An owner of a dog on immunosuppressive prednisone calls to report one of the following. Which sign means the dog should be seen as an emergency?`,
  options: ["Black, tarry stools", "Increased thirst and urination", "Increased appetite", "Panting at rest", "Mild muscle loss over the head"],
  why: `The lecture's whiteboard sorts prednisone side effects. Expected: PU/PD, polyphagia, muscle wasting. Call the vet: early infection signs and weight loss. Go to the ER: melena, lethargy, pale membranes, or not eating or drinking.`,
  wrong: { 1: `PU/PD is an expected side effect.`, 2: `Polyphagia is expected.`, 3: `Panting is an expected, iatrogenic Cushing's-like effect.`, 4: `Muscle wasting is expected.` },
  flags: "Panting is listed in the immunomodulation case rather than the side effect slide." };
Q.d3 = { lec: IMD, stem: `A dog with primary IMPA relapses each time prednisone falls below 1 mg/kg/day, and she has developed marked muscle wasting and a recurrent UTI. Which is the most appropriate next step?`,
  options: ["Add mycophenolate", "Increase prednisone to 4 mg/kg/day", "Add carprofen", "Stop all treatment", "Add doxycycline long term"],
  why: `Secondary immunosuppressants (cyclosporine, mycophenolate, azathioprine, IVIG) are added when prednisone side effects are severe, when a patient cannot be weaned because of relapse, or when concurrent disease makes prednisone a poor choice. This dog has the first two.`,
  wrong: { 1: `Higher prednisone worsens the side effects.`, 2: `NSAIDs do not control immune disease.`, 3: `Stopping leads to relapse.`, 4: `There is no infectious trigger identified for primary IMPA.` },
  flags: "None." };
Q.d4 = { lec: IMD, stem: `A dog recovering from IMHA is due for vaccines. The owner asks whether all vaccines should be skipped forever. Which statement best reflects the lecture?`,
  options: ["Follow rabies law; others case by case", "Never vaccinate again", "Vaccinate with everything immediately", "Vaccinate only for Lyme", "Vaccinate only during prednisone treatment"],
  why: `The lecture calls vaccination after IMD controversial. Veterinary practice usually uses a case-by-case risk assessment, but rabies vaccination laws protect public health and come first. Parvovirus risk also argues for vaccinating.`,
  wrong: { 1: `Skipping all vaccines ignores rabies laws and parvovirus risk.`, 2: `Blanket vaccination ignores relapse concerns.`, 3: `Lyme vaccination is not singled out.`, 4: `Immunosuppression reduces vaccine response.` },
  flags: "Reduced response during immunosuppression is general knowledge." };
Q.d5 = { lec: IMD, stem: `A dog treated with trimethoprim-sulfa for 3 weeks has fever and a neutrophil count of 400/µL. No infection focus is found, and infectious disease tests are negative. Which is the most appropriate first step?`,
  options: ["Stop the sulfa drug", "Start prednisone", "Bone marrow transplant", "Add a second sulfa drug", "Check for cyclic neutropenia genes"],
  why: `The lecture lists drugs, including sulfas (TMS), chemotherapy, and estrogens, as causes of decreased neutrophil production, and also notes immune-mediated destruction. Removing the drug trigger comes first, as with all associative IMDs.`,
  wrong: { 1: `Immunosuppression without removing the trigger is premature.`, 2: `Transplant is not a veterinary option here.`, 3: `More sulfa would worsen it.`, 4: `Cyclic neutropenia is genetic; a drug history comes first.` },
  flags: "None." };
// ---------- TRANSFUSION ----------
Q.t1 = { lec: TRANS, stem: `A technician sets up a pRBC transfusion and plans to run it through the same line as the patient's lactated Ringer's solution. Which fluid should be used with the blood instead?`,
  options: ["0.9% NaCl", "Lactated Ringer's", "5% dextrose in water", "0.45% NaCl", "Plasma-Lyte with calcium"],
  why: `Blood must not be mixed with LRS or hypotonic fluids: the calcium in LRS can cause clotting, and hypotonic fluids cause lysis. Use 0.9% NaCl, and do not give other medications through the transfusion line.`,
  wrong: { 1: `LRS contains calcium.`, 2: `D5W is hypotonic and lyses red cells.`, 3: `Half-strength saline is hypotonic.`, 4: `Calcium-containing fluids risk clotting.` },
  flags: "D5W and 0.45% NaCl are general examples of hypotonic fluids." };
Q.t2 = { lec: TRANS, stem: `A dog received a pRBC transfusion 9 days ago with no immediate problems. It is now anorexic and icteric, and the PCV has fallen faster than expected. Which reaction is most likely?`,
  options: ["Delayed hemolytic reaction", "Acute hemolytic reaction", "Allergic (type I) reaction", "Transfusion-associated circulatory overload", "Febrile non-hemolytic reaction"],
  why: `Delayed immunologic reactions cause extravascular hemolysis 2-21 days later, with icterus and anorexia. Acute hemolytic reactions are type II hypersensitivity with fever and tachycardia during or soon after the transfusion.`,
  wrong: { 1: `Acute hemolysis occurs during or right after the transfusion.`, 2: `Type I reactions cause urticaria, vomiting, and dyspnea early.`, 3: `TACO causes volume overload and respiratory signs during the transfusion.`, 4: `Febrile reactions are early and do not cause icterus.` },
  flags: "None." };
Q.t3 = { lec: TRANS, stem: `An equine hospital needs a blood donor for a mare with severe hemorrhage. Which donor is most appropriate?`,
  options: ["Untransfused Standardbred gelding", "A broodmare with several foals", "A gelding transfused last year", "Any healthy horse with a normal PCV", "The mare's own foal"],
  why: `The best equine donors lack the Aa, Ae, Ca, and Qa factors. Standardbred, Quarter Horse, and Morgan geldings that have never been transfused and have a normal PCV are preferred. A crossmatch is recommended for a first transfusion and required for a second.`,
  wrong: { 1: `Mares that have foaled may have been sensitized to red cell antigens.`, 2: `A previously transfused horse may have alloantibodies.`, 3: `Horses have about 400,000 blood types and no universal donor.`, 4: `A foal is too small to donate safely.` },
  flags: "Sensitization in multiparous mares is general knowledge." };
Q.t4 = { lec: TRANS, stem: `A dairy cow has melena and pale membranes, and her PCV has fallen from 30% to 12%. Rumen and abomasal findings suggest an abomasal ulcer, with no signs of peritonitis. Which ulcer type is most likely to need a blood transfusion?`,
  options: ["Type II", "Type I", "Type III", "Type IV", "Type V"],
  why: `A type II ulcer is non-perforating but erodes a major blood vessel, causing significant bleeding into the abomasum and feces. Types III-V perforate and cause peritonitis; type I is an erosion with minimal bleeding.`,
  wrong: { 1: `Type I bleeds minimally.`, 2: `Type III perforates with local peritonitis.`, 3: `Type IV causes diffuse peritonitis.`, 4: `Type V adds omental bursitis.` },
  flags: "None." };
Q.t5 = { lec: TRANS, stem: `Before hanging a refrigerated unit of canine whole blood, the technician notices the bag contents have turned brown. Which is the most appropriate action?`,
  options: ["Discard the unit", "Warm the unit and use it", "Filter it more carefully", "Dilute it with LRS", "Give it more slowly"],
  why: `A brown discoloration means bacterial contamination, so the unit must not be used. Also check the label for species and blood type. Warming is usually unnecessary unless a massive transfusion is given.`,
  wrong: { 1: `Warming can increase bacterial growth.`, 2: `Filters do not remove contamination.`, 3: `LRS should never be mixed with blood.`, 4: `A contaminated unit is unsafe at any rate.` },
  flags: "None." };
// ---------- ANEMIA AND THROMBOCYTOPENIA ----------
Q.a1 = { lec: ANEM, stem: `On a dog's blood smear, the clinician counts an average of 4 platelets per high-power field in the monolayer. Which range best estimates the platelet count?`,
  options: ["40,000-60,000/µL", "4,000-6,000/µL", "400,000-600,000/µL", "100,000-150,000/µL", "200,000-300,000/µL"],
  why: `Platelets per HPF in the monolayer times 10,000-15,000 estimates platelets/µL, so 4 per HPF is about 40,000-60,000/µL. This is how Sparkles' 4-5 per HPF matched her count of 55,000.`,
  wrong: { 1: `This multiplies by 1,000 instead of 10,000-15,000.`, 2: `This multiplies by 100,000.`, 3: `This would need 10-15 per HPF.`, 4: `This would need about 20 per HPF.` },
  flags: "None." };
Q.a2 = { lec: ANEM, stem: `A dog with immune-mediated thrombocytopenia (platelets 5,000/µL) is hospitalized. Which order should be in the treatment sheet?`,
  options: ["No jugular venipuncture", "Jugular catheter placement", "Cystocentesis for culture", "Nasoesophageal feeding tube", "Daily IM injections"],
  why: `For IMTP the lecture lists no jugular sticks, no nasally placed feeding tubes, and no cystocentesis. Fatal bleeds into the lungs, brain, or GI tract can occur until the platelet count is above 40,000.`,
  wrong: { 1: `Jugular access risks uncontrolled bleeding.`, 2: `Cystocentesis is listed as an avoid.`, 3: `Nasal tubes are listed as an avoid.`, 4: `IM injections can cause hematomas (general knowledge).` },
  flags: "IM injection caution is general knowledge." };
Q.a3 = { lec: ANEM, stem: `A collapsed dog with a PCV of 19% has free abdominal fluid on POCUS. Which is the most appropriate way to confirm that the fluid is hemorrhage?`,
  options: ["Tap it, check clotting, compare PCV", "Assume it is blood and transfuse immediately", "Abdominal radiographs", "Coombs test", "Bone marrow aspirate"],
  why: `If you see fluid, tap it into a non-anticoagulant tube. Non-clotting fluid means hemorrhagic effusion, and its PCV is compared with the peripheral PCV.`,
  wrong: { 1: `Transfusing without confirming the cause skips the diagnosis.`, 2: `Radiographs show fluid but not its type.`, 3: `Coombs tests for IMHA.`, 4: `Marrow testing is for non-regenerative cytopenias.` },
  flags: "None." };
Q.a4 = { lec: ANEM, stem: `A cat develops acute hemolytic anemia a few days after the owner shared a garlic-and-onion pasta sauce with it. Which test best supports the cause?`,
  options: ["A careful history", "Coombs test", "Bone marrow aspirate", "FeLV test", "Abdominal ultrasound"],
  why: `For oxidative or toxic hemolysis (metals, onions, garlic, hypophosphatemia), the lecture says the "test" is the history.`,
  wrong: { 1: `Coombs supports IMHA.`, 2: `Marrow is for non-regenerative disease.`, 3: `FeLV causes decreased production.`, 4: `Imaging looks for triggers and masses.` },
  flags: "None." };
Q.a5 = { lec: ANEM, stem: `A dog with chronic intermittent melena has a microcytic, hypochromic anemia with few reticulocytes. Which anemia category does this belong to?`,
  options: ["Decreased production", "Acute whole blood loss", "Increased destruction", "Hemolysis", "Pre-regenerative anemia"],
  why: `The lecture lists iron deficiency from chronic GI bleeding under decreased production: the marrow cannot make red cells without iron.`,
  wrong: { 1: `Acute loss is regenerative after 3-4 days.`, 2: `Destruction implies hemolysis.`, 3: `Hemolysis does not cause iron deficiency.`, 4: `Pre-regenerative anemia applies only to the first few days after acute loss.` },
  flags: "Microcytic, hypochromic indices with iron deficiency are general knowledge." };
// ---------- INTRO VECTOR-BORNE ----------
Q.v1 = { lec: VBDI, stem: `A family finds an attached Dermacentor tick on their dog after a hike. They ask how quickly it must be removed to prevent Rocky Mountain spotted fever. Which answer is best?`,
  options: ["Within 4-6 hours", "Within 24 hours", "Within 3 days", "Within 1 week", "Timing does not matter"],
  why: `R. rickettsii transmission takes at least 4-6 hours of attachment, so ticks should be checked and removed promptly. Lyme transmission takes at least 24 hours. There is no licensed RMSF vaccine for dogs.`,
  wrong: { 1: `24 hours is the Lyme figure.`, 2: `Three days is too late.`, 3: `One week is far too late.`, 4: `Prompt removal prevents transmission.` },
  flags: "None." };
Q.v2 = { lec: VBDI, stem: `In communities on the Arizona-Mexico border, RMSF in people is frequent and occurs year-round. Free-roaming dogs carry many brown dog ticks. Which control measure from the lecture targets the key reservoir?`,
  options: ["Acaricide collars on community dogs", "Mosquito spraying", "Culling deer", "Vaccinating dogs against RMSF", "Treating exposed people with doxycycline early"],
  why: `Where the brown dog tick is the vector, dogs act as reservoir hosts. The lecture's controls were long-acting tick collars on community dogs, monthly yard acaricides, spay/neuter, confinement, and tick monitoring, which cut tick numbers significantly.`,
  wrong: { 1: `Mosquitoes do not transmit RMSF.`, 2: `Deer matter for Lyme tick feeding.`, 3: `There is no licensed canine RMSF vaccine.`, 4: `Treating people does not reduce ticks.` },
  flags: "None." };
Q.v3 = { lec: VBDI, stem: `A dog has fever and thrombocytopenia 3 days after tick exposure, and a single serology test is negative. Which test is most likely to confirm infection now?`,
  options: ["PCR on whole blood", "Repeat serology tomorrow", "Western blot", "Fecal flotation", "Urine culture"],
  why: `Molecular tests such as PCR perform better in the acute phase. Antibodies take about 2 weeks to develop, so early serology can be falsely negative.`,
  wrong: { 1: `Antibodies will not appear in one day.`, 2: `Western blot is still antibody-based.`, 3: `Fecal testing does not detect these agents.`, 4: `Culture is not the method for these organisms.` },
  flags: "None." };
Q.v4 = { lec: VBDI, stem: `A dog in Texas has heart disease, and Trypanosoma cruzi is confirmed. Which vector transmits this agent?`,
  options: ["Triatomine (kissing) bugs", "Ixodes and Dermacentor ticks", "Mosquitoes", "Fleas", "Sand flies"],
  why: `Chagas disease (American trypanosomiasis) is spread by triatomine bugs, and also through contaminated food or water and blood transfusion. No canine-to-human transmission has been reported.`,
  wrong: { 1: `Ixodes ticks transmit Lyme disease.`, 2: `Mosquitoes transmit WNV and heartworm.`, 3: `Fleas transmit Bartonella and others.`, 4: `Sand flies are linked to Leishmania.` },
  flags: "Sand fly-Leishmania link is general knowledge." };
Q.v5 = { lec: VBDI, stem: `A client in Grenada asks whether heartworm preventive can be stopped during the "cooler" months. Which advice fits the lecture?`,
  options: ["Year-round macrocyclic lactone", "Seasonal preventive only", "Test only, no preventive", "Preventive only for indoor dogs", "Ivermectin once a year"],
  why: `In endemic tropical areas, heartworm transmission is year-round, so dogs need a year-round macrocyclic lactone. Outdoor animals are at higher risk, and prevention is also recommended for cats in endemic areas.`,
  wrong: { 1: `Seasonal transmission applies to temperate regions.`, 2: `Testing without prevention allows infection.`, 3: `Outdoor dogs are at higher risk.`, 4: `Annual dosing does not protect year-round.` },
  flags: "None." };
// ---------- VECTOR-BORNE SMALL ANIMAL ----------
Q.s1 = { lec: VBDSA, stem: `A 3-year-old hunting dog in the southeastern USA has fever, weight loss, a stiff gait, and periosteal proliferation on long bones. Hepatozoon americanum is confirmed. How did the dog most likely become infected?`,
  options: ["Ingesting an infected Gulf Coast tick", "Bite of a brown dog tick", "Mosquito bite", "Flea dirt in a wound", "Bite wound from an infected fighting dog"],
  why: `H. americanum is transmitted by ingesting nymphal or adult Gulf Coast ticks (Amblyomma maculatum), or by eating a parasitized animal such as a rabbit. Coyotes are a reservoir. H. canis is spread by ingesting brown dog ticks.`,
  wrong: { 1: `Hepatozoon is ingested, not transmitted by a tick bite.`, 2: `Mosquitoes are not vectors.`, 3: `Flea dirt transmits Bartonella.`, 4: `Bites spread Babesia gibsoni.` },
  flags: "None." };
Q.s2 = { lec: VBDSA, stem: `A dog in the Pacific Northwest develops fever, vomiting, bloody diarrhea, and lymphadenopathy 7 days after eating raw salmon. Neorickettsia helminthoeca is suspected. Which treatment combination addresses both organisms involved?`,
  options: ["Doxycycline and fenbendazole", "Doxycycline alone", "Fenbendazole alone", "Imidocarb and atropine", "Amoxicillin and metronidazole"],
  why: `Salmon poisoning is caused by N. helminthoeca carried in a fluke (Nanophyetus salmincola). Specific therapy targets both: doxycycline for the rickettsia and an anthelmintic for the fluke, with hospitalization and supportive care. Untreated, it is more than 90% fatal.`,
  wrong: { 1: `Doxycycline leaves the fluke untreated.`, 2: `Fenbendazole leaves the bacteria untreated.`, 3: `Imidocarb treats Babesia.`, 4: `These do not target Neorickettsia or the fluke.` },
  flags: "The slide lists fenbendazole; praziquantel is the commonly cited flukicide. Confirm with faculty." };
Q.s3 = { lec: VBDSA, stem: `A dog in Minnesota has acute fever, lethargy, and lameness in several joints. The blood smear shows inclusions (morulae) inside neutrophils. Which agent is most likely?`,
  options: ["Anaplasma phagocytophilum", "Ehrlichia canis", "Anaplasma platys", "Babesia canis", "Bartonella vinsonii subsp. berkhoffii"],
  why: `A. phagocytophilum (granulocytic ehrlichiosis) causes acute polyarthritis, fever, lethargy, and inappetence, and is found in the northeastern USA, California, Wisconsin, and Minnesota. Morulae may be seen in neutrophils, and co-infection with Borrelia is common.`,
  wrong: { 1: `E. canis infects monocytes.`, 2: `A. platys infects platelets.`, 3: `Babesia infects red cells.`, 4: `Bartonella invades erythrocytes and endothelial cells.` },
  flags: "A. platys platelet tropism is general knowledge." };
Q.s4 = { lec: VBDSA, stem: `A dog with fever, petechiae, and scleral injection in July has an RMSF IgM titer of 1:32 and a modest IgG titer. Which interpretation fits the lecture?`,
  options: ["Recent exposure", "Exposure several years ago", "Vaccine response", "Lyme cross-reaction", "No exposure"],
  why: `A positive IgM titer (above 1:8) indicates a more recent exposure. A high IgG titer (above 1:1024) suggests exposure within the last tick season. RMSF is seasonal (April-September) and treated with doxycycline.`,
  wrong: { 1: `IgM points to recent, not remote, exposure.`, 2: `There is no canine RMSF vaccine.`, 3: `Lyme does not cross-react with Rickettsia serology.`, 4: `A positive IgM shows exposure.` },
  flags: "Lyme cross-reactivity statement is general knowledge." };
Q.s5 = { lec: VBDSA, stem: `A cat owner is diagnosed with cat scratch disease. The cat is healthy but has fleas. Which recommendation best reduces the risk of further Bartonella transmission?`,
  options: ["Year-round flea prevention", "Euthanize the cat", "Treat the cat with doxycycline only", "Seasonal tick prevention", "Vaccinate the cat"],
  why: `Bartonella henselae spreads by bites and scratches and survives about 9 days in flea dirt, which is why the lecture recommends year-round flea prevention.`,
  wrong: { 1: `Euthanasia is not indicated.`, 2: `Treating without flea control allows reinfection.`, 3: `Fleas, not ticks, are the main cat vector.`, 4: `There is no Bartonella vaccine.` },
  flags: "No Bartonella vaccine is general knowledge." };
// ---------- CBL PALE PATIENT ----------
Q.c1 = { lec: CBL, stem: `A dog bled heavily from a laceration 24 hours ago. Its PCV is 21% with no polychromasia and a normal reticulocyte count. Which is the best interpretation?`,
  options: ["Pre-regenerative anemia", "Non-regenerative anemia", "Hemolytic anemia", "Bone marrow failure", "Anemia of chronic disease"],
  why: `The CBL notes that reticulocytes rise 3-4 days after blood loss. At 24 hours the marrow has not had time to respond, so the anemia is pre-regenerative.`,
  wrong: { 1: `Non-regenerative should only be called after 3-4 days.`, 2: `Hemolysis is not suggested by the history.`, 3: `Marrow failure is premature at 24 hours.`, 4: `This anemia is acute.` },
  flags: "None." };
Q.c2 = { lec: CBL, stem: `A collapsed dog has red plasma and red urine that does not clear when spun. There is no hematuria on sediment. Which type of hemolysis do these findings indicate?`,
  options: ["Intravascular", "Extravascular", "Whole blood loss", "Decreased production", "Artifactual"],
  why: `The CBL separates intravascular hemolysis (hemoglobinemia, hemoglobinuria) from extravascular hemolysis (icterus, bilirubinuria, hepatosplenomegaly). Red urine without red cells in the sediment is pigmenturia from hemoglobin.`,
  wrong: { 1: `Extravascular hemolysis causes icterus and bilirubinuria.`, 2: `Blood loss shows hematuria with red cells.`, 3: `Decreased production is not hemolysis.`, 4: `In vitro hemolysis does not cause hemoglobinuria.` },
  flags: "None." };
Q.c3 = { lec: CBL, stem: `A pale, jaundiced ewe has a PCV of 11%. Which smear finding would best indicate a regenerative response in this ruminant?`,
  options: ["Basophilic stippling", "Absence of polychromasia", "Normocytic indices", "Spherocytes", "Heinz bodies"],
  why: `The CBL lists basophilic stippling as an expected regenerative change in ruminants, with reticulocytosis, polychromasia, macrocytosis, Howell-Jolly bodies, and metarubricytes.`,
  wrong: { 1: `Missing polychromasia suggests non-regeneration.`, 2: `Normocytic indices fit non-regenerative anemia.`, 3: `Spherocytes indicate immune-mediated destruction.`, 4: `Heinz bodies indicate oxidative injury.` },
  flags: "Heinz bodies are a general-knowledge distractor." };
Q.c4 = { lec: CBL, stem: `A collapsed, anemic cat has pale membranes, a CRT of 3 seconds, weak pulses, cold extremities, and a heart rate of 120 beats/min. Which interpretation fits the CBL?`,
  options: ["Shock; cats may be bradycardic", "Not in shock; the heart rate is normal", "Cardiogenic shock only", "Normal for a cat", "Hyperthyroidism"],
  why: `The CBL's hypovolemia and shock list includes pale membranes, prolonged CRT, weak pulses, cold extremities, low blood pressure, low urine output, and tachycardia, except that cats may be bradycardic. A "normal" or low heart rate in a cat does not rule out shock.`,
  wrong: { 1: `Cats in shock can be bradycardic.`, 2: `Nothing here points to a cardiac cause.`, 3: `These perfusion signs are abnormal.`, 4: `Hyperthyroidism causes tachycardia.` },
  flags: "Feline normal heart rate is general knowledge." };
Q.c5 = { lec: CBL, stem: `Rosie, a collapsed dog with a PCV of 8%, has a lactate of 4.0 mmol/L (RI 0-2.5). What process does this most directly reflect?`,
  options: ["Anaerobic metabolism", "Liver failure", "Hemolysis artifact", "Hyperglycemia", "Respiratory alkalosis"],
  why: `Shock leads to hypoxia, and cells switch to anaerobic metabolism, which yields 2 lactate and 2 ATP. Lactic acidosis follows, causing mitochondrial dysfunction, loss of ion gradients, swelling, and cell death.`,
  wrong: { 1: `Rosie's liver values are normal.`, 2: `Lactate is not raised by hemolysis artifact.`, 3: `Her glucose is normal.`, 4: `Lactic acidosis is metabolic, not respiratory alkalosis.` },
  flags: "None." };

const order = [
  "m1","t1","v1","a1","i1","s1","d1","c1",
  "t2","m2","a2","v2","d2","i2","c2","s2",
  "v3","a3","m3","i3","t3","c3","s3","d3",
  "a4","v4","i4","m4","s4","t4","d4","c4",
  "i5","d5","t5","s5","m5","c5","v5","a5",
];
const pos = [2,0,3,1,4, 1,4,0,3,2, 3,2,4,0,1, 4,1,2,0,3, 0,3,1,4,2, 2,4,3,1,0, 1,0,4,2,3, 3,2,0,4,1];
const qs = order.map((k, i) => {
  const q = Q[k], p = pos[i];
  const idx = [1, 2, 3, 4]; idx.splice(p, 0, 0);
  const wrong = {}; idx.forEach((o, n) => { if (o) wrong[n] = q.wrong[o]; });
  return { lec: q.lec, stem: q.stem, options: idx.map((o) => q.options[o]), correct: p, why: q.why, wrong, flags: q.flags, key: k };
});
module.exports = { qs };
