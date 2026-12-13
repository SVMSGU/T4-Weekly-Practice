// Week 7 Exam Mode: 40 questions, correct-first then placed
const { ONC, CYTO, BM, LSA, SARC, LA, CBL, NAV } = require("./lec");
const Q = {};
// ---------- ONCOLOGY INTRODUCTION ----------
Q.o1 = { lec: ONC, stem: `A 13-year-old FS domestic shorthair cat has hyperthyroidism. The owner wants a single radiation-based treatment that reaches thyroid tissue wherever it is in the body. Which radiation modality fits this goal?`,
  options: ["Systemic radioisotope", "Brachytherapy", "Fine-fraction teletherapy", "Stereotactic radiation", "Electrochemotherapy"],
  why: `Radionuclides given systemically are common in veterinary medicine and are used both for staging (bone, thyroid, and PET scans) and as systemic therapy. The lecture's example is I-131 for feline hyperthyroidism and canine thyroid cancer.`,
  wrong: { 1: `Brachytherapy injects an isotope into a tumor as local therapy and is uncommon.`, 2: `Teletherapy is external beam radiation aimed at a local field.`, 3: `Stereotactic radiation gives large doses to a discrete tumor in 3-5 treatments.`, 4: `Electrochemotherapy is a local therapy option, not a radiation modality.` }, flags: "None." };
Q.o2 = { lec: ONC, stem: `A 9-year-old MC dog has a cutaneous plasma cell tumor confirmed on cytology. When planning staging, which primary route of metastasis does the staging table assign to this tumor group?`,
  options: ["Lymphatic", "Hematogenous", "Seeding", "Hematogenous and lymphatic", "Local invasion only"],
  why: `The staging table places round cell tumors (lymphoma, TVT, plasma cell tumor) under lymphatic spread. Sarcomas spread hematogenously, and carcinomas, melanoma, and histiocytic sarcoma are grouped under both routes.`,
  wrong: { 1: `Hematogenous spread is assigned to sarcomas.`, 2: `Seeding is a route listed for hemangiosarcoma.`, 3: `Both routes are listed for carcinoma, melanoma, and histiocytic sarcoma.`, 4: `Even locally aggressive tumors such as sarcomas are listed with a metastatic route.` }, flags: "Staging table text and layout differ slightly for carcinoma and melanoma; only the round cell row is tested. The staging tool column is blank on the slides." };
Q.o3 = { lec: ONC, stem: `A client is giving her dog an oral chemotherapy capsule at home. The dog resists pills, and she asks whether she may open the capsule and mix the contents into wet food. Which instruction is most appropriate?`,
  options: ["Give it whole, intact", "Open it into food", "Crush it in a pill pocket", "Split it with a pill cutter", "Let the dog chew it"],
  why: `The lecture lists crushing or splitting a tablet or capsule, and a pet biting or crushing it, as sources of aerosolized drug exposure. Large or chronic exposure to cytotoxic drugs is carcinogenic, mutagenic, teratogenic, and abortifacient.`,
  wrong: { 1: `Opening the capsule releases drug and risks aerosolization.`, 2: `Crushing is listed as a cause of aerosolization.`, 3: `Splitting is listed as a cause of aerosolization.`, 4: `A pet biting or crushing the tablet also aerosolizes drug.` }, flags: "None." };
Q.o4 = { lec: ONC, stem: `A 14-year-old MN cat has received chlorambucil for small cell lymphoma for 2 years. He now has severe thrombocytopenia that does not recover after the drug is stopped. Which complication does the lecture link to long-term use of this drug?`,
  options: ["Myelofibrosis", "Febrile neutropenia", "Sterile hemorrhagic cystitis", "Pulmonary fibrosis", "Cardiomyopathy"],
  why: `Severe, irreversible thrombocytopenia from myelofibrosis follows long-term use of drugs that affect bone marrow stem cells, such as chlorambucil and melphalan. These drugs are used in dogs and cats with long lifespans, such as small cell lymphomas, chronic leukemias, and myeloma.`,
  wrong: { 1: `Febrile neutropenia is neutropenia plus fever, not a lasting platelet problem.`, 2: `Sterile hemorrhagic cystitis is cyclophosphamide's unique toxicity.`, 3: `Pulmonary fibrosis is a unique toxicity of rabacfosadine.`, 4: `Cumulative cardiotoxicity (DCM) is linked to doxorubicin in dogs.` }, flags: "None." };
Q.o5 = { lec: ONC, stem: `A 7-year-old FS dog had a low-grade soft tissue sarcoma removed from the shoulder with complete histologic margins, and thoracic radiographs are normal. Which outcome of local control does the lecture list for this situation?`,
  options: ["Cure", "Local recurrence", "Distant metastasis", "Remission, not cure", "Partial response"],
  why: `The lecture's local control slide lists a completely excised low-grade soft tissue sarcoma as an example of cure. Recurrence is listed for an incompletely excised sarcoma, and metastasis for osteosarcoma and hemangiosarcoma.`,
  wrong: { 1: `Recurrence is the example for an incompletely excised sarcoma.`, 2: `Metastasis is the example for osteosarcoma and hemangiosarcoma.`, 3: `"Remission, not cure" describes chemotherapy for high-grade lymphoma.`, 4: `Partial remission is described as a success for TCC treatment, not this case.` }, flags: "None." };
// ---------- CYTOLOGY ----------
Q.c1 = { lec: CYTO, stem: `A 3-year-old MN cat has a draining fistula on the neck, and a sterile swab is collected from the tract for cytology. How should the swab be applied to the slide?`,
  options: ["Roll it along the slide", "Smear it back and forth", "Blot it, then touch", "Scrape it onto the slide", "Aspirate the tract first"],
  why: `Swabs from ear, vaginal, conjunctival, nasal, and fistula samples are rolled, not smeared, onto the slide.`,
  wrong: { 1: `The lecture says roll, not smear.`, 2: `Blotting then touching is the impression smear method for tissue.`, 3: `Scrapings are for firm or keratinized lesions.`, 4: `Aspiration is the fine-needle technique for masses.` }, flags: "None." };
Q.c2 = { lec: CYTO, stem: `A surgeon has just removed a 3 cm skin mass and wants an impression smear from the cut surface before the tissue goes for histopathology. What should be done first?`,
  options: ["Blot the cut surface", "Press it while still bloody", "Roll it like a swab", "Smear it with a scalpel", "Aspirate it with negative pressure"],
  why: `Impression smears come from ulcerated lesions, biopsies, or surgical specimens. The tissue is blotted to remove blood and then touched gently to the slide.`,
  wrong: { 1: `Blood on the surface dilutes the cells, which is why the lecture says to blot first.`, 2: `Rolling is the method for swabs.`, 3: `Scraping is for firm or keratinized lesions.`, 4: `Aspiration with negative pressure is an FNA technique and adds blood.` }, flags: "None." };
Q.c3 = { lec: CYTO, stem: `Cytology of an aspirate from a dog's limb mass shows spindle cells with marked anisokaryosis and is reported as a sarcoma. The owner wants to know the tumor's grade before deciding on treatment. Which sample is needed?`,
  options: ["Histopathology", "Repeat cytology", "PARR", "Flow cytometry", "Impression smear"],
  why: `Cytology is quick, cheap, and repeatable, but it shows less architecture and cannot always grade a tumor. Histopathology provides the grade, mitotic index, and vascular or lymphatic invasion.`,
  wrong: { 1: `A second aspirate has the same limits and cannot always grade.`, 2: `PARR assesses clonality of lymphoid cells.`, 3: `Flow cytometry types leukemias and lymphomas.`, 4: `An impression smear is still cytology.` }, flags: "None." };
Q.c4 = { lec: CYTO, stem: `An aspirate from a mass in a 10-year-old dog shows small clusters and rosettes of cells with many naked nuclei. Which tumor category best fits this pattern?`,
  options: ["Neuroendocrine", "Epithelial", "Mesenchymal", "Discrete round cell", "Melanocytic"],
  why: `The lecture's "other" neoplastic group lists neuroendocrine tumors as small clusters or rosettes with many naked nuclei.`,
  wrong: { 1: `Epithelial cells are cohesive polygonal cells with moderate to abundant cytoplasm.`, 2: `Mesenchymal cells are spindle cells with wispy cytoplasm in loose sheets or singly.`, 3: `Round cells are single, discrete cells in a highly cellular sample.`, 4: `Melanoma cells are individual or clustered and may contain pigment.` }, flags: "None." };
// ---------- BONE MARROW ----------
Q.b1 = { lec: BM, stem: `A 7-year-old MC dog with stage V multicentric lymphoma has HCT 26% (RI 37-55%) with no reticulocyte response and platelets 85 × 10³/µL (RI 200-500). Which mechanism does the lecture give for these cytopenias?`,
  options: ["Neoplastic replacement", "Immune-mediated aplasia", "Severe inflammatory demand", "Myeloid hyperplasia", "Viral marrow hypoplasia"],
  why: `Replacement of bone marrow with neoplasia, such as lymphoid neoplasia, decreases normal cell lines. Clones overcrowd the marrow and displace normal cells, which is the lecture's answer to why red cells and platelets fall in lymphoma.`,
  wrong: { 1: `Immune-mediated disease is listed as a cause of aplasia, not the lymphoma mechanism.`, 2: `Inflammatory demand applies to gram-negative infection and parvovirus.`, 3: `Myeloid hyperplasia raises cell counts.`, 4: `Viral infections cause hypoplasia, but this dog's marrow holds lymphoma.` }, flags: "Case values are supplied." };
Q.b2 = { lec: BM, stem: `A pathologist reviewing a bone marrow aspirate with good spicules is asked to judge the marrow's cellularity. What is cellularity based on?`,
  options: ["Cell-to-fat ratio", "Blast percentage", "Peripheral reticulocyte count", "Megakaryocyte count", "Iron stores"],
  why: `Cellularity is the ratio of hematopoietic cells to fat, judged in bone spicules. It varies with age, and all cell lines are also evaluated for maturation and morphology.`,
  wrong: { 1: `Blast percentage is used to judge acute leukemia, not cellularity.`, 2: `Reticulocytes show a marrow response in blood.`, 3: `Megakaryocytes are one line evaluated for maturation and morphology.`, 4: `Iron stores are checked with Prussian blue.` }, flags: "None." };
Q.b3 = { lec: BM, stem: `A 9-year-old FS dog with a bacterial infection has a neutrophilia with a left shift, and marrow shows myeloid hyperplasia with orderly maturation. Which other CBC finding does the lecture lead you to expect?`,
  options: ["Nonregenerative anemia", "Marked regenerative anemia", "Blasts in blood", "Erythrocytosis", "Thrombocythemia"],
  why: `The lecture lists infections and inflammatory diseases under increased cell concentrations, with myeloid hyperplasia (orderly maturation or left shift), megakaryocytic hyperplasia, and an expected nonregenerative anemia.`,
  wrong: { 1: `A regenerative anemia would mean no marrow examination was needed.`, 2: `Blasts in blood suggest leukemia.`, 3: `Primary erythrocytosis is a chronic myeloproliferative disease.`, 4: `Thrombocythemia is a chronic myeloproliferative disease.` }, flags: "None." };
Q.b4 = { lec: BM, stem: `Marrow from a 10-year-old dog is infiltrated by neoplastic plasma cells, and the pathologist diagnoses multiple myeloma. Into which group does the lecture's lineage chart place this neoplasm?`,
  options: ["Lymphoproliferative disease", "Myeloproliferative disease", "Erythroid leukemia", "Megakaryoblastic leukemia", "Acute myelomonocytic leukemia"],
  why: `The chart places lymphocytes and plasma cells under lymphoproliferative disease (LPD): lymphocytes give lymphoma and lymphoid leukemia, and plasma cells give multiple myeloma and extramedullary plasmacytoma.`,
  wrong: { 1: `MPD covers erythroid, myeloid, and megakaryocytic lines.`, 2: `Erythroid leukemia is a myeloproliferative disease.`, 3: `Megakaryoblastic leukemia is an acute myeloproliferative leukemia.`, 4: `Myelomonocytic leukemia is an acute myeloid leukemia.` }, flags: "None." };
Q.b5 = { lec: BM, stem: `A 6-year-old MN dog with septic peritonitis from a gram-negative bacterial infection has a severe neutropenia. Which explanation does the lecture give for decreased cells in this setting?`,
  options: ["Demand outstrips supply", "Fibrous marrow replacement", "Leukemic overcrowding", "Myeloid hyperplasia", "Lack of marrow precursors"],
  why: `Severe inflammatory diseases, such as gram-negative bacterial infections and parvovirus, cause decreased counts because demand outstrips the bone marrow's ability to respond.`,
  wrong: { 1: `Fibrosis replacing marrow is a separate cause of decreased cells.`, 2: `Clones overcrowding marrow describes leukemia.`, 3: `Myeloid hyperplasia raises counts.`, 4: `Lack of precursors describes aplasia or hypoplasia from viral or immune-mediated disease.` }, flags: "None." };
// ---------- LYMPHOMA ----------
Q.l1 = { lec: LSA, stem: `A 5-year-old MC dog from a tick-endemic area has generalized lymphadenopathy and positive Ehrlichia serology. Node cytology is equivocal, and PARR shows a monoclonal population. Which is the best interpretation of the PARR result?`,
  options: ["Possible false positive", "Confirmed lymphoma", "Polyclonal reactive response", "Confirmed B-cell lymphoma", "Normal immune diversity"],
  why: `A monoclonal PARR result usually indicates cancer, but the lymphoma lecture warns that false positives occur and to think of tick-borne diseases. The bone marrow lecture adds that monoclonal populations are occasionally hyperplastic.`,
  wrong: { 1: `Monoclonal results can be false positives with tick-borne disease.`, 2: `A monoclonal result is not polyclonal.`, 3: `The result does not confirm lymphoma or its type here.`, 4: `Normal immune diversity gives a polyclonal result.` }, flags: "None." };
Q.l2 = { lec: LSA, stem: `A 12-year-old FS cat has a gastric mass, enlarged mesenteric nodes, and hepatosplenomegaly. Cytology shows large granular lymphoma. With chemotherapy, what median survival does the alimentary lymphoma table give?`,
  options: ["6-12 weeks", "6 months", "1.5-3 years", "1.5-2 years", "Over 1 year"],
  why: `Large granular lymphoma is about 10% of feline GI lymphoma, with a rapid course, diagnosis by cytology, and a low response. Its median survival with chemotherapy is 6-12 weeks.`,
  wrong: { 1: `Six months is the intermediate- or high-grade figure.`, 2: `1.5-3 years is the low-grade figure.`, 3: `1.5-2 years is nasal lymphoma with radiation alone.`, 4: `Over 1 year applies to cats in complete remission.` }, flags: "None." };
Q.l3 = { lec: LSA, stem: `A 10-year-old MN golden retriever has slowly enlarging peripheral nodes and is otherwise well. Node cytology shows over 85% small lymphocytes, many with hand-mirror cytoplasm, and flow cytometry identifies T zone lymphoma. Which management approach fits?`,
  options: ["Monitor, treat as needed", "Immediate CHOP-based induction", "Single-agent doxorubicin now", "Radiation therapy to nodes", "Prednisone before staging"],
  why: `T zone lymphoma is the common indolent (small cell) type, and responses are slow and often incomplete. The NAVLE review says low-grade lymphoma is often monitored, treated when needed with oral chronic therapy, and carries long lifetimes.`,
  wrong: { 1: `CHOP is the best protocol for high-grade lymphoma.`, 2: `Doxorubicin is a high-grade option.`, 3: `Radiation is for solitary disease such as nasal lymphoma.`, 4: `Prednisone before diagnosis and consultation is discouraged.` }, flags: "None." };
Q.l4 = { lec: LSA, stem: `A 7-year-old MN dog with lymphoma has ionized hypercalcemia. Which tumor feature does the lecture most link to this paraneoplastic syndrome?`,
  options: ["T-cell immunophenotype", "B-cell immunophenotype", "Indolent small cell type", "Substage a status", "Alimentary location"],
  why: `Hypercalcemia occurs in 40% of dogs with mediastinal or T-cell lymphoma, mediated by PTHrp. Anemia is the most common paraneoplastic syndrome, and fever, cachexia, and neuropathies also occur.`,
  wrong: { 1: `B cell is linked to a better prognosis, not hypercalcemia.`, 2: `Indolent T zone lymphoma is not the type linked to hypercalcemia.`, 3: `Substage a is a positive prognostic factor.`, 4: `GI location is a negative prognostic factor, not the hypercalcemia link.` }, flags: "None." };
Q.l5 = { lec: LSA, stem: `A 2-year-old MN domestic shorthair cat has a cranial mediastinal mass and generalized peripheral lymphadenopathy, and cytology shows lymphoma. In which feline anatomic category does this fall?`,
  options: ["Peripheral nodal form", "Alimentary form", "Extranodal form", "Large granular form", "Low-grade small cell form"],
  why: `The peripheral or nodal form of feline lymphoma is uncommon, usually seen in young cats, and includes primary multicentric and mediastinal disease.`,
  wrong: { 1: `Alimentary lymphoma is the most common form, in the GI tract.`, 2: `Extranodal sites are nasal, renal, CNS, laryngeal, cutaneous, and ocular.`, 3: `Large granular lymphoma is an alimentary type.`, 4: `Low-grade small cell is a grade, mostly alimentary.` }, flags: "None." };
// ---------- SARCOMAS ----------
Q.s1 = { lec: SARC, stem: `A 9-year-old MN Rottweiler has osteosarcoma of the distal radius with normal thoracic radiographs. Before amputation, the owner asks about prognosis. Which finding is a negative prognostic factor?`,
  options: ["High serum ALP", "Mandibular location", "Distal limb location", "Orbital location", "Normal monocyte count"],
  why: `The prognostic table lists lymph node metastasis, high ALP, monocytes over 400/µL, and proximal humerus, rib, scapula, or vertebral location as negative. Mandible, orbit, and sites distal to the carpus or tarsus are positive.`,
  wrong: { 1: `Mandibular location is a positive factor.`, 2: `Distal to the carpus or tarsus is positive.`, 3: `Orbital location is positive.`, 4: `Monocytes over 400/µL are negative; a normal count is not.` }, flags: "None." };
Q.s2 = { lec: SARC, stem: `The owner of a dog with appendicular osteosarcoma declines amputation. The plan is palliative radiation plus an IV infusion that is renally excreted and used with radiation for pain. Which drug is this?`,
  options: ["Zoledronate", "Carboplatin", "Doxorubicin", "Toceranib (Palladia)", "Lomustine (CCNU)"],
  why: `Pamidronate and zoledronate are bisphosphonates given by IV infusion, excreted by the kidneys, and used with radiation as local therapy for osteosarcoma pain.`,
  wrong: { 1: `Carboplatin is systemic therapy and gives no local control.`, 2: `Doxorubicin is used for HSA and sarcomas.`, 3: `Toceranib is an oral small molecule inhibitor.`, 4: `Lomustine is a lymphoma rescue drug that crosses the blood-brain barrier.` }, flags: "None." };
Q.s3 = { lec: SARC, stem: `A 9-year-old FS dog has a small red nodule on the ventral abdomen. Excisional histopathology shows hemangiosarcoma confined to the dermis, and staging is clear. What is the treatment for this stage?`,
  options: ["Surgery alone", "Surgery plus chemotherapy", "Splenectomy", "Radiation alone", "Doxorubicin alone"],
  why: `Stage I cutaneous HSA is confined to the dermis, caused by UV light, with uncommon metastasis, and is treated with surgery. Stages II and III invade deeper, metastasize commonly, and add chemotherapy.`,
  wrong: { 1: `Surgery plus chemotherapy is for stages II and III.`, 2: `Splenectomy treats splenic HSA.`, 3: `Radiation is not the listed stage I treatment.`, 4: `Chemotherapy is added only for deeper stages.` }, flags: "None." };
Q.s4 = { lec: SARC, stem: `A clinic is updating its feline vaccination protocol to reduce injection site sarcoma risk. Where should the FeLV vaccine be given?`,
  options: ["Distal left hind limb", "Distal right hind limb", "Distal right forelimb", "Interscapular region", "Proximal left hind limb"],
  why: `The guidelines on the slide: rabies distal right hind limb, FeLV distal left hind limb, all others distal right forelimb, as distal as possible, never interscapular. Record the site, vaccine type, and serial number.`,
  wrong: { 1: `Distal right hind limb is the rabies site.`, 2: `Distal right forelimb is for all other vaccines.`, 3: `No feline vaccines go in the interscapular region.`, 4: `Vaccines go as distal as possible.` }, flags: "None." };
Q.s5 = { lec: SARC, stem: `An owner reviewing a dog's soft tissue sarcoma histopathology report asks which reported feature best predicts the chance of metastasis. Which is it?`,
  options: ["Histologic grade", "Histologic margins", "Pseudoencapsulation", "Tissue of origin", "Fascial plane spread"],
  why: `The lecture states that histopathologic grade predicts metastasis and histologic margins predict recurrence. Grade I and II sarcomas metastasize in under 20% of cases and grade III in 40%.`,
  wrong: { 1: `Margins predict recurrence, not metastasis.`, 2: `Pseudoencapsulation is a gross feature of all these sarcomas.`, 3: `Tissue of origin names the sarcoma type.`, 4: `Spread along fascial planes explains local infiltration.` }, flags: "None." };
// ---------- LARGE ANIMAL ----------
Q.a1 = { lec: LA, stem: `An older horse with weight loss has an increased total calcium on chemistry. Before investigating a paraneoplastic cause, which step does the lecture's laboratory table recommend?`,
  options: ["Ionized calcium", "Serum albumin trend", "Abdominal imaging", "Effusion cytology", "Repeat blood smear"],
  why: `For hypercalcemia, the table lists paraneoplastic or other causes and says to confirm ionized calcium and investigate. None of the laboratory changes is specific for neoplasia.`,
  wrong: { 1: `Albumin and globulins are assessed for losses, inflammation, and hydration.`, 2: `Imaging localizes organ dysfunction.`, 3: `Fluid cytology evaluates an effusion.`, 4: `Trending the CBC and smear is the step for anemia.` }, flags: "None." };
Q.a2 = { lec: LA, stem: `An 8-month-old beef heifer from a BLV-negative herd has generalized lymphadenopathy, and node aspirate confirms lymphoma. Which form of bovine lymphoma fits best?`,
  options: ["Juvenile multicentric form", "Enzootic BLV-associated form", "Thymic form", "Cutaneous form", "Ocular SCC"],
  why: `Sporadic forms (juvenile multicentric, thymic, and cutaneous) occur independently of BLV, while the enzootic form is BLV-associated, usually in adults. A young, BLV-negative animal with generalized nodes fits the juvenile multicentric form.`,
  wrong: { 1: `The enzootic form is BLV-associated, usually in adult cattle.`, 2: `The thymic form is sporadic but named for the thymus.`, 3: `The cutaneous form is sporadic but involves skin.`, 4: `Ocular SCC is an epithelial eye tumor.` }, flags: "None." };
Q.a3 = { lec: LA, stem: `A 4-year-old ewe has progressive weight loss and respiratory difficulty, with prominent lung fluid, and ultrasound shows lung lesions. Which virus is associated with this tumor?`,
  options: ["JSRV", "BLV", "EHV-1", "PRRSV", "PCV2"],
  why: `Ovine pulmonary adenocarcinoma is a JSRV-associated epithelial lung tumor of sheep (rarely goats) with progressive weight loss, respiratory difficulty, and prominent lung fluid. Ultrasound locates the lesions, and histology confirms.`,
  wrong: { 1: `BLV is associated with enzootic bovine lymphoma.`, 2: `EHV-1 causes equine respiratory disease and EHM.`, 3: `PRRSV is a swine fever differential.`, 4: `PCV2 is a swine fever differential.` }, flags: "None." };
Q.a4 = { lec: LA, stem: `An older beef cow with limited pigment around the eyes has a raised, ulcerated lower eyelid lesion. Cytology shows atypical squamous cells with keratinization and inflammation. When assessing the lesion's extent, what should be examined?`,
  options: ["Regional nodes", "BLV antibody status", "Bone marrow aspirate", "Ionized calcium", "Abdominal ultrasound"],
  why: `Bovine ocular SCC is suspected in an older animal with a persistent ocular lesion, with UV exposure and limited pigmentation adding risk. Histology confirms it, and regional nodes are examined when assessing extent.`,
  wrong: { 1: `BLV status relates to lymphoma.`, 2: `Marrow sampling is not part of SCC assessment.`, 3: `Ionized calcium confirms hypercalcemia.`, 4: `Imaging localizes organ disease, not ocular extent.` }, flags: "None." };
Q.a5 = { lec: LA, stem: `Peritoneal fluid from a horse with colic contains marked inflammation and some large cells with big nuclei and a mitotic figure. Which interpretation is most appropriate?`,
  options: ["Atypia may be reactive", "Malignancy is confirmed", "Diagnostic of carcinoma", "Mitoses prove neoplasia", "Inflammation excludes tumor"],
  why: `The pitfalls slide warns that marked inflammation causes reactive atypia that can mimic malignancy, and that large nuclei and mitoses also occur in reactive cells, such as equine mesothelial cells.`,
  wrong: { 1: `Atypia must be interpreted in context.`, 2: `The cells may be reactive.`, 3: `Mitoses occur in reactive cells too.`, 4: `Inflammation and neoplasia can occur together.` }, flags: "None." };
// ---------- CBL ----------
Q.f1 = { lec: CBL, stem: `A horse returns from a large rodeo with fever and serous nasal discharge and, 2 days later, develops hind-limb ataxia. Which test best confirms the suspected virus?`,
  options: ["Nasal swab and blood PCR", "Coggins test (AGID)", "IgM ELISA or paired serology", "Blood smear", "cELISA serology"],
  why: `The CBL table lists EHV-1 as a highly contagious respiratory virus causing fever, respiratory signs, abortion, and occasionally neurologic disease, diagnosed by PCR on a nasal swab or blood.`,
  wrong: { 1: `The Coggins test is for EIA.`, 2: `IgM ELISA is for the mosquito-borne encephalitides.`, 3: `Blood smears detect Anaplasma or piroplasms.`, 4: `cELISA is for piroplasmosis.` }, flags: "None." };
Q.f2 = { lec: CBL, stem: `A horse with equine herpesvirus myeloencephalopathy is receiving IV fluids and NSAIDs. Which finding most worsens the prognosis?`,
  options: ["Recumbency", "Fever", "Serous nasal discharge", "Mild ataxia while standing", "Recent show exposure"],
  why: `The CBL states that prognosis is worse if the horse is recumbent. Of horses with EHM that do not respond to supportive care, 15-30% die or are euthanized, while 68% of survivors return to previous use.`,
  wrong: { 1: `Fever is part of EHV-1 infection.`, 2: `Nasal discharge reflects respiratory infection.`, 3: `Standing horses fare better than recumbent ones.`, 4: `Exposure explains infection, not prognosis.` }, flags: "None." };
Q.f3 = { lec: CBL, stem: `A farmer's growers, intended for slaughter after 6 months of age, are treated for suspected erysipelas. Which property of procaine penicillin G was a reason for choosing it?`,
  options: ["Short withdrawal time", "Gram-negative spectrum", "Oral in-feed use", "Culture-proven sensitivity", "Single lifetime dose"],
  why: `PPG was chosen because it is effective against gram-positive bacteria, long acting, licensed in food animals, cheap, and has short withdrawals. It is given IM once daily for 5 consecutive days.`,
  wrong: { 1: `PPG targets gram-positive bacteria such as erysipelas.`, 2: `It is given IM once daily.`, 3: `Treatment response, not culture, guided this case.`, 4: `It is given for 5 consecutive days.` }, flags: "None." };
Q.f4 = { lec: CBL, stem: `After an erysipelas outbreak, a smallholder who borrows a boar each year to serve his sows asks how to reduce the chance of disease entering again. Which measure fits the CBL?`,
  options: ["Artificial insemination", "Visiting boar service", "Mass antibiotic treatment", "Delaying the health plan", "Mixing in new stock"],
  why: `The CBL asks whether the visiting boar introduced infection and suggests artificial insemination instead of bringing in a boar, plus avoiding new animals and general biosecurity.`,
  wrong: { 1: `The visiting boar may have introduced infection.`, 2: `The CBL monitors temperatures and treats febrile pigs.`, 3: `The CBL recommends reviewing the herd health plan.`, 4: `New animals can introduce disease.` }, flags: "None." };
// ---------- NAVLE REVIEW ----------
Q.n1 = { lec: NAV, stem: `A dog with lymphoma is prescribed verdinexor (Laverdia-CA1) as an oral at-home treatment. What is its mechanism of action?`,
  options: ["XPO1 (CRM1) inhibition", "Tyrosine kinase inhibition", "DNA synthesis inhibition", "Tyrosinase vaccination", "Local inflammation and necrosis"],
  why: `Verdinexor inhibits XPO1 (CRM1), which cancer cells use to export tumor suppressor proteins (p53, p27) from the nucleus. Blocking it keeps those proteins in the nucleus and increases their action.`,
  wrong: { 1: `Toceranib inhibits receptor tyrosine kinases.`, 2: `Rabacfosadine inhibits DNA synthesis and repair.`, 3: `Oncept targets tyrosinase.`, 4: `Tigilanol tiglate (Stelfonta) causes local inflammation and necrosis.` }, flags: "None." };
Q.n2 = { lec: NAV, stem: `A dog with lymphoma is due for another doxorubicin dose, and the owner asks why the clinic tracks the total amount given over time. Which unique toxicity is cumulative dose-related?`,
  options: ["Dilated cardiomyopathy", "Sterile hemorrhagic cystitis", "Hepatotoxicity", "Peripheral neuropathy", "Pulmonary fibrosis"],
  why: `Doxorubicin's common toxicity is GI, and its unique toxicity is cumulative dose-related cardiotoxicity (DCM) in dogs. It is also a severe tissue vesicant.`,
  wrong: { 1: `Sterile hemorrhagic cystitis is cyclophosphamide's.`, 2: `Liver toxicity is lomustine's.`, 3: `Peripheral neuropathy is vincristine's.`, 4: `Pulmonary fibrosis is rabacfosadine's.` }, flags: "None." };
Q.n3 = { lec: NAV, stem: `A 13-year-old cat that wears a flea collar, eats mostly canned tuna, and lives with a smoker has an oral mass. Which tumor is most common in the feline oral cavity?`,
  options: ["SCC", "Melanoma", "LSA", "Fibrosarcoma", "Basal cell tumor"],
  why: `The review lists SCC as the most common oral tumor in cats and melanoma in dogs. Flea collars, high intake of canned tuna or canned food, and household tobacco smoke are feline oral SCC risk factors.`,
  wrong: { 1: `Melanoma is the most common oral tumor in dogs.`, 2: `LSA is the most common feline gastric and intestinal tumor.`, 3: `Fibrosarcoma is an oral tumor listed for radiation, not the most common in cats.`, 4: `Basal cell tumor is the common feline skin tumor.` }, flags: "None." };
Q.n4 = { lec: NAV, stem: `A clinic has only air-dried, stained aspirate slides from a dog's enlarged node, and the oncologist wants clonality and B- versus T-cell type. Which test can be run on these slides?`,
  options: ["PARR on the slides", "Flow cytometry on the slides", "Repeat cytology only", "Bone marrow staging", "Prednisone response trial"],
  why: `PARR can be run on slides because the cells do not need to be alive, and it confirms the diagnosis and provides B versus T. Flow cytometry needs live cells.`,
  wrong: { 1: `Flow cytometry needs live cells; dead cells cause non-specific uptake.`, 2: `Cytology alone does not give clonality.`, 3: `Marrow staging does not type the node.`, 4: `Prednisone before diagnosis is discouraged.` }, flags: "None." };
Q.n5 = { lec: NAV, stem: `A dog with high-grade lymphoma finished a CHOP protocol in remission, went off treatment, and relapsed 6 months later. If CHOP is used again to re-induce, about what response rate does the review give?`,
  options: ["75%", "Under 25%", "About 30%", "About half", "Over 85%"],
  why: `When a dog comes out of remission, it can be re-induced with CHOP, with a 75% response rate for the second CHOP, or moved to a new protocol or prednisone alone.`,
  wrong: { 1: `Under 25% resembles the 23% response of doxorubicin for nonresectable sarcoma.`, 2: `About 30% is the TCC and large granular lymphoma figure.`, 3: `About half applies when refractory to CHOP.`, 4: `86% is the share of hemoabdomens from splenic masses.` }, flags: "None." };
Q.n6 = { lec: NAV, stem: `A dog's nausea after chemotherapy did not respond to ondansetron, a 5-HT3 antagonist acting at the chemoreceptor trigger zone. Which antiemetic acts centrally as an NK-1 antagonist?`,
  options: ["Maropitant", "Dolasetron", "Metronidazole", "Crofelemer", "Loperamide"],
  why: `Maropitant is a central NK-1 antagonist, while ondansetron and dolasetron are 5-HT3 antagonists at the CTZ. If nausea is moderate to severe, consider a dose reduction.`,
  wrong: { 1: `Dolasetron is a 5-HT3 antagonist like ondansetron.`, 2: `Metronidazole is for diarrhea.`, 3: `Crofelemer is for diarrhea.`, 4: `Loperamide is an antidiarrheal the review says not to recommend.` }, flags: "None." };
Q.n7 = { lec: NAV, stem: `A 7-year-old flat-coated retriever has a firm mass, and cytology suggests a malignant tumor. Which tumor type is this breed listed as being at increased risk for?`,
  options: ["Histiocytic sarcoma", "Osteosarcoma", "Urothelial carcinoma", "Anal sac carcinoma", "Oral melanoma"],
  why: `The review lists histiocytic sarcoma risk in flat-coated retrievers, Rottweilers, and miniature schnauzers.`,
  wrong: { 1: `OSA risk breeds include St. Bernard, Great Dane, Rottweiler, and greyhound.`, 2: `TCC risk breeds include Scotties, Shelties, and Westies.`, 3: `AGASCA risk breeds include spaniels and GSDs.`, 4: `Oral melanoma risk includes cockers and miniature poodles.` }, flags: "None." };

const order = [
  "o1","s1","n1","b1","l1","a1","c1","f1",
  "n2","o2","s2","l2","b2","a2","n3","c2",
  "o3","f2","s3","l3","n4","b3","a3","c3",
  "o4","n5","f3","s4","b4","l4","a4","n6",
  "c4","o5","f4","s5","b5","l5","a5","n7",
];
const pos = [2,0,3,1,4, 1,4,0,3,2, 3,2,4,0,1, 4,1,2,0,3, 0,3,1,4,2, 2,4,3,1,0, 1,0,4,2,3, 3,2,0,4,1];
const qs = order.map((k, i) => {
  const q = Q[k], p = pos[i];
  const idx = [1, 2, 3, 4]; idx.splice(p, 0, 0);
  const wrong = {}; idx.forEach((o, n) => { if (o) wrong[n] = q.wrong[o]; });
  return { lec: q.lec, stem: q.stem, options: idx.map((o) => q.options[o]), correct: p, why: q.why, wrong, flags: q.flags, key: k };
});
module.exports = { qs };
