// Week 13 Exam Mode: 40 questions, correct-first then placed
const { ALO, OTI, NOD, FEL, BUT, EYE, ITCH } = require("./lec");
const Q = {};
const N = "None.";
// ---------- ALOPECIA ----------
Q.a1 = { lec: ALO, stem: `An 11-year-old spayed miniature poodle has PU/PD, a pot belly, and panting. Her trunk is alopecic but the head and distal limbs are haired. The skin is thin, bruises easily, and has comedones. ALKP is 890 U/L (RI 20-150). Which is the most likely diagnosis?`,
  options: ["Hyperadrenocorticism", "Hypothyroidism", "Alopecia X", "Hyperestrogenism", "Canine recurrent alopecia"],
  why: `Hyperadrenocorticism causes alopecia that spares the head and extremities, comedones, hyperpigmentation, thin skin with bruising and poor healing, and recurrent pyoderma, plus PU/PD/PP, a pot belly, and panting. Elevated ALT and ALKP are common but not always present.`,
  wrong: { 1: `Hypothyroid dogs are lethargic and overweight with friction-site alopecia, not PU/PD and thin skin.`, 2: `Alopecia X has no systemic signs and affects young plush-coated breeds.`, 3: `Hyperestrogenism starts in the perineal-genital region, with vulvar or preputial changes.`, 4: `Recurrent alopecia is seasonal flank alopecia in otherwise healthy dogs.` }, flags: "ALKP value with reference interval is supplied." };
Q.a2 = { lec: ALO, stem: `A 7-month-old blue Doberman pinscher has progressive alopecia and scaling confined to the blue-coated areas, with papules and pustules. Trichoscopy shows melanin clumps. Which plan best fits?`,
  options: ["Sun protection, treat pyoderma", "Cyclosporine to regrow follicles", "Melatonin implants", "Levothyroxine trial", "Oil replacement therapy"],
  why: `Color dilution alopecia is a genetic follicular dysplasia of dilute dogs (onset 3 months to 1 year) linked to the MLPH melanophilin gene, with melanin clumps on trichoscopy and biopsy. There is no effective therapy, so care is control of secondary pyoderma and sun protection (sunscreen or UPF clothing).`,
  wrong: { 1: `Cyclosporine regrows sebaceous glands in early sebaceous adenitis, not dysplastic follicles.`, 2: `Melatonin is used for Alopecia X and recurrent flank alopecia.`, 3: `Levothyroxine treats hypothyroidism in middle-aged dogs.`, 4: `Oil replacement therapy is topical care for sebaceous adenitis.` }, flags: N };
Q.a3 = { lec: ALO, stem: `A 9-month-old male Dachshund has progressive, non-pruritic alopecia of the pinnae, post-auricular region, ventral neck and thorax, and caudomedial thighs. He is systemically well. Endocrine disease is ruled out, and biopsy shows hair follicle miniaturization. Which is the most likely diagnosis?`,
  options: ["Pattern alopecia", "Alopecia X", "Black hair follicular dysplasia", "Color dilution alopecia", "Hypothyroidism"],
  why: `Pattern alopecia (baldness) is a suspected genetic disease with onset at 6 months to 1 year in Dachshunds, Chihuahuas, Greyhounds, and Boston terriers. It affects the pinnae, post-auricular region, ventral neck and thorax, and caudomedial thighs, and biopsy shows follicle miniaturization. There is no effective therapy.`,
  wrong: { 1: `Alopecia X affects plush-coated breeds, with flame follicles.`, 2: `Black hair follicular dysplasia affects all black hairs of bi- and tri-color dogs.`, 3: `CDA affects dilute-colored areas, with melanin clumps.`, 4: `Hypothyroidism affects middle-aged dogs with systemic signs.` }, flags: N };
Q.a4 = { lec: ALO, stem: `A 6-year-old mixed-breed dog has several asymmetric, non-inflamed patches of alopecia on the forehead, ears, and legs, some with leukotrichia. Biopsy shows lymphocytic bulbitis with a "swarm of bees" appearance. The owner asks about prognosis. Which statement fits?`,
  options: ["60% resolve spontaneously", "Permanent, irreversible loss", "Regrowth after castration", "Resolves within 8-12 weeks", "Lifelong spread to all skin"],
  why: `Alopecia areata is an immune-mediated attack on the hair bulbs in adult dogs, with asymmetric non-inflamed foci on the face, forehead, ears, and legs. About 60% resolve spontaneously after 6 months to 2 years; no therapy is routinely successful (steroids, cyclosporine, oclacitinib, tacrolimus 0.1%).`,
  wrong: { 1: `Permanent loss describes traction alopecia, which scars the follicles.`, 2: `Castration is a trial treatment for Alopecia X.`, 3: `Regression in 8-12 weeks describes a histiocytoma.`, 4: `Alopecia universalis is the generalized form, not the expected course.` }, flags: N };
Q.a5 = { lec: ALO, stem: `A 5-year-old Siberian husky had a hind limb clipped and received an epidural for orthopedic surgery 6 months ago. The hair has not regrown, the skin looks normal, and he has no systemic signs. Without treatment, what is the expected outcome?`,
  options: ["Regrowth in 12-24 months", "Permanent alopecia", "Generalized ischemic dermatopathy", "Regrowth only with levothyroxine", "Spread across the trunk"],
  why: `Post-clipping alopecia occurs in dogs with a long telogen phase (Huskies, plush-coated breeds), with higher rates after epidurals. Diagnosis rests on the history and appearance; melatonin, pentoxifylline, or microneedling can be tried, but hair typically grows back in 12-24 months without treatment.`,
  wrong: { 1: `Permanent loss is expected with traction alopecia.`, 2: `Generalized ischemic dermatopathy follows vaccine reactions.`, 3: `Levothyroxine treats hypothyroidism.`, 4: `Truncal spread fits endocrine alopecia, not a clip site.` }, flags: N };
Q.a6 = { lec: ALO, stem: `A 3-year-old Yorkshire terrier has had her topknot tied with tight rubber bands for years. She has a focal patch of alopecia with mild erythema on the top of the head. Biopsy shows atrophic hair follicles and complete dermal fibrosis. What is the prognosis for hair regrowth at that site?`,
  options: ["Permanent hair loss", "Regrowth in 12-24 months", "60% resolve spontaneously", "Regrowth after melatonin", "Regrowth within 8-12 weeks"],
  why: `Traction alopecia results from chronic partial ischemia from rubber band tension that damages the follicles. Histopathology shows atrophic follicles and complete dermal fibrosis (scarring), and the alopecia is typically permanent and irreversible. Prevention is avoiding tight bands for long periods.`,
  wrong: { 1: `That is the expected course of post-clipping alopecia.`, 2: `That statistic describes alopecia areata.`, 3: `Melatonin cannot reverse scarred follicles.`, 4: `This describes histiocytoma regression.` }, flags: N };
Q.a7 = { lec: ALO, stem: `A 9-year-old spayed Labrador retriever with suspected hypothyroidism takes phenobarbital for epilepsy, gabapentin for arthritis, pentoxifylline, omega-3 fatty acids, and melatonin. Which of her medications can alter thyroid function tests?`,
  options: ["Phenobarbital", "Gabapentin", "Pentoxifylline", "Omega-3 fatty acids", "Melatonin"],
  why: `The lecture warns that some medications alter thyroid function tests: prednisone, phenobarbital, TMS, and clomipramine. Results should be interpreted with this in mind, and diagnosis uses T4, free T4, and TSH rather than T4 alone.`,
  wrong: { 1: `Gabapentin is not on the list of drugs that alter thyroid tests.`, 2: `Pentoxifylline is not on the list.`, 3: `Omega-3 fatty acids are not on the list.`, 4: `Melatonin is not on the list.` }, flags: "The drug list is supplied to the case; only phenobarbital appears on the slide list." };
// ---------- OTITIS ----------
Q.o1 = { lec: OTI, stem: `A 1-year-old cat has pruritic otitis externa of the left ear with dark, crumbly debris. The clinician samples both ears. Which sample is used to look for mites?`,
  options: ["Mineral oil swab", "Dry swab", "Aerobic culture", "Video otoscopy", "Culture from canal junction"],
  why: `Cytology is the most important diagnostic in every case, and both ears are sampled even when disease is unilateral. Two samples are taken: a dry swab for cytology (organisms, WBC, RBC, neoplastic cells) and a moist mineral oil swab for parasitic evaluation.`,
  wrong: { 1: `The dry swab is for cytologic evaluation of organisms and cells.`, 2: `Culture cannot identify yeast or mites.`, 3: `Otoscopy assesses canal walls and the eardrum.`, 4: `The canal junction is the culture site for chronic cases.` }, flags: N };
Q.o2 = { lec: OTI, stem: `A 4-month-old kitten has thick, dark, firm, adherent crusts forming plaques in both ear canals, with eroded, erythematous tissue beneath. Cytology shows no organisms. Which treatment is listed as most effective?`,
  options: ["Tacrolimus 0.1% ointment", "Imidazole ear drops", "Topical ivermectin product", "CO2 laser ablation", "Terbinafine leave-in"],
  why: `Proliferative necrotizing otitis externa is rare and typically affects kittens, with bilateral adherent crusts and little or no infection on cytology. Topical tacrolimus 0.1% ointment is most effective; glucocorticoids or cyclosporine can be added. Early referral is best because young animals need swift intervention.`,
  wrong: { 1: `Imidazoles treat Malassezia; cytology shows no organisms.`, 2: `Ivermectin products treat Otodectes.`, 3: `CO2 laser is for ceruminous cystomatosis.`, 4: `Terbinafine treats Malassezia otitis.` }, flags: N };
Q.o3 = { lec: OTI, stem: `A 7-year-old dog with chronic otitis externa develops otitis media and left facial nerve paralysis. Why is facial paralysis from otitis media more common in dogs than in cats?`,
  options: ["Incomplete facial canal", "Complete facial canal", "Bony bulla septum", "Auditory tube dysfunction", "Pars flaccida distension"],
  why: `CN VII runs in the facial canal next to the tympanic cavity. In dogs the canal is incomplete, so the nerve is exposed to the middle ear and otitis media can cause facial paralysis. In cats the canal is complete, so the nerve is better protected.`,
  wrong: { 1: `A complete canal is the feline feature that protects the nerve.`, 2: `The near-complete bony septum divides the feline bulla.`, 3: `Auditory tube dysfunction causes OMI in brachycephalics.`, 4: `A distended pars flaccida is a sign of PSOM.` }, flags: N };
Q.o4 = { lec: OTI, stem: `A 10-year-old cat with otitis media/interna develops a head tilt and ataxia. The clinician wants the imaging method that best evaluates the inner ear and neurological involvement. Which method is best?`,
  options: ["MRI", "CT scan", "Skull radiographs", "Video otoscopy", "Abdominal ultrasound"],
  why: `Radiography is of limited value for the middle ear. CT is superior for bony changes and soft tissue, while MRI is best for the inner ear and neurological involvement.`,
  wrong: { 1: `CT is best for bony and soft tissue changes.`, 2: `Radiography has limited value for the ear.`, 3: `Otoscopy shows the canal and eardrum only.`, 4: `Abdominal ultrasound does not image the ear.` }, flags: N };
Q.o5 = { lec: OTI, stem: `A 9-year-old cat has multiple blue-grey papules and vesicles on the concave pinnae and in the external ear canals, causing recurrent otitis externa. Which is the preferred definitive treatment?`,
  options: ["CO2 laser ablation", "Surgical excision", "Cryotherapy", "Chemical cautery", "Total ear canal ablation"],
  why: `Feline ceruminous cystomatosis is a non-neoplastic cluster of cysts of the ceruminous glands in middle-aged to older cats. Treatment is indicated when it causes discomfort or recurrent otitis; CO2 laser ablation is preferred because it has the least risk of deforming the pinna or causing scarring or stenosis.`,
  wrong: { 1: `Excision is an alternative with more risk of deformity.`, 2: `Cryotherapy is a proposed alternative.`, 3: `Chemical cautery is a proposed alternative.`, 4: `TECA is a salvage procedure for end-stage disease.` }, flags: N };
Q.o6 = { lec: OTI, stem: `A 10-year-old atopic cocker spaniel has end-stage otitis externa that is refractory to medical management. The owner agrees to TECA/BO. Which expectation should be set before surgery?`,
  options: ["Hearing loss afterward", "Cure of the atopic disease", "No further ear care", "Improved hearing afterward", "No risk to facial nerve"],
  why: `TECA/BO is a salvage procedure for quality of life in chronic end-stage otitis or neoplasia. It is not a cure for cAD; hearing is impaired, the pinnae still need cleaning and monitoring, and complications include facial nerve damage, Horner syndrome, and vestibular disease.`,
  wrong: { 1: `TECA does not cure cAD or other primary causes.`, 2: `The pinnae still need ongoing care.`, 3: `Hearing is impaired, not improved.`, 4: `Facial nerve damage is a listed complication.` }, flags: N };
Q.o7 = { lec: OTI, stem: `A 2-year-old Labrador retriever that swims daily has recurrent otitis externa; an allergy work-up is under way. In the 3 Ps classification, what type of factor is the daily swimming?`,
  options: ["Predisposing", "Primary", "Perpetuating", "Secondary invader", "Ototoxic"],
  why: `Predisposing factors are present before otitis but cannot cause it by themselves: conformation, excess moisture or swimming, obstruction, and improper cleaning. Allergy is a primary cause, and the plan must address all 3 Ps.`,
  wrong: { 1: `Primary causes, such as allergy, cause otitis in a normal ear.`, 2: `Perpetuating factors result from otitis, such as canal changes.`, 3: `Secondary agents are bacteria and yeast in an abnormal ear.`, 4: `Ototoxicity is a drug side effect, not one of the 3 Ps.` }, flags: "The mini-lesson '3 Ps' slide shows definitions and labels in mixed order; the item uses the definitions slide that follows." };
// ---------- NODULAR ----------
Q.n1 = { lec: NOD, stem: `A 12-year-old cat has many small, firm cutaneous nodules on the head, trunk, and limbs. FNA of several nodules shows mast cells. Which is the most likely origin of these tumors?`,
  options: ["Spleen", "Bone marrow", "Pancreas", "Liver", "Primary skin sites"],
  why: `Feline cutaneous mast cell tumors are typically benign single masses on the head, pinnae, and neck, and surgery is curative. Multiple tumors on multiple body sites probably represent metastatic disease from the spleen, with a poor prognosis of 1-2 years with surgery and chemotherapy.`,
  wrong: { 1: `Bone marrow extension explains feline plasma cell tumors.`, 2: `Pancreatic carcinoma is linked to mirror belly.`, 3: `Liver metastasis is common in mirror belly.`, 4: `Primary cutaneous MCTs in cats are usually single.` }, flags: N };
Q.n2 = { lec: NOD, stem: `An 8-year-old Great Dane has a cluster of exophytic, pedunculated lesions on the sternum. They look like skin tags. Which step should be performed before calling them acrochordons?`,
  options: ["FNA cytology", "Watchful waiting", "Excision of all lesions", "Cryotherapy", "Imiquimod 5% cream"],
  why: `Acrochordons are diagnosed mainly by appearance and often cluster on the sternum of deep-chested dogs. FNA should be performed to rule out other neoplasms that require removal, such as mast cell tumors; acrochordons give low or no cellular yield. Removal is cosmetic unless they bleed or bother the dog.`,
  wrong: { 1: `Waiting without FNA could miss a mast cell tumor.`, 2: `Removal is cosmetic unless the lesions are bothersome.`, 3: `Cryotherapy is an option for papillomas and histiocytomas.`, 4: `Imiquimod treats viral papillomas.` }, flags: N };
Q.n3 = { lec: NOD, stem: `A 10-year-old dog has too many cutaneous nodules to count, and FNA confirms nodular cutaneous lymphoma. The owner declines referral and chemotherapy and chooses prednisone only. What survival time is expected?`,
  options: ["About 2 months", "6-12 months", "Roughly one year", "1-2 years", "About 6 months"],
  why: `Surgery is recommended for nodular cutaneous lymphoma only if disease is local. Treatment is referral with prednisone, CCNU, and retinoids; prognosis is 6-12 months with chemotherapy and about 2 months with prednisone only.`,
  wrong: { 1: `6-12 months is the survival with chemotherapy.`, 2: `About one year is the median for digital melanoma.`, 3: `1-2 years fits cats with metastatic MCT treated.`, 4: `About 6 months fits feline otic SCC with surgery.` }, flags: N };
Q.n4 = { lec: NOD, stem: `A 13-year-old Whippet has a small, well-circumscribed, violaceous nodule on the lightly pigmented skin of the abdomen. It is excised, and histopathology reports hemangiosarcoma confined to the dermis. What is the prognosis?`,
  options: ["Excellent", "Poor", "Guarded to grave", "Grave within 8 weeks", "Fair, 6-12 months"],
  why: `Whippets and Italian greyhounds are overrepresented for dermal hemangioma and HSA, linked to solar exposure of lightly pigmented abdominal skin. Excision of small, well-circumscribed primary dermal HSA is curative, and depth dictates prognosis: cutaneous and dermal, excellent; subcutaneous, poor.`,
  wrong: { 1: `Poor prognosis applies to subcutaneous HSA.`, 2: `Guarded to grave describes histiocytic sarcoma.`, 3: `Death within 8 weeks describes feline mirror belly.`, 4: `6-12 months fits lymphoma with chemotherapy.` }, flags: N };
Q.n5 = { lec: NOD, stem: `A 6-year-old dog has a firm infundibular cyst on the back confirmed by FNA. The owner plans to squeeze it at home. Which advice is correct?`,
  options: ["Do not squeeze it", "Squeeze, then clean it", "Excision is required", "Start antibiotics now", "Lance and drain it"],
  why: `Follicular tumors and cysts are mostly benign. Excision is curative but not required, and owners must not squeeze them because this leads to cellulitis. Removal is advised if a lesion is growing, infected, or bothersome.`,
  wrong: { 1: `Squeezing causes cellulitis.`, 2: `Excision is curative but not required.`, 3: `There is no infection to treat.`, 4: `Lancing is the classic SNP mistake and is not advised here.` }, flags: N };
Q.n6 = { lec: NOD, stem: `A 10-month-old dog that attends daycare has multiple fimbriated, exophytic nodules on the lips and oral mucosa. He eats normally and is not bothered by them. Which plan is recommended?`,
  options: ["Await regression", "Imiquimod 5% cream", "CO2 laser excision", "Vincristine", "Wide excision"],
  why: `Viral papillomas (CPV-1 oral, CPV-2 digital) are common in young dogs exposed to other dogs. Most regress spontaneously within 1-2 months; treatment (imiquimod, cryotherapy, CO2 laser, crushing) is reserved for discomfort or older immunosuppressed dogs.`,
  wrong: { 1: `Imiquimod is reserved for lesions that need treatment.`, 2: `Laser excision is reserved for lesions that need treatment.`, 3: `Vincristine treats TVT.`, 4: `Wide excision is the MCT plan.` }, flags: N };
// ---------- FELINE ----------
Q.f1 = { lec: FEL, stem: `A 3-year-old cat licks intensely at the ventral abdomen and medial thighs. There are raised, eroded, well-demarcated plaques, and cytology shows eosinophils with bacterial overgrowth. Which EGC lesion is present?`,
  options: ["Eosinophilic plaque", "Eosinophilic granuloma", "Indolent ulcer", "Miliary dermatitis", "Plasma cell pododermatitis"],
  why: `Eosinophilic plaques are raised lesions, often eroded, with common bacterial overgrowth, on the ventrum and thighs, and they are always pruritic. Like all EGC lesions, they suggest an underlying hypersensitivity rather than being a diagnosis.`,
  wrong: { 1: `Granulomas have variable pruritus and occur as linear plaques or oral nodules.`, 2: `Indolent ulcers are lip ulcers that are not pruritic.`, 3: `Miliary dermatitis is crusted papules over the dorsum.`, 4: `Plasma cell pododermatitis affects the footpads.` }, flags: N };
Q.f2 = { lec: FEL, stem: `A 5-year-old cat has bilateral upper lip ulcers with an erythematous border and necrotic center. They are not pruritic. Cytology shows eosinophils, and the dermatology minimum database is negative. Which additional work-up is indicated?`,
  options: ["Allergy work-up", "Total T4 level", "LDDST", "Abdominal imaging", "Glucocorticoid trial"],
  why: `Indolent ulcers belong to the eosinophilic granuloma complex, which suggests an underlying hypersensitivity. With an EGC lesion, the clinician must additionally consider an allergy work-up: ectoparasite control, an elimination diet trial, and diagnosis of FASS by exclusion.`,
  wrong: { 1: `T4 tests for hyperthyroidism.`, 2: `LDDST tests for hypercortisolism.`, 3: `Imaging looks for the tumor behind mirror belly.`, 4: `A glucocorticoid trial helps rule out inflammatory disease in psychogenic alopecia.` }, flags: N };
Q.f3 = { lec: FEL, stem: `A 5-year-old cat has ulcers and crusts on the nose and eyelids, and cytology shows eosinophilic inflammation. Which history finding most supports herpesviral dermatitis over an eosinophilic granuloma complex lesion?`,
  options: ["Concurrent conjunctivitis", "Improvement on prednisolone", "Summer-only flares", "Licking the belly", "Recent rabies vaccine"],
  why: `FHV-1 dermatitis is an important differential for eosinophilic facial lesions. Concurrent respiratory or eye issues (conjunctivitis, corneal ulcers) and a poor response to steroids support the diagnosis; PCR and biopsy add evidence.`,
  wrong: { 1: `Herpes lesions respond poorly to steroids.`, 2: `Seasonal flares suggest mosquito bite hypersensitivity.`, 3: `Belly licking suggests self-induced alopecia.`, 4: `Vaccines are linked to ischemic dermatopathy in dogs.` }, flags: N };
Q.f4 = { lec: FEL, stem: `A 4-year-old cat has a few comedones and mild crusting on the chin. It is not pruritic, and there are no signs of FHV-1. Which treatment fits mild disease?`,
  options: ["Chlorhexidine wipes", "Benzoyl peroxide 5% gel", "Systemic antibiotics, steroids", "Antibiotic ointment", "Famciclovir"],
  why: `Feline chin acne is an idiopathic disorder of follicular keratinization. Mild cases get topical medicated wipes (chlorhexidine, salicylic acid 1-2%) a few times a week; moderate cases get antibiotic ointment or benzoyl peroxide gel; severe cases need systemic antibiotics and glucocorticoids.`,
  wrong: { 1: `Benzoyl peroxide is for moderate cases and can irritate.`, 2: `Systemic therapy is for severe cases.`, 3: `Antibiotic ointment is for moderate cases with bacterial overgrowth.`, 4: `Famciclovir treats FHV-1, which is not involved.` }, flags: N };
Q.f5 = { lec: FEL, stem: `A 2-year-old Persian has black, waxy exudate stuck to the skin and hair around the eyes, mouth, and chin. The cat is not pruritic, and cytology shows no organisms. Which is the most likely diagnosis?`,
  options: ["Idiopathic facial dermatitis", "Feline chin acne", "Herpesviral dermatitis", "Indolent ulcer", "Proliferative necrotizing otitis"],
  why: `Idiopathic facial dermatitis ("dirty face syndrome") typically affects Persians and Himalayans, with black waxy exudate confined to the face and head. It is non-pruritic unless secondary infection (typically Malassezia) is present, and diagnosis rests on signalment and presentation with cytology for infection.`,
  wrong: { 1: `Chin acne causes comedones and crusts on the chin.`, 2: `Herpes causes ulcers and often respiratory signs.`, 3: `Indolent ulcers are lip ulcers.`, 4: `PNOE causes crusted plaques in the ears of kittens.` }, flags: N };
Q.f6 = { lec: FEL, stem: `A 13-year-old cat has lost weight despite polyphagia and has an unkempt, matted coat, thick overgrown claws, tachycardia, and a palpable thyroid slip. Which test is used to confirm the suspected disease?`,
  options: ["Total T4", "LDDST", "Skin biopsy", "Fungal culture", "Abdominal ultrasound"],
  why: `Hyperthyroidism is a common endocrine disease of older cats; 30-40% have dermatologic signs such as an unkempt coat, matting, overgrooming, and thick claws. Diagnosis uses history, clinical signs, and an elevated total T4. Treatment includes methimazole, radioactive iodine, surgery, or an exclusively fed iodine-restricted diet.`,
  wrong: { 1: `LDDST tests for hypercortisolism.`, 2: `Biopsy does not diagnose thyroid disease.`, 3: `Fungal culture tests for dermatophytosis.`, 4: `Ultrasound evaluates adrenal glands or looks for tumors.` }, flags: N };
Q.f7 = { lec: FEL, stem: `A 2-year-old cat has brief episodes several times a day of rippling skin over the lumbar area, sudden running, and occasional self-trauma; between episodes it is normal. The dermatology minimum database is negative. Which diagnosis is suspected and must be reached by exclusion?`,
  options: ["Feline hyperesthesia syndrome", "Psychogenic alopecia", "Mosquito bite hypersensitivity", "Eosinophilic plaque", "Feline atopic skin syndrome"],
  why: `Feline hyperesthesia syndrome is episodic lumbar skin hypersensitivity ("rolling skin syndrome") with a behavioral and possibly neurological component. Episodes are brief but can occur many times daily and range from skin rippling to self-mutilation. It looks a lot like FASS and requires diagnosis by exclusion.`,
  wrong: { 1: `Psychogenic alopecia is compulsive overgrooming with symmetric alopecia.`, 2: `Mosquito bite causes seasonal miliary dermatitis of the face and pads.`, 3: `Plaques are raised eroded lesions on the ventrum.`, 4: `FASS is a look-alike that must be excluded, not the episodic pattern.` }, flags: "'Sudden running' is a supplied detail; the deciding clues are episodic lumbar skin rippling and self-trauma." };
// ---------- BUTTS AND PAWS ----------
Q.b1 = { lec: BUT, stem: `A 7-year-old dog has a painful, swollen perianal area with a draining opening next to the anus. The anal sac has ruptured, and the surrounding tissue shows cellulitis and deep infection. Which clinical presentation is this?`,
  options: ["Anal sac abscess", "Anal sac impaction", "Anal sacculitis", "Perianal fistula", "Anal sac adenocarcinoma"],
  why: `The lecture defines three presentations: impaction (overfilling), sacculitis (inflammation with or without infection), and abscess (rupture of the sac leading to cellulitis and deep infection of surrounding tissue).`,
  wrong: { 1: `Impaction is overfilling without rupture.`, 2: `Sacculitis is inflammation of an intact sac.`, 3: `PAF causes multiple sinus tracts, mostly in GSDs.`, 4: `A mass would be felt on rectal exam.` }, flags: N };
Q.b2 = { lec: BUT, stem: `A 6-year-old German shepherd with severe perianal fistula is on cyclosporine but remains painful, and constipation is a concern. Which analgesic is recommended?`,
  options: ["Gabapentin", "Opioid agonist", "Lactulose", "Photobiomodulation", "Mometasone 0.1%"],
  why: `Pain control is often needed in severe PAF: gabapentin 8-10 mg/kg BID-TID, avoiding opioid agonists because of constipation risk. Stool softeners (polyethylene glycol, lactulose), photobiomodulation, and a hydrolyzed or novel protein diet are adjuncts.`,
  wrong: { 1: `Opioid agonists are avoided because of constipation risk.`, 2: `Lactulose is a stool softener, not an analgesic.`, 3: `Photobiomodulation is an adjunct, not pain control.`, 4: `Mometasone is a topical steroid for PAF.` }, flags: N };
Q.b3 = { lec: BUT, stem: `A 5-year-old dog has one chronically infected claw that started after a nail was clipped too short. It has not responded to therapy, and radiographs show osteomyelitis of P3. Which is the treatment of choice?`,
  options: ["P3 amputation", "Topical therapy only", "Doxycycline/niacinamide", "Pentoxifylline", "Claw fold cytology recheck"],
  why: `Bacterial claw infections are usually secondary, most often to trauma, and affect one or a few claws. Chronically infected claws can develop osteomyelitis, so radiographs are performed; P3 amputation is the treatment of choice when the bone is infected.`,
  wrong: { 1: `Topicals suit only mild infections.`, 2: `Doxycycline/niacinamide is for SLO.`, 3: `Pentoxifylline is for SLO and ischemic disease.`, 4: `Cytology diagnoses; it does not treat bone infection.` }, flags: N };
Q.b4 = { lec: BUT, stem: `A 4-year-old atopic dog licks its paws constantly. Several claws are red-brown, with paronychia and brown waxy debris at the claw folds, and cytology shows yeast. Which initial treatment is recommended?`,
  options: ["Medicated wipes", "Systemic antifungal", "Fungal culture first", "Pentoxifylline", "Cyclosporine 5 mg/kg"],
  why: `Malassezia paronychia is common, usually secondary to cAD or CAFR, and a common cause of recalcitrant paw licking; claws become permanently red-brown. Treatment is primarily topical, with medicated wipes to remove debris and deliver the active ingredient; systemic drugs are for severe or non-responsive cases.`,
  wrong: { 1: `Systemic drugs are reserved for severe or non-responsive cases.`, 2: `Fungal culture is for dermatophytosis, which is rare in claws.`, 3: `Pentoxifylline is for SLO.`, 4: `Cyclosporine is for SLO and PAF.` }, flags: N };
Q.b5 = { lec: BUT, stem: `A 1-year-old Labrador retriever has had dry, crusted hyperkeratosis of the nasal planum since puppyhood. Its sibling is similarly affected. Which is the cause?`,
  options: ["SUV39H2 gene mutation", "Age-related hyperkeratosis", "Zinc-responsive dermatosis", "Canine distemper", "Pemphigus foliaceus"],
  why: `Hereditary nasal parakeratosis of the Labrador retriever is an autosomal recessive disorder caused by a mutation in the SUV39H2 gene, seen in young Labradors and their crosses. Management uses emollients and keratolytics; there is no cure.`,
  wrong: { 1: `Idiopathic nasodigital hyperkeratosis affects older dogs.`, 2: `ZRD is a systemic cause of footpad hyperkeratosis.`, 3: `Distemper is a systemic cause with other signs.`, 4: `PF is an immune-mediated cause.` }, flags: "Sibling detail is supplied." };
Q.b6 = { lec: BUT, stem: `A 13-year-old dog has idiopathic nasodigital hyperkeratosis, and thick footpad buildup is starting to change its gait. Besides gentle trimming, which topical treatment is recommended?`,
  options: ["Urea or salicylic acid", "Mometasone ointment", "Imiquimod 5% cream", "Tacrolimus 0.1% ointment", "Benzoyl peroxide gel"],
  why: `Hyperkeratotic disorders have no cure, only management: regular gentle trimming and reshaping of the pads, emollients (petroleum jelly, balms), keratolytics (urea, salicylic acid, lactic acid), and antiseptic soaks to avoid fissures and secondary infection.`,
  wrong: { 1: `Mometasone is a topical steroid for PAF.`, 2: `Imiquimod is for papillomas.`, 3: `Tacrolimus is for PAF and PNOE.`, 4: `Benzoyl peroxide is for feline chin acne.` }, flags: N };
// ---------- CBL RED EYE ----------
Q.e1 = { lec: EYE, stem: `A 6-year-old Thoroughbred has chronic epiphora of the right eye without blepharospasm. Fluorescein is applied, and the cornea shows no uptake. Which result supports a blocked nasolacrimal duct?`,
  options: ["No stain at the nostril", "Stain uptake by cornea", "Aqueous flare on slit lamp", "Positive MAT for leptospira", "High IOP"],
  why: `On the CBL differential table, a blocked tear duct causes epiphora, and the test is the fluorescein stain, with stain not seen in the nostril as the expected result. In Moonshine, stain appeared in the nostrils, so the duct was patent.`,
  wrong: { 1: `Stain uptake indicates a corneal ulcer.`, 2: `Flare indicates uveitis.`, 3: `A positive MAT supports leptospiral uveitis or keratitis.`, 4: `High IOP indicates glaucoma.` }, flags: N };
Q.e2 = { lec: EYE, stem: `A 9-year-old Appaloosa mare has had three episodes in 18 months of blepharospasm, epiphora, miosis, and fibrin in the anterior chamber of the left eye. Each improved on anti-inflammatory drops, and fluorescein has been negative each time. Which is the most likely diagnosis?`,
  options: ["Equine recurrent uveitis", "Corneal stromal abscess", "Glaucoma", "Horner's syndrome", "Immune-mediated keratitis"],
  why: `Repeated episodes of uveitis signs in the same eye, in a breed at high risk, point to equine recurrent uveitis. The CBL notes that Appaloosas are 8.3 times more prone than other breeds and more prone to bilateral disease, and that mild nonspecific signs may indicate ERU.`,
  wrong: { 1: `A stromal abscess is seen on slit lamp and may stain.`, 2: `Glaucoma causes high IOP.`, 3: `Horner's does not cause anterior chamber fibrin.`, 4: `Immune keratitis is a corneal opacity diagnosis by biopsy.` }, flags: N };
Q.e3 = { lec: EYE, stem: `An 8-year-old Appaloosa gelding is presented at his second episode of uveitis in the right eye, early in the disease course and with the globe still normal. Which additional option did the CBL list for a horse presented at this stage?`,
  options: ["Cyclosporine implant", "Enucleation", "Reuse leftover eye drops", "Phenylephrine drops", "Corneal biopsy"],
  why: `Options for Moonshine had he been presented at his second episode included suprachoroidal preservative-free triamcinolone or intravitreal gentamicin, a suprachoroidal cyclosporine implant, and core vitrectomy. Enucleation was selected only after the eye became phthisical and painful.`,
  wrong: { 1: `Enucleation was chosen for end-stage disease.`, 2: `Reusing old drops delayed care for Moonshine.`, 3: `Phenylephrine tests for Horner's syndrome.`, 4: `Biopsy is for immune-mediated keratitis.` }, flags: N };
Q.e4 = { lec: EYE, stem: `The owner of an Appaloosa with equine recurrent uveitis asks about risk to the three other horses in the barn. Which statement is correct?`,
  options: ["Not contagious to herdmates", "Herdmates should be isolated", "Appaloosas rarely affected", "Preventable with early drops", "Bilateral disease is rare"],
  why: `The CBL states that ERU cannot be prevented, is not contagious so other horses cannot catch it, and that Appaloosas are 8.3 times more prone and more likely to develop bilateral disease. Early diagnosis, treatment, and consistent follow-up improve outcomes.`,
  wrong: { 1: `ERU is not contagious.`, 2: `Appaloosas are 8.3 times more prone.`, 3: `The CBL states ERU is not preventable.`, 4: `Appaloosas often develop bilateral ERU.` }, flags: N };
// ---------- CBL ITCHY PET ----------
Q.i1 = { lec: ITCH, stem: `A 2-year-old cat has pruritus, fleas on combing, and cocci and yeast on cytology. Following the CBL approach to the itchy patient, what comes first?`,
  options: ["Treat parasites, infection", "Elimination diet trial", "Serum allergy testing", "Diagnose FASS by exclusion", "Psychogenic alopecia work-up"],
  why: `The CBL wrap-up gives the steps: first rule out and treat infections (parasites, bacteria, yeast); if still pruritic, rule out adverse food reaction with an elimination diet trial and provocation challenge; then diagnose cAD or FASS by exclusion.`,
  wrong: { 1: `The diet trial is step 2.`, 2: `Testing selects ASIT allergens after diagnosis.`, 3: `FASS is diagnosed last, by exclusion.`, 4: `Psychogenic disease is also a diagnosis of exclusion.` }, flags: N };
Q.i2 = { lec: ITCH, stem: `A CBL team drafts its plan for the next recheck of an itchy dog. The first element reads: "Perform a complete physical and dermatologic exam." What do Worksheets 2 and 3 require the team to add to each element of the recheck plan?`,
  options: ["A justification", "A cost estimate", "An owner signature", "A literature citation", "A diagnostic code"],
  why: `The worksheets state that it is important to be able to justify each element of the recheck plan. The example pairs the complete physical and dermatologic exam with its justification: to evaluate the patient for changes in physical exam parameters and in the lesions seen at the previous visit.`,
  wrong: { 1: `Costs are not a required element on the worksheets.`, 2: `Owner signatures are not part of the worksheet plan.`, 3: `Citations are not required for each element.`, 4: `Diagnostic codes are not part of the recheck plan.` }, flags: N };
Q.i3 = { lec: ITCH, stem: `For the final CBL session, three spokespersons each present one part of their case summary. Which part includes the team's new therapeutic plan from Worksheet 3?`,
  options: ["Recheck #2", "Initial consult", "Recheck #1", "Recheck #3", "Diagnostic plan"],
  why: `Worksheet 3 divides the oral case summary into the initial consult, Recheck #1, and Recheck #2, with Recheck #2 including the therapeutic plan created in Task 1 of Worksheet 3. Each part covers why and how the patient presented, the diagnostic results, the treatment, and the outcome.`,
  wrong: { 1: `The initial consult is the first part of the story.`, 2: `Recheck #1 covers the first recheck visit.`, 3: `Recheck #3 is the visit held in the final session itself.`, 4: `The diagnostic plan is not one of the three parts.` }, flags: N };

const order = [
  "a1","o1","n1","f1","b1","e1","a2","o2","f2","i1",
  "n2","a3","b2","o3","f3","e2","n3","a4","b3","o4",
  "f4","i2","a5","n4","o5","b4","f5","e3","a6","n5",
  "o6","b5","f6","i3","a7","n6","o7","e4","f7","b6",
];
const pos = [1,4,0,2,3, 3,2,4,0,1, 0,1,3,4,2, 2,4,1,3,0, 3,0,2,1,4, 0,2,1,4,3, 1,0,4,3,2, 4,1,3,0,2];
const qs = order.map((k, i) => {
  const q = Q[k], p = pos[i];
  const idx = [1, 2, 3, 4]; idx.splice(p, 0, 0);
  const wrong = {}; idx.forEach((o, n) => { if (o) wrong[n] = q.wrong[o]; });
  return { lec: q.lec, stem: q.stem, options: idx.map((o) => q.options[o]), correct: p, why: q.why, wrong, flags: q.flags, key: k };
});
module.exports = { qs };
