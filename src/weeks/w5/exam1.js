// Week 5 Exam Mode: 40 questions, correct-first then placed
const { EPI, CATVEC, EQVEC, CAVIR, LAANEM, PAVIR, BACT, CBL } = require("./lec");
const Q = {};
// ---------- VIRAL FAMILIES ----------
Q.e1 = { lec: EPI, stem: `A stallion is a carrier of a virus that causes abortion and limb edema, and the same family includes porcine reproductive and respiratory syndrome virus. Which family is this?`,
  options: ["Arteriviridae", "Herpesviridae", "Coronaviridae", "Togaviridae", "Paramyxoviridae"],
  why: `Equine arteritis virus (the cause of EVA) and PRRS virus are both in the Arteriviridae. EAV replicates in endothelial cells, causing edema, hemorrhage, and abortion.`,
  wrong: { 1: `Herpesviridae includes EHV-1, which also causes abortion, but not PRRS.`, 2: `Coronaviridae includes FIP and TGE.`, 3: `Togaviridae includes EEE and WEE.`, 4: `Paramyxoviridae includes distemper and Newcastle disease.` }, flags: "None." };
Q.e2 = { lec: EPI, stem: `Bovine viral diarrhea virus, classical swine fever virus, and border disease virus of sheep share which genus?`,
  options: ["Pestivirus", "Flavivirus", "Morbillivirus", "Aphthovirus", "Orbivirus"],
  why: `BVD, classical swine fever (hog cholera), and border disease are pestiviruses in the Flaviviridae. Flavivirus is a separate genus in the same family that includes West Nile virus.`,
  wrong: { 1: `Flavivirus is the same family but a different genus (WNV, yellow fever).`, 2: `Morbillivirus includes distemper.`, 3: `Aphthovirus is FMD.`, 4: `Orbivirus is BTV and AHS.` }, flags: "None." };
Q.e3 = { lec: EPI, stem: `A horse in Florida develops encephalitis in summer, and a mosquito-borne alphavirus is identified. To which family does this virus belong?`,
  options: ["Togaviridae", "Flaviviridae", "Rhabdoviridae", "Reoviridae", "Bunyaviridae"],
  why: `Eastern, Western, and Venezuelan equine encephalitis viruses are alphaviruses in the Togaviridae. West Nile, another mosquito-borne cause of equine encephalitis, is a Flaviviridae.`,
  wrong: { 1: `Flaviviridae includes WNV, not alphaviruses.`, 2: `Rhabdoviridae includes rabies.`, 3: `Reoviridae includes orbiviruses.`, 4: `Schmallenberg is an orthobunyavirus, not an alphavirus.` }, flags: "Bunyaviridae family name is general knowledge (lecture names orthobunyavirus)." };
Q.e4 = { lec: EPI, stem: `Why do influenza A viruses of birds, pigs, horses, and people change so quickly that vaccines must be updated?`,
  options: ["Segmented RNA genome", "Stable double-stranded DNA genome, few errors", "Lack of an envelope", "Latency in neurons", "Integration into host DNA"],
  why: `Influenza A is an Orthomyxoviridae with a segmented RNA genome. Segments can reassort between strains co-infecting one host, and RNA replication is error-prone, so the virus evolves fast. The lecture poses this as its family question.`,
  wrong: { 1: `Influenza is an RNA virus.`, 2: `Influenza is enveloped.`, 3: `Neuronal latency is a herpesvirus trait.`, 4: `Integration is a retrovirus trait.` }, flags: "Mechanism (reassortment, mutation) is general knowledge; the slide asks the question." };
Q.e5 = { lec: EPI, stem: `Pseudorabies (Aujeszky's disease) of pigs, feline viral rhinotracheitis, and infectious bovine rhinotracheitis are all caused by members of which subfamily?`,
  options: ["Alphaherpesvirinae", "Gammaherpesvirinae", "Betaherpesvirinae", "Paramyxovirinae", "Orthopoxvirinae (poxviruses)"],
  why: `The lecture lists pseudorabies, FHV-1, BHV-1, and EHV-1 and EHV-4 in the Alphaherpesvirinae. Gammaherpesvirinae includes EHV-2 and EHV-5, and Betaherpesvirinae includes the cytomegaloviruses.`,
  wrong: { 1: `Gammaherpesvirinae includes EHV-2 and EHV-5.`, 2: `Betaherpesvirinae includes cytomegaloviruses.`, 3: `Paramyxovirinae includes distemper and parainfluenza.`, 4: `Poxviruses include orf and lumpy skin disease.` }, flags: "Orthopoxvirinae is not a lecture subfamily name (general distractor)." };
// ---------- PRODUCTION ANIMAL VECTORS ----------
Q.v1 = { lec: CATVEC, stem: `A Culicoides-borne virus is usually subclinical in cattle, yet cattle matter greatly in its epidemiology because they stay viremic for a long time. Sheep and deer can die. Which virus is this?`,
  options: ["Bluetongue virus", "Lumpy skin disease virus", "Louping ill virus", "Schmallenberg virus", "Bovine leukemia virus"],
  why: `Bluetongue infection in cattle is usually subclinical (except BTV-8), but their prolonged viremia makes them important for spread to sheep, deer, and wild ruminants. BTV is reportable, and diagnosis is by PCR during disease or ELISA after seroconversion.`,
  wrong: { 1: `LSD is spread by biting insects and causes skin nodules in cattle.`, 2: `Louping ill is a tick-borne flavivirus of sheep.`, 3: `Schmallenberg causes congenital defects; prolonged cattle viremia is the BTV point.`, 4: `BLV is spread by blood transfer, not Culicoides.` }, flags: "None." };
Q.v2 = { lec: CATVEC, stem: `An alpaca on a farm bordering woods full of white-tailed deer develops ascending hind limb weakness, then forelimb weakness, and occasional circling. CSF shows eosinophilia. What is the most likely cause?`,
  options: ["Parelaphostrongylus tenuis", "Tick paralysis from heavy infestation", "Rabies", "West Nile virus", "Listeriosis"],
  why: `The meningeal worm P. tenuis passes from deer (L1 in feces) to snails, which camelids eat. Clinical signs begin 45-53 days later with ascending paralysis (hind limbs first) and inconsistent neurologic signs. CSF may show eosinophilia. Treat with fenbendazole, with or without steroids, and prevent by keeping out deer and snails and using monthly injectable avermectins.`,
  wrong: { 1: `Tick paralysis is a differential but would not give CSF eosinophilia.`, 2: `Rabies is rapidly progressive and fatal.`, 3: `WNV affects mainly horses and birds.`, 4: `Listeriosis is a general-knowledge differential with cranial nerve signs.` }, flags: "Listeriosis is a general-knowledge distractor." };
Q.v3 = { lec: CATVEC, stem: `Lambs grazing upland pasture in Scotland develop fever, then tremors, ataxia, and a leaping gait, and up to 60% of affected lambs die. Ixodes ricinus ticks are abundant. Which disease is most likely?`,
  options: ["Louping ill", "Bluetongue", "Tick-borne fever only", "Schmallenberg disease", "Copper deficiency"],
  why: `Louping ill is an acute tick-borne flavivirus of sheep, transmitted by Ixodes ricinus in the British Isles and Ireland. It causes biphasic fever, then neurologic signs with a characteristic leaping gait; lamb mortality can reach 60%. Co-infection with tick-borne fever increases flock mortality.`,
  wrong: { 1: `BTV is midge-borne and causes vascular signs.`, 2: `Tick-borne fever can co-infect but does not cause this neuro picture alone.`, 3: `Schmallenberg is midge-borne and causes congenital defects.`, 4: `Copper deficiency is a general-knowledge differential, not tick-borne.` }, flags: "Copper deficiency (swayback) is general knowledge." };
Q.v4 = { lec: CATVEC, stem: `A rancher is buying replacement cattle to move into an area where Anaplasma marginale is endemic. When is the best time to introduce them?`,
  options: ["While young", "As mature cows", "As pregnant heifers", "During peak tick season", "Never; Anaplasma cannot be controlled"],
  why: `Calves under 2 years are infected subclinically, while adults over 2 suffer 30-50% mortality. Moving cattle into endemic areas while young lets them become immune carriers with little disease. Combine with tick and insect control and avoiding blood transfer.`,
  wrong: { 1: `Adults have the highest mortality.`, 2: `Pregnant adults risk severe disease and abortion.`, 3: `Peak tick season increases exposure for naive cattle.`, 4: `Prevention and treatment options exist.` }, flags: "None." };
Q.v5 = { lec: CATVEC, stem: `Cattle in a vaccinated herd overseas develop fever, reduced milk yield, and firm raised nodules over the skin. Biting insects are abundant. The virus does not infect people. Which is the most likely cause?`,
  options: ["Lumpy skin disease", "Pseudocowpox", "Bovine papillomavirus", "Dermatophilosis (rain scald)", "Orf (contagious ecthyma)"],
  why: `Lumpy skin disease is a highly infectious capripoxvirus of cattle and buffalo, spread mainly by biting insects such as the stable fly, causing nodules, fever, and reduced milk. It is not zoonotic, has no specific treatment, and is controlled by vaccination and vector control.`,
  wrong: { 1: `Pseudocowpox is a parapoxvirus that is zoonotic and affects teats.`, 2: `Papillomas are warts without fever.`, 3: `Dermatophilosis is bacterial (general knowledge).`, 4: `Orf is a zoonotic parapox of sheep and goats.` }, flags: "Dermatophilosis and pseudocowpox teat lesions are general knowledge." };
// ---------- EQUINE VECTOR + VIRUSES ----------
Q.h1 = { lec: EQVEC, stem: `A stud farm wants to know whether a new stallion is a long-term carrier of equine viral arteritis before breeding. Which test is most appropriate?`,
  options: ["PCR on semen", "PCR on nasal swab", "Single serum titer", "Coggins test", "Virus isolation from feces"],
  why: `Stallions can become lifelong EVA carriers, shedding virus in semen. Carriers are detected by PCR on semen, while outbreaks use paired serology and PCR on nasal secretions or aborted fetal tissue. The MLV vaccine titer cannot be told apart from natural infection.`,
  wrong: { 1: `Nasal PCR detects acute shedding, not carriers.`, 2: `A titer cannot separate vaccination from infection.`, 3: `Coggins tests for EIA.`, 4: `EAV is not tested in feces.` }, flags: "None." };
Q.h2 = { lec: EQVEC, stem: `An adult horse in Minnesota in October has a fever of 41°C, limb edema, icterus, and petechiae. CBC shows marked thrombocytopenia and leukopenia, and inclusions are seen in neutrophils. Which agent is most likely?`,
  options: ["Anaplasma phagocytophilum", "Neorickettsia risticii", "Theileria equi", "Borrelia burgdorferi", "Equine infectious anemia virus"],
  why: `Equine granulocytic anaplasmosis (A. phagocytophilum, from Ixodes ticks) causes fever, stiffness, limb edema, anorexia, icterus, and petechiae, with leukopenia and thrombocytopenia more pronounced in horses than other species. Diagnose by PCR or Giemsa stain while febrile, and treat with oxytetracycline.`,
  wrong: { 1: `N. risticii causes Potomac fever with diarrhea.`, 2: `T. equi infects red cells.`, 3: `Borrelia causes neuro, uveitis, and skin forms.`, 4: `EIA causes anemia and thrombocytopenia but no neutrophil inclusions.` }, flags: "None." };
Q.h3 = { lec: EQVEC, stem: `A horse in South Africa develops high fever, severe dyspnea, frothy nasal discharge, and swelling above the eyes, and dies within days. Culicoides are abundant. Which disease is most likely?`,
  options: ["African horse sickness", "Equine influenza, epidemic strain", "Hendra virus infection", "Equine herpesvirus 1", "Glanders"],
  why: `AHS is a Culicoides-borne orbivirus with up to 90% fatality in naive horses. It has pulmonary, cardiac, and mixed forms, and supraorbital swelling is called pathognomonic. Diagnose by PCR on blood or tissues during viremia; there is no treatment, but a vaccine exists, and horses are stabled at dusk and dawn.`,
  wrong: { 1: `Influenza is rarely fatal and not midge-borne.`, 2: `Hendra is an Australian bat-borne virus.`, 3: `EHV-1 causes respiratory, abortion, and neuro disease.`, 4: `Glanders is a bacterial nodular disease.` }, flags: "None." };
Q.h4 = { lec: EQVEC, stem: `In Australia, a horse with acute respiratory and neurologic signs dies, and its attending veterinarian later falls ill. Fruit bats roost over the paddock. What is the most likely agent?`,
  options: ["Hendra virus", "Rabies virus", "West Nile virus", "Equine herpesvirus 1", "Australian bat lyssavirus"],
  why: `Hendra virus (henipavirus, Paramyxoviridae) passes from bats to horses and then to people, including fatal infections in equine veterinarians. It is a reportable BSL-4 pathogen with no treatment; a yearly vaccine is available for horses.`,
  wrong: { 1: `Rabies is a lyssavirus spread by bites, not this horse-to-vet pattern.`, 2: `WNV horses are dead-end hosts.`, 3: `EHV-1 is not zoonotic.`, 4: `ABLV is a general-knowledge lyssavirus, not the lecture's agent.` }, flags: "ABLV is a general-knowledge distractor." };
Q.h5 = { lec: EQVEC, stem: `Rickettsieae and Anaplasmataceae are both gram-negative, obligate intracellular bacteria spread by vectors. Which cell type do Rickettsia species primarily infect, explaining their vasculitis and rash?`,
  options: ["Endothelial cells", "Neutrophils", "Monocytes", "Erythrocytes (red blood cells)", "Platelets"],
  why: `Rickettsiaceae primarily infect endothelial cells, causing fever, rash, and severe vasculitis. Anaplasmataceae (Ehrlichia, Anaplasma, Neorickettsia) infect leukocytes such as granulocytes and monocytes and typically do not cause the same vasculitis.`,
  wrong: { 1: `Anaplasma phagocytophilum targets neutrophils.`, 2: `Ehrlichia and Neorickettsia target monocytes.`, 3: `Piroplasms infect red cells.`, 4: `A. platys targets platelets (general knowledge).` }, flags: "None." };
// ---------- COMPANION ANIMAL VIRUSES ----------
Q.k1 = { lec: CAVIR, stem: `A litter of 6-week-old puppies lives in a shelter with a distemper outbreak. Maternal antibodies may still be present. Which vaccine strategy does the lecture suggest for high-risk puppies aged 4-10 weeks?`,
  options: ["Measles vaccine", "Killed distemper vaccine", "No vaccine until 16 weeks", "Rabies vaccine", "Parvovirus vaccine only"],
  why: `For high-risk puppies aged 4-10 weeks, a measles vaccine cross-protects against distemper without being blocked by maternal immunity. Routine distemper vaccination uses an MLV vaccine from 6-8 weeks every 4 weeks until 16 weeks, then a booster at 1 year.`,
  wrong: { 1: `The lecture uses modified-live distemper vaccines.`, 2: `Waiting leaves high-risk puppies unprotected.`, 3: `Rabies vaccine does not protect against distemper.`, 4: `Parvo vaccine does not cover distemper.` }, flags: "None." };
Q.k2 = { lec: CAVIR, stem: `An unvaccinated 5-month-old puppy has mucopurulent ocular discharge, cough, and diarrhea. Which sample does the lecture recommend for detecting distemper virus by virology?`,
  options: ["Conjunctival swab", "Fecal flotation", "Urine culture", "Skin scraping", "Bone marrow aspirate"],
  why: `Conjunctival swabs are a good sample for virology to find intracytoplasmic inclusions or isolate virus, though a negative isolation does not rule out CDV. RT-PCR and antigen tests are available; serology is not first choice because it is only suggestive.`,
  wrong: { 1: `Flotation detects parasites.`, 2: `Bacterial culture does not detect virus.`, 3: `Scrapings look for mites.`, 4: `Marrow is not a CDV sample.` }, flags: "None." };
Q.k3 = { lec: CAVIR, stem: `A family wants to adopt a healthy, neutered, 2-year-old FIV-positive cat to live indoors as their only cat. Which advice is most appropriate?`,
  options: ["He may stay well for a long time", "He will likely be sick soon", "Adopt a negative cat instead", "Retest in 2-3 months to see if he clears", "He must be euthanized"],
  why: `Per the lecture poll, FIV-positive cats may be asymptomatic and healthy for a long time. Manage as normal with good preventive care and nutrition (no raw diets), monitor for signs of immunodeficiency, and avoid steroids. Living with other cats is acceptable if there is no fighting.`,
  wrong: { 1: `Many FIV cats live long, healthy lives.`, 2: `An indoor-only home is a good placement.`, 3: `FIV infection is lifelong; retesting does not change that.`, 4: `There is no reason to euthanize a healthy cat.` }, flags: "None." };
Q.k4 = { lec: CAVIR, stem: `A healthy kitten found as a stray tests FeLV antigen-negative, but it was exposed to an FeLV-positive cat 1 week ago. When should FeLV testing be repeated to rule out a false negative?`,
  options: ["In 30 days", "In 60 days", "In 7 days", "In 6 months", "Not needed"],
  why: `To check for a false negative after a high risk of recent exposure, the lecture retests in 30 days for FeLV and 60 days for FIV. FIV antibody tests need 4-6 weeks after exposure.`,
  wrong: { 1: `60 days is the FIV interval.`, 2: `7 days is too soon.`, 3: `Six months delays the answer.`, 4: `Recent exposure means a negative may be false.` }, flags: "None." };
Q.k5 = { lec: CAVIR, stem: `A healthy-appearing vaccinated dog bit a person. The owner asks whether a dog can transmit rabies before showing signs. Which statement is correct?`,
  options: ["Pre-clinical shedding is possible", "Shedding begins only once signs appear", "Aerosol is the main route", "Shedding starts only at the paralytic stage of disease", "Dogs cannot carry rabies"],
  why: `Saliva is usually infectious when signs appear, but dogs, cats, and ferrets may shed virus for several days before signs (skunks up to 8 days). Transmission is almost always through virus-laden saliva entering wounds or mucous membranes; aerosol is not a danger under most circumstances.`,
  wrong: { 1: `Dogs, cats, and ferrets can shed before signs.`, 2: `Aerosol transmission is not usually a concern.`, 3: `Shedding begins before signs.`, 4: `All mammals are susceptible.` }, flags: "Observation period rules are general knowledge." };
// ---------- LARGE ANIMAL ANEMIA ----------
Q.a1 = { lec: LAANEM, stem: `Several bottle-fed lambs fed plain tap water instead of milk replacer develop red urine and weakness. Which mechanism explains the hemolysis?`,
  options: ["Hypotonic water causes osmotic lysis", "Oxidative red cell damage with Heinz bodies", "Clostridial toxin", "Copper release from the liver", "Immune-mediated destruction"],
  why: `Water intoxication from bottle-feeding plain water causes intravascular osmotic hemolysis: hypotonic fluid crosses from the GI tract into the blood and red cells swell and burst, giving red urine. Diagnose from the history and USG; stop the water feeding, with or without transfusion.`,
  wrong: { 1: `Heinz bodies point to brassicas, onions, or red maple.`, 2: `Clostridial hemolysis needs liver damage.`, 3: `Copper release follows chronic accumulation.`, 4: `Nothing suggests an immune cause.` }, flags: "None." };
Q.a2 = { lec: LAANEM, stem: `Cattle grazing a rough pasture develop epistaxis, petechiae, melena, prolonged bleeding from injection sites, fever, and high mortality. Bone marrow shows severe suppression. Which cause is most likely?`,
  options: ["Bracken fern toxicity", "Moldy sweet clover (dicoumarol)", "Brodifacoum", "Copper toxicity", "Anaplasmosis"],
  why: `Bracken fern causes severe bone marrow suppression with thrombocytopenia, leukopenia, and anemia, leading to hemorrhage, fever, and high mortality. BVDV-2 can also destroy megakaryocytes. Moldy sweet clover (dicoumarol) causes a clotting factor defect, not marrow suppression.`,
  wrong: { 1: `Dicoumarol causes a factor defect with normal marrow.`, 2: `Rodenticides affect clotting factors, not the marrow.`, 3: `Copper causes hemolysis.`, 4: `Anaplasma causes extravascular hemolysis.` }, flags: "None." };
Q.a3 = { lec: LAANEM, stem: `A horse lacerated a large vessel 2 hours ago and lost a lot of blood. The PCV is 40% (normal). Why might the PCV look normal?`,
  options: ["Splenic contraction; dilution later", "No blood was really lost", "Hemolysis raised the PCV", "Dehydration from heavy sweating only, no loss", "Laboratory error"],
  why: `Initially, all blood components are lost in equal amounts, and catecholamines make the spleen release red cells, replacing the first 20% of loss. By about 24 hours, interstitial fluid shifts into the vessels and the PCV and TP fall. Horses can lose about a third of their blood volume (10-12 L) without dying.`,
  wrong: { 1: `Loss occurred; the PCV lags behind.`, 2: `Hemolysis lowers PCV.`, 3: `Dehydration is not the main reason here.`, 4: `This is expected physiology.` }, flags: "None." };
Q.a4 = { lec: LAANEM, stem: `A stalled 3-month-old foal has mild, microcytic, hypochromic anemia with low serum iron. Which treatment does the lecture recommend?`,
  options: ["Oral ferrous sulfate", "Parenteral iron dextran", "Blood transfusion", "Vitamin B12 injection", "Imidocarb"],
  why: `Iron deficiency is rare in adults but more common in stalled foals with limited iron stores, growth demands, and low iron in mare's milk. Treat with oral ferrous sulfate; parenteral iron dextran is not used.`,
  wrong: { 1: `Iron dextran is not recommended.`, 2: `Mild anemia does not need transfusion.`, 3: `B12 is not the deficiency here.`, 4: `Imidocarb treats piroplasmosis.` }, flags: "None." };
Q.a5 = { lec: LAANEM, stem: `A 12-week-old foal has severe hemolytic anemia from Babesia caballi, but a 12-week-old calf on a tick-infested farm stays healthy despite infection. What explains the difference?`,
  options: ["Inverse age resistance in calves", "Calves are not infected by Babesia", "Foals receive no colostrum", "Calves have more red cells", "Foals lack spleens"],
  why: `Calves are protected against severe Babesia by inverse age resistance, an early innate splenic mechanism absent in foals. A 12-week-old foal has lost its maternal protection and is highly susceptible to acute hemolysis, fever, and jaundice.`,
  wrong: { 1: `Calves are infected but resist disease.`, 2: `Foals do receive colostrum; the protection fades.`, 3: `Red cell numbers do not explain it.`, 4: `Foals have spleens; they lack the early innate mechanism.` }, flags: "None." };
// ---------- PRODUCTION ANIMAL VIRUSES ----------
Q.p1 = { lec: PAVIR, stem: `A US pig producer asks to vaccinate his herd routinely against classical swine fever. Which statement is correct?`,
  options: ["Routine vaccination is prohibited", "Vaccination is required annually by state law", "No vaccine exists", "Any vet may vaccinate", "Vaccinate only boars"],
  why: `The USA has been free of CSF since 1978, so routine vaccination is prohibited to maintain that status and international trade. MLV vaccines are stockpiled by the National Veterinary Stockpile for federally authorized emergency use.`,
  wrong: { 1: `There is no routine requirement.`, 2: `Vaccines exist in the stockpile; ASF is the one with no vaccine.`, 3: `Use requires USDA authorization.`, 4: `No routine vaccination is allowed.` }, flags: "None." };
Q.p2 = { lec: PAVIR, stem: `Which statement best defines a notifiable disease in USDA animal health?`,
  options: ["Report within 24 h of suspicion", "Reported only after laboratory confirmation of the agent", "Reported yearly in summary", "Defined only by each state", "Only zoonotic diseases"],
  why: `Notifiable diseases are high-consequence, often foreign diseases that must be reported immediately (typically within 24 hours) on suspicion or confirmation, triggering urgent investigation. Reportable diseases are a broader, often state-defined category with less urgent timelines.`,
  wrong: { 1: `Suspicion alone triggers reporting.`, 2: `Annual summaries are not the standard.`, 3: `Notifiable diseases are on a national list; states keep reportable lists.`, 4: `Many notifiable diseases, such as FMD, are not zoonotic.` }, flags: "None." };
Q.p3 = { lec: PAVIR, stem: `A pig farm wants to stop bringing new disease onto the farm. Which step is most effective for purchased breeding stock?`,
  options: ["Quarantine and test before mixing", "Mix them into the herd on arrival", "Buy from many sources to spread genetic risk", "Show them at fairs first", "Feed waste food to new pigs"],
  why: `The herd health plan prevents disease entry with quarantine, buying from a known source, AI instead of buying boars, testing, vaccination, vermin and bird control, farm-only clothing, and no waste food. Quarantine lets disease show before the new pigs contact the herd.`,
  wrong: { 1: `Immediate mixing spreads any infection.`, 2: `More sources increase risk.`, 3: `The lecture advises no showing.`, 4: `Waste food is a classic route for swine viruses.` }, flags: "None." };
Q.p4 = { lec: PAVIR, stem: `An 8-year-old BLV-positive dairy cow develops a protruding eye, enlarged peripheral lymph nodes, and weight loss. What is the most likely diagnosis?`,
  options: ["Lymphosarcoma", "Malignant catarrhal fever", "Squamous cell carcinoma", "Retrobulbar abscess", "Infectious keratoconjunctivitis"],
  why: `Only about 5% of BLV-infected cows develop clinical disease, mainly lymphosarcoma (1-5%) in the uterus, abomasum, heart, spinal canal, or retrobulbar lymphoid tissue (protruding eye), sometimes with generalized node enlargement. Many are found at slaughter, and carcasses are condemned.`,
  wrong: { 1: `MCF causes corneal opacity and erosions, not tumors.`, 2: `Ocular SCC is a different tumor, unrelated to BLV.`, 3: `An abscess would not explain generalized nodes in a BLV cow.`, 4: `Pinkeye affects the cornea, not the orbit.` }, flags: "Ocular SCC is a general-knowledge distractor." };
Q.p5 = { lec: PAVIR, stem: `A morbillivirus once caused fever, necrotic stomatitis, and severe gastroenteritis in cattle across Africa and Asia. What is its current status?`,
  options: ["Eradicated globally", "Endemic in the USA", "Controlled by annual vaccination", "Spread by Culicoides", "Zoonotic in people"],
  why: `Rinderpest was eradicated in 2011 through global vaccination and surveillance, with no cases since 2001. Stocks of the virus remain only in secure laboratories.`,
  wrong: { 1: `It is not present anywhere.`, 2: `No vaccination is needed after eradication.`, 3: `It spread by direct contact, water, and aerosol.`, 4: `It was a cattle disease, not zoonotic.` }, flags: "None." };
// ---------- LIVESTOCK BACTERIA ----------
Q.b1 = { lec: BACT, stem: `A beef producer wants to vaccinate heifers against brucellosis. Which plan meets US rules?`,
  options: ["RB51 by an accredited vet at 4-12 months", "Strain 19 in all adult cows", "Any licensed vet, at any age, without tagging", "Vaccinate bulls only", "No vaccine is available"],
  why: `In the US, RB51 (Bang's vaccine) is given to heifers 4-12 months old by an accredited veterinarian, with an ear tag and tattoo. Adult vaccination needs permission. It protects 65-75% against infection and provides abortion protection. Brucellosis is zoonotic.`,
  wrong: { 1: `Strain 19 is the old vaccine, still used in Mexico.`, 2: `Only accredited vets may vaccinate.`, 3: `Heifers, not bulls, are vaccinated.`, 4: `RB51 is available.` }, flags: "None." };
Q.b2 = { lec: BACT, stem: `A dairy has repeated Mycoplasma bovis pneumonia and arthritis in calves. Which control measure for calves does the lecture recommend?`,
  options: ["Pasteurized colostrum and milk", "Feed raw waste milk", "Long-term penicillin", "Vaccinate for BLV", "House calves together with adult cows"],
  why: `M. bovis control includes biosecurity, a closed herd or quarantine, all-in all-out calving pens, limiting stress, BVDV control, and for calves: pasteurized colostrum and milk (or replacer), good nutrition, and ventilation. Prognosis is fair for pneumonia but poor for arthritis and mastitis.`,
  wrong: { 1: `Raw waste milk spreads Mycoplasma.`, 2: `Mycoplasma lacks a cell wall, so penicillin does not work.`, 3: `BLV vaccine does not exist and is unrelated.`, 4: `Mixing with adults increases exposure.` }, flags: "Penicillin ineffective against cell-wall-free bacteria is general knowledge." };
Q.b3 = { lec: BACT, stem: `A sheep flock has endemic caseous lymphadenitis. The owner asks what the vaccine will do. Which answer is accurate?`,
  options: ["Reduces abscesses but not infection", "Prevents infection completely", "Cures infected sheep and clears abscesses", "Is only for goats", "Replaces culling"],
  why: `The CL vaccine does not prevent infection but reduces abscesses and is useful in infected herds. There is no cure; abscesses can be drained or removed carefully, and culling decisions weigh flock economics.`,
  wrong: { 1: `It does not prevent infection.`, 2: `There is no cure.`, 3: `It is used in sheep and goat herds.`, 4: `Culling remains a tool.` }, flags: "None." };
Q.b4 = { lec: BACT, stem: `Finishing pigs develop fever and raised, firm, diamond-shaped purple skin plaques on the abdomen and thighs. Which treatment is most effective?`,
  options: ["Early penicillin", "No treatment", "Imidocarb", "Ivermectin", "Vitamin K1 by injection"],
  why: `Erysipelas (Erysipelothrix rhusiopathiae) causes diamond-shaped skin lesions, septicemia, arthritis, and endocarditis. Early penicillin is most effective; tetracyclines or ceftiofur are alternatives. Routine vaccination controls it, and it is zoonotic.`,
  wrong: { 1: `Early treatment works well.`, 2: `Imidocarb treats protozoa.`, 3: `Ivermectin treats parasites.`, 4: `Vitamin K is for coagulopathies.` }, flags: "None." };
Q.b5 = { lec: BACT, stem: `A state veterinarian issues an anthrax warning for cattle along old trail routes. Which event most raises outbreak risk?`,
  options: ["Flooding or soil excavation", "Cold, dry winters", "Feeding stored hay indoors over winter", "Fly season", "Routine vaccination"],
  why: `Anthrax spores survive for decades in soil, and outbreaks follow soil disturbance such as flooding or excavation. In the US, risk follows old cattle trails. Prevention is regular vaccination, with warnings at the start of the season.`,
  wrong: { 1: `Cold, dry weather does not raise risk.`, 2: `Indoor hay feeding is not the trigger.`, 3: `Flies are not the main route.`, 4: `Vaccination prevents disease.` }, flags: "None." };
// ---------- CBL ----------
Q.c1 = { lec: CBL, stem: `Princess, recovering from brodifacoum toxicity, is going home on vitamin K1. Which home instruction is most important?`,
  options: ["Restrict exercise until PT/PTT normal", "Stop vitamin K after 3 days", "Give vitamin K on an empty stomach", "Encourage vigorous exercise to rebuild fitness", "No rechecks are needed"],
  why: `Follow-up includes restricting movement until PT and PTT are normal and continuing vitamin K1 for 28 days, given with a fatty meal. Prognosis is good to excellent, with most cases needing 1-3 days in hospital.`,
  wrong: { 1: `Brodifacoum needs 28 days of treatment.`, 2: `A fatty meal improves absorption.`, 3: `Exercise risks bleeding.`, 4: `Rechecks confirm clotting has normalized.` }, flags: "None." };
Q.c2 = { lec: CBL, stem: `Crystal, a 2-year-old cat with FIP, has a non-regenerative, normocytic, normochromic anemia. What is the most likely cause of her anemia?`,
  options: ["Anemia of chronic disease", "Acute blood loss", "Iron deficiency", "Hemolysis from Babesia felis", "Copper toxicity"],
  why: `The CBL attributes Crystal's anemia to chronic disease from the coronavirus infection, expected to resolve as she responds to antivirals, which can take up to 10 weeks. Some FIP cats also have immune-mediated hemolytic anemia.`,
  wrong: { 1: `No hemorrhage was found.`, 2: `Iron deficiency is typically microcytic.`, 3: `Babesia is not reported in US cats.`, 4: `Copper toxicity is a sheep disease.` }, flags: "Microcytosis with iron deficiency is general knowledge." };
Q.c3 = { lec: CBL, stem: `The anemic, icteric cow in the CBL has red urine with no red cells in the sediment. What does this indicate?`,
  options: ["Intravascular hemolysis", "Extravascular hemolysis only", "Hematuria from cystitis", "Myoglobinuria only", "Normal urine"],
  why: `Red urine without red cells in the sediment is hemoglobinuria, which means intravascular hemolysis. The cow's Giemsa stain showed Babesia bigemina, a classic intravascular cause.`,
  wrong: { 1: `Extravascular hemolysis gives bilirubinuria with normal urine color.`, 2: `Hematuria shows red cells in the sediment.`, 3: `Myoglobinuria fits muscle damage, not this anemia.`, 4: `Red urine is abnormal.` }, flags: "Myoglobinuria is a general-knowledge distractor." };
Q.c4 = { lec: CBL, stem: `The pregnant ewe with copper toxicity also has ketonemia (3.4 mmol/L) and liver failure. Which energy support is most appropriate?`,
  options: ["IV glucose", "Oral propylene glycol", "Cattle concentrate", "High-copper mineral", "No energy support"],
  why: `The ewe is at risk of twin lamb disease. Propylene glycol must be converted to glucose by the liver, which is failing here, so IV glucose may be the better choice. Remove the cattle feed from the whole flock, and give good roughage to pregnant ewes.`,
  wrong: { 1: `Propylene glycol needs a working liver.`, 2: `Cattle feed is the copper source.`, 3: `More copper worsens the toxicity.`, 4: `Ketosis needs treatment.` }, flags: "None." };
Q.c5 = { lec: CBL, stem: `Princess, a dog with brodifacoum toxicity, is in shock with a hemothorax and prolonged PT and PTT. Which blood product best addresses the clotting defect?`,
  options: ["Fresh frozen plasma", "Packed red blood cells", "Albumin", "Cryoprecipitate", "Platelet concentrate"],
  why: `Brodifacoum depletes vitamin K-dependent factors II, VII, IX, and X. The CBL gives shock fluids, then fresh frozen plasma or whole blood to replace factors, while starting vitamin K1, since new factors take 6-12 hours to be made.`,
  wrong: { 1: `pRBCs carry no clotting factors.`, 2: `Albumin restores oncotic pressure only.`, 3: `Cryoprecipitate mainly supplies fibrinogen and vWF.`, 4: `Platelets were normal.` }, flags: "Cryoprecipitate contents are general knowledge." };

const order = [
  "e1","v1","h1","k1","a1","p1","b1","c1",
  "v2","e2","k2","h2","p2","a2","c2","b2",
  "h3","k3","e3","a3","v3","b3","p3","c3",
  "k4","a4","p4","e4","b4","v4","c4","h4",
  "a5","p5","b5","c5","e5","h5","v5","k5",
];
const pos = [2,0,3,1,4, 1,4,0,3,2, 3,2,4,0,1, 4,1,2,0,3, 0,3,1,4,2, 2,4,3,1,0, 1,0,4,2,3, 3,2,0,4,1];
const qs = order.map((k, i) => {
  const q = Q[k], p = pos[i];
  const idx = [1, 2, 3, 4]; idx.splice(p, 0, 0);
  const wrong = {}; idx.forEach((o, n) => { if (o) wrong[n] = q.wrong[o]; });
  return { lec: q.lec, stem: q.stem, options: idx.map((o) => q.options[o]), correct: p, why: q.why, wrong, flags: q.flags, key: k };
});
module.exports = { qs };
