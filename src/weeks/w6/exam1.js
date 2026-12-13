// Week 6 Exam Mode: 40 questions, correct-first then placed
const { AMR, LIVE, FUNG, MCT, AMI, FOOD, PH3, CBL } = require("./lec");
const Q = {};
// ---------- ANTIMICROBIAL STEWARDSHIP (7) ----------
Q.a1 = { lec: AMR, stem: `An E. coli isolate from a calf stays resistant to a drug even though the drug enters the cell and its target is unchanged. Laboratory work shows the bacterium actively pumps the drug back out, keeping the intracellular concentration low. Which resistance mechanism is this?`,
  options: ["Efflux pumps", "Enzymatic degradation", "Target site alteration", "Reduced membrane permeability", "Conjugation"],
  why: `The lecture lists four biochemical mechanisms of resistance: enzymatic degradation, alteration of target sites, reduced cell membrane permeability, and activation of efflux pumps. Pumping the drug out reduces the intracellular drug concentration, which is the efflux pump mechanism.`,
  wrong: { 1: `Enzymatic degradation destroys the drug inside or around the cell rather than pumping it out.`, 2: `The stem states the target is unchanged.`, 3: `Reduced permeability keeps the drug from entering; here the drug enters and is pumped out.`, 4: `Conjugation transfers genes through a sex pilus; it is not a biochemical mechanism.` }, flags: "None." };
Q.a2 = { lec: AMR, stem: `A bacterial species has never been susceptible to a certain antimicrobial, because the organism lacks the specific target site that the drug acts on. No mutation or gene transfer was involved. How is this resistance classified?`,
  options: ["Natural resistance", "Plasmid-acquired resistance", "Chromosomal mutation", "Transformation", "Transduction"],
  why: `The lecture divides resistance into natural and acquired. Natural resistance comes from a protective outer membrane, lack of a specific transport system for the antimicrobial, or lack of the specific target site. Acquired resistance arises from genetic or biochemical mechanisms.`,
  wrong: { 1: `Plasmids (resistance transfer factors) cause acquired resistance, not resistance the organism always had.`, 2: `Chromosomal mutations are acquired changes in bacterial DNA; the stem rules out mutation.`, 3: `Transformation transfers resistance DNA from the environment, an acquired route.`, 4: `Transduction transfers genes by bacteriophage, an acquired route.` }, flags: "None." };
Q.a3 = { lec: AMR, stem: `A calf-rearing operation uses antibiotics heavily for scours and pneumonia. The veterinarian's stewardship plan focuses first on better colostrum and nutrition, vaccination, biosecurity for incoming calves, and improved housing. Which AVMA principle of antimicrobial stewardship does this plan apply?`,
  options: ["Prevent disease through management", "Evaluate and monitor antimicrobial use", "Use antimicrobials judiciously", "Educate and build expertise", "Commit to stewardship"],
  why: `The AVMA principles include: commit to stewardship; prevent disease through good management practices (biosecurity, nutrition, vaccination, and husbandry); use antimicrobials judiciously; evaluate and monitor use; and educate and build expertise. This plan lowers the need for antimicrobials by preventing disease.`,
  wrong: { 1: `Monitoring tracks antimicrobial use; it does not prevent disease.`, 2: `Judicious use means basing treatment on clinical assessment and diagnostics, not husbandry changes.`, 3: `Education trains professionals and owners; the plan changes management.`, 4: `Commitment is the starting principle; the actions here are disease prevention.` }, flags: "Colostrum is a supplied stem detail; the slide lists nutrition." };
Q.a4 = { lec: AMR, stem: `A 7-year-old neutered male Great Dane has had a draining tract over the tibia for 3 months after fracture repair. Radiographs show bone lysis around the implant, and osteomyelitis is diagnosed. Which treatment approach does the lecture recommend for this infection?`,
  options: ["C&S and long-term therapy", "7-10 days, stop 1-2 days after signs", "Empiric therapy without culture", "Aminoglycoside first", "No antimicrobial"],
  why: `The lecture separates simple infections in immunocompetent patients (7-10 days, continuing 1-2 days past resolution) from complicated infections: chronic, bone, and immunocompromised cases. Complicated infections require C&S and long-term treatment. This chronic bone infection is complicated.`,
  wrong: { 1: `That is the simple-infection course, not a chronic bone infection.`, 2: `Empiric use fits emergencies or first infections; complicated infections require C&S.`, 3: `Aminoglycosides are nephrotoxic and ototoxic and "not a first choice."`, 4: `This is a confirmed bacterial infection, so the answer to "do I need an antimicrobial?" is yes.` }, flags: "Fracture repair history is a supplied stem detail." };
Q.a5 = { lec: AMR, stem: `A dog with suspected bacterial encephalitis needs an antimicrobial that reaches good levels in the CNS. Which drug does the lecture's CNS penetration table list as reaching good levels even without meningeal inflammation?`,
  options: ["Metronidazole", "Ampicillin", "Ceftriaxone", "Clindamycin", "First-generation cephalosporin"],
  why: `The CNS penetration table lists chloramphenicol, sulfonamides, metronidazole, trimethoprim-sulfamethoxazole, isoniazid, rifampin, and pyrazinamide as reaching good levels without meningeal inflammation. Metronidazole's listed side effect is CNS signs.`,
  wrong: { 1: `Ampicillin reaches therapeutic levels only with meningeal inflammation.`, 2: `Ceftriaxone reaches therapeutic levels only with meningeal inflammation.`, 3: `Clindamycin has poor to no CNS penetration, even with inflammation.`, 4: `First-generation cephalosporins have poor to no CNS penetration.` }, flags: "None." };
Q.a6 = { lec: AMR, stem: `A 4-year-old spayed female Labrador from a tick-endemic area has fever and shifting-leg lameness with several swollen joints. Joint fluid shows suppurative inflammation, and an Ehrlichia infection is suspected. Culture is not practical for this organism. Which antimicrobial does the lecture recommend?`,
  options: ["Doxycycline", "Azithromycin", "Cephalosporin", "Clindamycin", "Neomycin"],
  why: `The lecture lists Ehrlichia among difficult-to-culture organisms, a reason for empiric use. Its polyarthritis slide recommends doxycycline for Borrelia and Ehrlichia.`,
  wrong: { 1: `Azithromycin is a question-marked option for Bartonella polyarthritis.`, 2: `Cephalosporins are listed for staph pyoderma and diskospondylitis.`, 3: `Clindamycin is listed for toxoplasmosis and osteomyelitis.`, 4: `Neomycin is listed for hepatic encephalopathy, acting on gut microbiota.` }, flags: "Clinical signs of polyarthritis are supplied stem details; the drug choice is on the slide." };
Q.a7 = { lec: AMR, stem: `A 6-year-old intact male Doberman pinscher with bacterial prostatitis will go home on a potentiated sulfonamide for several weeks. Which adverse effect, starred on the lecture's toxicity slide, should the owner watch for?`,
  options: ["Keratoconjunctivitis sicca", "Esophageal stricture", "Retinal blindness", "Ototoxicity", "Aplastic anemia in the owner"],
  why: `Potentiated sulfas are a listed choice for prostate infections. The lecture's sulfonamide side effects are KCS (starred and flagged for NAVLE), blood dyscrasias, and polyarthritis in Dobermans.`,
  wrong: { 1: `Esophageal stricture is the doxycycline toxicity in cats.`, 2: `Blindness is an enrofloxacin toxicity in cats.`, 3: `Ototoxicity is an aminoglycoside toxicity.`, 4: `Aplastic anemia in humans is the chloramphenicol warning.` }, flags: "None." };
// ---------- PRESCRIBING IN LIVESTOCK (4) ----------
Q.l1 = { lec: LIVE, stem: `A practitioner is reviewing which of her clients' animals are "major species" for drug labeling purposes. Which of the following is a major species under the lecture's definition?`,
  options: ["Turkeys", "Sheep", "Goats", "Alpacas", "Farmed rabbits"],
  why: `The lecture defines the major species as cattle, swine, chickens, and turkeys. Minor species are sheep, goats, and anything else not listed as major.`,
  wrong: { 1: `Sheep are a minor species.`, 2: `Goats are a minor species.`, 3: `Alpacas are not listed as major, so they are minor.`, 4: `Rabbits are not listed as major, so they are minor.` }, flags: "None." };
Q.l2 = { lec: LIVE, stem: `A 3-year-old dry Jersey cow is lame in the left hind limb. The veterinarian, who has a valid VCPR, considers phenylbutazone for pain relief. Which of the following describes this use?`,
  options: ["Prohibited in this cow", "Allowed because she is dry", "Allowed with a FARAD interval", "Allowed under a valid VCPR", "Prohibited only if lactating"],
  why: `Phenylbutazone is restricted for ELDU in female dairy cattle 20 months of age or older. The restriction is by sex, class, and age, so a 3-year-old dairy cow is covered whether lactating or dry.`,
  wrong: { 1: `The restriction is not based on lactation.`, 2: `A withdrawal interval cannot make a prohibited use legal.`, 3: `A VCPR does not override a prohibition.`, 4: `Lactation-based rules apply to sulfonamides, not phenylbutazone.` }, flags: "None." };
Q.l3 = { lec: LIVE, stem: `A feedlot veterinarian decides that a pen of 200 calves needs a medicated feed rather than individual injections, to reduce handling. Which document does the lecture name for herd treatment through feed?`,
  options: ["Veterinary Feed Directive", "FARAD interval request", "Extra-label drug use record", "Health certificate", "Prohibited residue report"],
  why: `The lecture's therapeutic decision-making slide weighs herd versus individual treatment, citing logistics and the Veterinary Feed Directive (VFD). Route also affects withdrawal interval, compliance, and logistics.`,
  wrong: { 1: `FARAD supplies withdrawal intervals for ELDU, not feed authorization.`, 2: `ELDU records are kept for 2 years; they do not authorize medicated feed.`, 3: `Health certificates attest to standards for international trade.`, 4: `Prohibited residues found in carcasses are reported to the FDA.` }, flags: "None." };
Q.l4 = { lec: LIVE, stem: `A veterinarian plans a large-volume intramuscular antimicrobial dose for 600-kg steers and reads the drug label first. Which label item tells her how many injection sites each steer will need?`,
  options: ["Maximum volume per site", "Withdrawal times", "Species and production class", "Dose and frequency", "Limitations and contraindications"],
  why: `The lecture's drug-label slide lists indication, species and production class, dose and frequency, route, maximum volume per injection site, withdrawal times (meat, milk, eggs, honey), and limitations and contraindications. Maximum volume per site determines how a large dose is split.`,
  wrong: { 1: `Withdrawal times set residue avoidance, not injection volume.`, 2: `Species and production class decide whether the use is labeled, not how the dose is split.`, 3: `Dose and frequency set the total amount, not the volume allowed at one site.`, 4: `Limitations and contraindications state when not to use the drug.` }, flags: "Body weight is a supplied value." };
// ---------- SYSTEMIC FUNGAL (7) ----------
Q.f1 = { lec: FUNG, stem: `A 2-year-old intact male Labrador retriever that hunts along the Ohio River has a dry cough, enlarged lymph nodes, a draining skin lesion, and chorioretinitis. Which fungal organism is most likely?`,
  options: ["Blastomyces", "Histoplasma", "Coccidioides", "Cryptococcus", "Sporothrix"],
  why: `Blastomycosis affects young, male, large-breed sporting dogs in states such as Ohio, Tennessee, and Mississippi, and is associated with water. It disseminates to lungs, lymph nodes, eyes, skin, bones, and prostate, and 65-85% have pulmonary signs.`,
  wrong: { 1: `Histoplasmosis is tied to chicken coops, bird roosts, and bats, with GI signs in dogs.`, 2: `Coccidioides is endemic to California and Arizona.`, 3: `Cryptococcus is the most common fungal infection of cats, mainly nasal.`, 4: `Sporothrix enters through skin trauma and affects cats more than dogs.` }, flags: "None." };
Q.f2 = { lec: FUNG, stem: `A dog with blastomycosis is severely hypoxemic, with lung, eye, skin, and bone involvement. Which treatment does the lecture recommend for this dog?`,
  options: ["Itraconazole plus amphotericin B", "Fluconazole alone", "Topical clotrimazole", "Potassium iodide", "Itraconazole, terbinafine, and prednisone"],
  why: `Itraconazole is the treatment of choice for blastomycosis, but if the dog is severely hypoxemic the lecture adds combination therapy with amphotericin B lipid complex. Prognosis is poorer in hypoxic dogs with more than 3 systems affected.`,
  wrong: { 1: `Fluconazole is the lower-cost option when money is an issue, not the choice for a hypoxemic dog.`, 2: `Topical clotrimazole treats nasal aspergillosis.`, 3: `Potassium iodide is a sporotrichosis treatment.`, 4: `This combination is the pythiosis protocol.` }, flags: "None." };
Q.f3 = { lec: FUNG, stem: `A dog in Arizona with cough and hilar lymphadenopathy has a positive precipitin test for coccidioidomycosis. What does a positive precipitin test indicate?`,
  options: ["IgM antibodies, early disease", "IgG antibodies, later in disease", "Antigen in urine", "No humoral response", "Cleared infection"],
  why: `The lecture's coccidioidomycosis slide lists the precipitin test as detecting IgM antibodies early in disease, and persistence can indicate dissemination. Complement fixation detects IgG antibodies.`,
  wrong: { 1: `IgG antibodies are detected by complement fixation.`, 2: `Urine antigen testing is the blastomycosis monitoring tool.`, 3: `Lack of a humoral response is why serology is not useful in cryptococcosis.`, 4: `Persistence of precipitins can indicate dissemination, not clearance.` }, flags: "None." };
Q.f4 = { lec: FUNG, stem: `A cat with nasal cryptococcosis is responding to an azole. Which test does the lecture recommend for monitoring its progress?`,
  options: ["Serum antigen test", "Antibody serology", "Paired antibody titers", "Complement fixation titer", "Pythium ELISA every 3 months"],
  why: `Cryptococcosis can be monitored with the serum antigen test, which should show a 2-4 fold decrease per month, with monthly rechecks including chemistry. Treatment continues 2 months past resolution of clinical signs.`,
  wrong: { 1: `Serology is not useful in cryptococcosis because there is no humoral response.`, 2: `Paired titers are helpful early in blastomycosis.`, 3: `Complement fixation detects IgG in coccidioidomycosis.`, 4: `The Mira Vista ELISA every 3 months is for pythiosis.` }, flags: "None." };
Q.f5 = { lec: FUNG, stem: `A 5-year-old German shepherd has 3 months of sneezing, mucoid to bloody nasal discharge, depigmentation of the nasal planum, and facial pain. CT and rhinoscopy show fungal plaques in the nasal passages and frontal sinus. Which treatment does the lecture describe as curing about 85% of dogs after one treatment?`,
  options: ["Topical clotrimazole", "Oral fluconazole for 2 months", "Itraconazole for 3-6 months", "Potassium iodide", "Wide surgical resection"],
  why: `Nasal aspergillosis affects the nasal passages and frontal sinuses of young to middle-aged mesaticephalic and dolichocephalic dogs. Topical 1% clotrimazole or enilconazole cures 85% after one treatment.`,
  wrong: { 1: `Fluconazole is the cryptococcosis drug when the CNS is involved.`, 2: `Itraconazole for 3-6 months or more is the blastomycosis plan.`, 3: `Potassium iodide is for sporotrichosis.`, 4: `Wide resection is the pythiosis approach.` }, flags: "None." };
Q.f6 = { lec: FUNG, stem: `A 2-year-old intact male outdoor cat has ulcerated, draining skin nodules on the face and forelimbs after fights. Cytology confirms sporotrichosis. Which drug from the lecture is appropriate for this cat?`,
  options: ["Itraconazole", "Potassium iodide", "Topical enilconazole", "Mefenoxam", "Terbinafine with prednisone"],
  why: `Sporothrix schenckii is a dimorphic saprophyte that usually enters through the skin after trauma, affecting cats more than dogs, and then veterinarians (wear gloves). Treatment is itraconazole; potassium iodide is listed but not in cats, and cats are much harder to treat than dogs.`,
  wrong: { 1: `The slide says potassium iodide is not used in cats.`, 2: `Topical enilconazole is for nasal aspergillosis.`, 3: `Mefenoxam is a last-resort pythiosis option.`, 4: `This combination, with itraconazole, is for pythiosis.` }, flags: "None." };
Q.f7 = { lec: FUNG, stem: `A 1-year-old Labrador from Louisiana has a thickened segment of small intestine. The Mira Vista ELISA confirms pythiosis, and the lesion can be removed. Which treatment does the lecture prioritize?`,
  options: ["Wide surgical resection", "Itraconazole with terbinafine", "Mefenoxam", "Topical clotrimazole", "Fluconazole"],
  why: `Pythiosis is an oomycete infection of the southeast USA affecting the GI tract and skin. Treatment is surgical resection with wide margins if possible; itraconazole, terbinafine, and prednisone cure only 10-25%. The ELISA (over 99% sensitivity and specificity) can also monitor about every 3 months.`,
  wrong: { 1: `Medical therapy cures only 10-25% of cases.`, 2: `Mefenoxam is only for cases where standard treatment failed.`, 3: `Topical clotrimazole is for nasal aspergillosis.`, 4: `Fluconazole is not part of the lecture's pythiosis treatment.` }, flags: "None." };
// ---------- MAST CELL TUMORS (3) ----------
Q.m1 = { lec: MCT, stem: `A boxer has a dermal mast cell tumor removed. The owner has read that boxers get "good" tumors and asks which factor will matter most for prognosis. What does the lecture say?`,
  options: ["Histologic grade", "Breed", "c-kit mutation status", "Ki67 index", "AgNOR count"],
  why: `Boxers and pugs often have lower-grade MCTs, but the lecture stresses that grade is still more prognostic than breed. For dermal MCT, grade (either scheme) determines prognosis and treatment, with a prognostic panel only if needed.`,
  wrong: { 1: `Breed is less prognostic than grade.`, 2: `c-kit status is part of the optional prognostic panel.`, 3: `Ki67 is a panel test, run only if it will change the plan.`, 4: `AgNOR is a panel test, run only if it will change the plan.` }, flags: "None." };
Q.m2 = { lec: MCT, stem: `A 12-year-old pug has dozens of cutaneous mast cell tumors, too many to excise. The owner wants the least aggressive medical option. Which does the lecture list?`,
  options: ["Prednisone alone", "Vinblastine and prednisone", "Vinblastine, prednisone, and CCNU", "Wide surgical excision", "No therapy"],
  why: `For non-resectable MCT, including tumors too many to excise, the lecture lists prednisone as the least aggressive chemotherapy, with an overall response rate of 20%. Other options are vinblastine and prednisone, vinblastine with prednisone and CCNU, toceranib, and chlorambucil.`,
  wrong: { 1: `Vinblastine and prednisone is listed under "others," not least aggressive.`, 2: `Adding CCNU makes the protocol more aggressive.`, 3: `The tumors are too many to excise.`, 4: `The owner wants treatment, and options exist for non-resectable MCT.` }, flags: "None." };
Q.m3 = { lec: MCT, stem: `Staging of a dog with a dermal mast cell tumor includes lymph node evaluation. Which lymph node finding does the lecture call a negative prognostic factor?`,
  options: ["HN3 metastasis", "HN1 node in a low-grade tumor", "HN2 node with local control", "No nodal metastasis", "Early HN2 metastasis"],
  why: `Late (HN3) lymph node metastasis is a negative prognostic factor. Early (HN1 or HN2) metastasis is a "yes or no" with a caveat: local control matters, and in low-grade tumors controlled by surgery, with or without RT and chemotherapy, early nodes may not change outcome.`,
  wrong: { 1: `HN1 is early; its prognostic value depends on local control.`, 2: `Early nodes with locoregional control do not even require chemotherapy in low-grade MCT.`, 3: `Absence of metastasis is not a negative factor.`, 4: `The lecture leaves early (HN1 or HN2) metastasis as "yes or no," depending on local control.` }, flags: "None." };
// ---------- ANTE-MORTEM (5) ----------
Q.i1 = { lec: AMI, stem: `A steer at the lairage is head pressing and appears blind. The public health veterinarian explains that this is exactly why animals are inspected alive. Which ante-mortem objective is she describing?`,
  options: ["Find signs absent at post-mortem", "Guide post-mortem inspection", "Support disease control programs", "Provide health certificates for trade", "Grade carcass quality"],
  why: `Objective 1 of ante-mortem inspection is to protect public health by identifying animals with conditions not easily detected at post-mortem inspection, such as rabies, heavy metal poisoning, and CNS disorders. Neurologic signs are visible only in the live animal.`,
  wrong: { 1: `Guiding post-mortem is objective 2, mainly for suspect animals.`, 2: `Disease control (objective 4) concerns TB and brucellosis reactors.`, 3: `Certification is a veterinary food-safety role, not one of the four AMI objectives.`, 4: `Carcass grading is not an AMI objective.` }, flags: "Head pressing and blindness are supplied examples of CNS signs." };
Q.i2 = { lec: AMI, stem: `A ewe in the lairage is circling and depressed. The flock had several abortions and a few neonatal deaths from septicemia this season. Which condition is most likely?`,
  options: ["Listeriosis", "Scrapie", "BSE", "Actinobacillosis", "Orf"],
  why: `Listeria monocytogenes affects ruminants with three major forms: encephalitis ("circling disease"), septicemia in neonates, and abortion. Animals with neurologic signs are suspect or condemned depending on severity.`,
  wrong: { 1: `Scrapie causes intense pruritus with wool loss, ataxia, and behavior change.`, 2: `BSE affects cattle, not sheep.`, 3: `Actinobacillosis causes wooden tongue in soft tissues.`, 4: `Orf is listed among skin and mucous membrane lesions.` }, flags: "None." };
Q.i3 = { lec: AMI, stem: `A beef cow arrives at the slaughter establishment unable to rise, but alert and with a normal temperature. What is her disposition according to the lecture summary?`,
  options: ["Euthanized, not slaughtered", "Suspect, slaughtered separately", "Passed for slaughter", "Slaughtered after a temperature check", "Emergency slaughter without inspection"],
  why: `The lecture's summary states that non-ambulatory cattle are not slaughtered and are euthanized. Downer animals are not accepted for slaughter in many systems, an animal welfare and food-safety concern.`,
  wrong: { 1: `Suspect animals are slaughtered separately, but non-ambulatory cattle are not slaughtered.`, 2: `Passed animals are healthy and fit; downers are not.`, 3: `A normal temperature does not change the downer rule.`, 4: `The lecture does not allow slaughter without inspection.` }, flags: "None." };
Q.i4 = { lec: AMI, stem: `A plant manager wants a captive bolt stunner that reduces contamination of tissues with bone fragments, blood clots, hair, and debris. Which method does the lecture describe for this purpose?`,
  options: ["Non-penetrating captive bolt", "Penetrating captive bolt", "Head-to-body electrical stunning", "CO2 pit system", "Gunshot"],
  why: `The non-penetrating (mushroom-head) bolt strikes the skull without entering the brain, causing unconsciousness by concussion and raised intracranial pressure. It is commonly used to reduce contamination from bone fragments, blood clots, hair, and debris.`,
  wrong: { 1: `The penetrating bolt enters the cranial cavity.`, 2: `Electrical stunning is not a captive bolt method.`, 3: `CO2 stunning is used mainly for pigs, not as a bolt method.`, 4: `Gunshot is no longer used.` }, flags: "None." };
Q.i5 = { lec: AMI, stem: `On a sheep line using head-only electrical stunning, a breakdown delays bleeding after the stun. Which risk does the lecture warn about?`,
  options: ["Return of consciousness", "Cardiac fibrillation", "Bone fragment contamination", "Less blood splash", "Immediate death"],
  why: `Head-only stunning disrupts brain function to cause immediate unconsciousness, but the animal must be bled immediately. Delays may allow recovery of consciousness, and poor stun-to-stick timing also increases muscle hemorrhages.`,
  wrong: { 1: `Ventricular fibrillation is the effect of head-to-body stunning.`, 2: `Bone fragments relate to penetrating captive bolts.`, 3: `Reduced blood splash is an advantage of head-to-body stunning.`, 4: `Death by cardiac arrest follows head-to-body stunning, not head-only.` }, flags: "None." };
// ---------- FOOD SAFETY (6) ----------
Q.s1 = { lec: FOOD, stem: `A deli-meat plant keeps its coolers at 38°F. Environmental swabs repeatedly grow the same bacterium from drains, which persists despite cleaning. Which pathogen is most likely?`,
  options: ["Listeria monocytogenes", "Clostridium perfringens", "Campylobacter jejuni", "Staphylococcus aureus", "Vibrio parahaemolyticus"],
  why: `Listeria is highly resistant, grows at refrigeration temperatures, and persists in food processing environments. It is linked to RTE deli meats, soft cheeses, and smoked fish, and is the leading cause of death from foodborne illness.`,
  wrong: { 1: `C. perfringens is linked to slowly cooled cooked meat.`, 2: `Campylobacter is mainly a poultry pathogen.`, 3: `S. aureus is a preformed-toxin bacterium, not described as growing in coolers.`, 4: `Vibrio is linked to raw shellfish in warm months.` }, flags: "None." };
Q.s2 = { lec: FOOD, stem: `Within an hour of eating thoroughly grilled tuna, several diners develop flushing, headache, and diarrhea. The fish had been left unrefrigerated on a dock but looked and smelled normal. Which cause is most likely?`,
  options: ["Scombrotoxin", "Vibrio vulnificus", "Anisakis larvae", "Diphyllobothrium latum", "Botulinum toxin"],
  why: `Scombrotoxin forms when fish such as tuna and mahi-mahi are not properly refrigerated, producing histamine. The fish may not look or smell bad, and the toxin resists cooking, canning, and refrigeration. It is the most common seafood illness in the USA.`,
  wrong: { 1: `Vibrio is linked to raw or undercooked shellfish.`, 2: `Anisakis comes from raw or undercooked fish; this tuna was cooked.`, 3: `Diphyllobothrium comes from raw predator fish and causes long-lasting infection.`, 4: `Botulism is neuroparalytic and linked to canned foods.` }, flags: "Flushing and headache are supplied signs; the deciding clues (unrefrigerated tuna, normal appearance, cooked) are on the slides." };
Q.s3 = { lec: FOOD, stem: `A 4-year-old child develops bloody diarrhea and then kidney failure after eating an undercooked hamburger at a fair. Which pathogen is most likely?`,
  options: ["E. coli O157:H7", "Salmonella Typhimurium", "Campylobacter jejuni", "Clostridium perfringens", "Listeria monocytogenes"],
  why: `EHEC O157:H7 lives in cattle intestines and is mostly spread by raw or undercooked ground beef. The young, elderly, and immunocompromised are at risk for HUS. The 1992-1993 hamburger outbreak led to HACCP mandates and declaring O157:H7 an adulterant in ground beef.`,
  wrong: { 1: `Typhimurium is linked to cattle, but HUS after ground beef is the O157:H7 pattern.`, 2: `Campylobacter mostly comes from poultry and is usually self-limiting.`, 3: `C. perfringens follows slowly cooled meat dishes.`, 4: `Listeria is linked to RTE foods and pregnancy.` }, flags: "None." };
Q.s4 = { lec: FOOD, stem: `A team investigating a Salmonella outbreak in a boarding kennel has confirmed that the outbreak exists and that the diagnosis is correct. According to the lecture's key stages, what comes next?`,
  options: ["Case definition and finding", "Formulate and test hypotheses", "Control and prevention measures", "Follow-up and communication", "Descriptive epidemiology"],
  why: `The stages are: preparation and setup; confirm existence and diagnosis; case definition and finding; descriptive epidemiology (time, place, animal); formulate and test hypotheses; control and prevention; follow-up and communication.`,
  wrong: { 1: `Hypotheses come after cases are defined and described.`, 2: `Control follows hypothesis testing.`, 3: `Follow-up is the final stage.`, 4: `Descriptive epidemiology needs defined cases first.` }, flags: "None." };
Q.s5 = { lec: FOOD, stem: `Dogs and cats across North America develop acute renal failure after eating pet foods made with an imported protein ingredient. The contaminant was added to make the ingredient appear higher in nitrogen. What causes the renal failure?`,
  options: ["Renal crystal formation", "Hepatotoxic metabolites", "Histamine accumulation", "Neuroparalytic toxin", "Bacterial enterotoxin production"],
  why: `Melamine and cyanuric acid were added intentionally to raise nitrogen levels, an indicator of protein. Melamine-cyanurate crystals form in the kidneys, causing renal failure.`,
  wrong: { 1: `Hepatotoxic metabolites describe aflatoxins.`, 2: `Histamine causes scombrotoxin poisoning.`, 3: `A neuroparalytic toxin causes botulism.`, 4: `Enterotoxin is the C. perfringens mechanism.` }, flags: "None." };
Q.s6 = { lec: FOOD, stem: `A dog fed undercooked chicken develops diarrhea, and the owner later has gastroenteritis too. The laboratory notes the organism needs special microaerophilic conditions to culture. Which pathogen is most likely?`,
  options: ["Campylobacter jejuni", "Salmonella Dublin", "Clostridium perfringens", "Vibrio vulnificus", "Yersinia enterocolitica"],
  why: `Campylobacter lives in animal GI tracts, poultry is the most important reservoir and main food source, and dogs and cats are commonly infected by eating undercooked poultry. Culture is microaerophilic and can be challenging; PCR is also used.`,
  wrong: { 1: `Salmonella Dublin is linked to cattle and raw milk.`, 2: `C. perfringens follows slowly cooled meat dishes.`, 3: `Vibrio comes from raw shellfish.`, 4: `Yersinia is noted for growing at refrigeration temperature.` }, flags: "None." };
// ---------- PUBLIC HEALTH 3 (4) ----------
Q.p1 = { lec: PH3, stem: `A closed beef herd in northern Michigan has bovine TB again 2 years after all reactors were removed. No cattle have been purchased, and deer feed alongside the cattle in winter. Which reservoir is the most likely source?`,
  options: ["White-tailed deer", "European badgers", "Brush-tailed possums", "African buffalo", "Cattle from Mexico"],
  why: `Bovine TB persists in certain wildlife: white-tailed deer in Michigan, badgers in the UK, possums in NZ, and buffalo in South Africa. Michigan control limits deer-cattle contact with fencing and biosecurity, bans feeding, and tests hunter-submitted heads.`,
  wrong: { 1: `Badgers are the reservoir in the UK.`, 2: `Possums are the reservoir in New Zealand.`, 3: `Buffalo are the reservoir in South Africa.`, 4: `The herd is closed, so imported cattle are not the source.` }, flags: "None." };
Q.p2 = { lec: PH3, stem: `A regulatory veterinarian performs a comparative cervical tuberculin test on a CFT responder. What is the main purpose of this test?`,
  options: ["Differentiate M. bovis", "Screen the whole herd", "Detect infection by blood test", "Confirm by culture", "Read the caudal fold again"],
  why: `The CCT uses avian and bovine tuberculin at 2 sites in the neck to differentiate M. bovis from other Mycobacterium species. It has higher specificity and is used for confirmation, classifying animals as reactor, negative, or suspect.`,
  wrong: { 1: `The CFT is the official screening test.`, 2: `The bovine interferon-gamma test is the blood test.`, 3: `Culture at slaughter is the gold standard.`, 4: `The CCT is given in the neck, not the caudal fold.` }, flags: "None." };
Q.p3 = { lec: PH3, stem: `A herd of 1,000 cattle has 50 truly infected animals. A test correctly identifies 45 infected animals and incorrectly calls 76 uninfected animals positive. What is the specificity of the test?`,
  options: ["92%", "90%", "37%", "99.4%", "8%"],
  why: `Uninfected animals = 950. True negatives = 950 - 76 = 874. Specificity = TN/(TN + FP) = 874/950 = 92%. Sensitivity is 45/50 = 90%, and PPV is 45/121 = 37%.`,
  wrong: { 1: `90% is the sensitivity, TP/(TP + FN).`, 2: `37% is the PPV, TP/(TP + FP).`, 3: `99.4% is the NPV, 874/879.`, 4: `8% is the false-positive proportion, 76/950.` }, flags: "All values are supplied; formulas are on the slides." };
Q.p4 = { lec: PH3, stem: `A hunter submits the head of a thin white-tailed deer for chronic wasting disease testing. How does the lecture say CWD is diagnosed?`,
  options: ["PrPSc detection", "Culture of lymph node lesions", "Caudal fold skin test", "Serum antibody titer", "Acid-fast staining"],
  why: `CWD is diagnosed by detecting misfolded prion protein (PrPSc) in lymphoid tissues and/or brain by ELISA, Western blot, or immunohistochemistry. CWD is reportable and has no reported human cases so far.`,
  wrong: { 1: `Culture of lesions is the gold standard for bovine TB.`, 2: `The CFT is a TB screening test.`, 3: `The lecture does not use antibody titers for CWD.`, 4: `Acid-fast staining identifies mycobacteria in TB lesions.` }, flags: "None." };
// ---------- CBL FEVER (4) ----------
Q.c1 = { lec: CBL, stem: `Before a long truck journey to a sale, a farmer gives long-acting oxytetracycline to all 30 lambs in a group because transport and mixing stress may trigger disease. None is sick. What is this use called?`,
  options: ["Prophylaxis", "Metaphylaxis", "Treatment", "Treatment trial", "Empiric therapy"],
  why: `The CBL's prework example treated all purchased calves before any were sick, because market mixing and transport were expected to trigger disease, and labeled it prophylaxis (antimicrobial prevention of disease).`,
  wrong: { 1: `The CBL labels metaphylaxis as antimicrobial control of disease; here no disease is present yet.`, 2: `Treatment is for animals showing disease.`, 3: `A treatment trial treats a sick patient to test a presumptive diagnosis.`, 4: `Empiric therapy treats an infection before culture results.` }, flags: "None." };
Q.c2 = { lec: CBL, stem: `A 6-year-old intact male boxer has a fever of unknown origin with no localizing signs on a first exam. Which part of the CBL's systematic exam applies specifically to an entire male dog?`,
  options: ["Rectal exam of the prostate", "Retrovirus testing", "Mammary gland exam", "Withers pinch for abdominal pain", "Check for pyometra"],
  why: `The CBL's approach to fever in dogs includes a thorough history, a detailed physical exam with a rectal exam to check the prostate in entire males, a check for pyometra in entire females, fundic, neurologic, and skin exams, CBC, chemistry, and urinalysis with a smear, urine culture, and imaging.`,
  wrong: { 1: `Retrovirus testing is on the cat list.`, 2: `The mammary exam is for cows.`, 3: `The withers pinch is a cattle test for hardware disease.`, 4: `Pyometra checks apply to entire females.` }, flags: "None." };
Q.c3 = { lec: CBL, stem: `A 600-kg fresh cow with metritis is dehydrated. Using the CBL's hypertonic saline plan (7.2%, 2-4 mL/kg over 15 minutes), what is the largest volume to give?`,
  options: ["2.4 L", "1.2 L", "4.8 L", "24 L", "50 L orally"],
  why: `At 4 mL/kg, 600 kg x 4 mL/kg = 2,400 mL = 2.4 L, given over 15 minutes. The CBL follows hypertonic saline with 50 L of water by mouth, which may be supplemented with electrolytes.`,
  wrong: { 1: `1.2 L is the low end of the range (2 mL/kg).`, 2: `4.8 L would be 8 mL/kg, twice the top of the range.`, 3: `24 L is a tenfold error (40 mL/kg).`, 4: `50 L is the oral fluid volume that follows the hypertonic saline.` }, flags: "Body weight is a supplied value; the dose rate is on the slide." };
Q.c4 = { lec: CBL, stem: `A dairy cow is treated for metritis and pyelonephritis. The farmer asks what to do about the other fresh cows in the same pen. Which plan matches the CBL?`,
  options: ["Record cases for herd review", "Metaphylactic antibiotics for the pen", "Isolate the cow as contagious", "Culture every fresh cow", "Antibiotics for all cows at calving"],
  why: `The CBL classes metritis and pyelonephritis here as infectious but non-contagious. Individual cases are recorded so metritis incidence can be reviewed at the end of the calving block and management changed, for example calving hygiene, retained membranes, and negative energy balance.`,
  wrong: { 1: `In-contact cows do not need treatment for a non-contagious process.`, 2: `The process is not contagious.`, 3: `The CBL rarely swabs for C&S and uses first-line antibiotics.`, 4: `Prevention targets hygiene, retained membranes, and energy balance.` }, flags: "None." };

// Order: greedy interleave so no two adjacent share a lecture
const keys = Object.keys(Q);
const groups = {};
keys.forEach((k) => { (groups[Q[k].lec] = groups[Q[k].lec] || []).push(k); });
const order = []; let prev = null;
while (order.length < keys.length) {
  const cands = Object.keys(groups).filter((g) => groups[g].length && g !== prev).sort((a, b) => groups[b].length - groups[a].length || a.localeCompare(b));
  const g = cands[0]; order.push(groups[g].shift()); prev = g;
}
const base = [0, 1, 2, 3, 4];
const pos = [];
const perms = [[2,0,3,1,4],[1,4,0,3,2],[3,2,4,0,1],[4,1,2,0,3],[0,3,1,4,2],[2,4,3,1,0],[1,0,4,2,3],[3,2,0,4,1]];
perms.forEach((p) => pos.push(...p));
const qs = order.map((k, i) => {
  const q = Q[k], p = pos[i];
  const idx = [1, 2, 3, 4]; idx.splice(p, 0, 0);
  const wrong = {}; idx.forEach((o, n) => { if (o) wrong[n] = q.wrong[o]; });
  return { lec: q.lec, stem: q.stem, options: idx.map((o) => q.options[o]), correct: p, why: q.why, wrong, flags: q.flags, key: k };
});
module.exports = { qs };
