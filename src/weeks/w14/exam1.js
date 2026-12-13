// Week 14 Exam Mode: 40 questions, correct-first then placed
const { EXAM, LIDS, CONJ, LENS, CORN, LAEYE, EQD, FAD, WND, CBLE, CBLA } = require("./lec");
const Q = {};
// ---------- EYE EXAM AND PHARMACOLOGY ----------
Q.x1 = { lec: EXAM, stem: `You will measure intraocular pressure in a 6-year-old Beagle with a Tono-Pen, an applanation tonometer. Which of the following must be applied first?`,
  options: ["Topical anesthetic", "Tropicamide 1%", "Fluorescein stain", "Topical atropine", "Nothing; no preparation"],
  why: `The Tono-Pen measures IOP by applanation, and the lecture states: topical anesthetic for applanation. Tonometry is done before pharmacologic mydriasis, with a normal range of 10 to 25 mmHg.`,
  wrong: { 1: `Tropicamide dilation comes after tonometry in the exam order.`, 2: `Fluorescein is a stain for ulcers and leaks, not a requirement for applanation.`, 3: `Atropine is a mydriatic-cycloplegic for uveitis, not tonometry preparation.`, 4: `The slide requires topical anesthetic for applanation; skipping it is not an option with a Tono-Pen.` }, flags: "None." };
Q.x2 = { lec: EXAM, stem: `A 4-year-old cat has 1% tropicamide applied to both eyes for a fundic examination. The owner asks how long the pupils will stay dilated. What is the expected duration of action?`,
  options: ["4-6 hours", "10-20 minutes", "3-6 minutes", "15 minutes", "2 hours"],
  why: `Tropicamide 1% has an onset of 10 to 20 minutes and a duration of 4 to 6 hours. It is given after tonometry, near the end of the exam sequence.`,
  wrong: { 1: `10 to 20 minutes is the onset, not the duration.`, 2: `3 to 6 minutes is the tear concentration half-life of a topical drug.`, 3: `15 minutes is the wait after giving serum or plasma first.`, 4: `Two hours is not the stated duration; the slide gives 4 to 6 hours.` }, flags: "None." };
Q.x3 = { lec: EXAM, stem: `A student holds a +20D condensing lens at arm's length from a dog's dilated eye with a light source near her own eye. Which feature describes the image she sees?`,
  options: ["Virtual and inverted", "Real and upright", "Magnified 10-15x", "Small field of view", "Viewed close to patient"],
  why: `This is indirect ophthalmoscopy: virtual, inverted image, 2-4x magnification, large field of view, stereopsis, and examiner distant from the patient. A larger lens number gives a bigger field and less magnification.`,
  wrong: { 1: `Real and upright describes the direct ophthalmoscope.`, 2: `10-15x magnification is direct ophthalmoscopy; indirect is 2-4x.`, 3: `A small field of view belongs to direct ophthalmoscopy.`, 4: `Direct ophthalmoscopy is done close to the patient; indirect stays at arm's length.` }, flags: "None." };
Q.x4 = { lec: EXAM, stem: `A 3-year-old Bichon Frise has constant tear staining at the medial canthus of the right eye. You want to know whether tears drain through the nasolacrimal system. Which test answers this?`,
  options: ["Jones test", "Seidel test", "Tear film break-up time", "Rose bengal stain", "Schirmer tear test"],
  why: `Fluorescein passage to the nostril (Jones test) evaluates nasolacrimal patency. A nasolacrimal flush or dacryocystorhinography can follow if the duct is blocked.`,
  wrong: { 1: `Seidel's test uses fluorescein to detect aqueous leakage.`, 2: `TFBUT measures tear film stability, abnormal under 10 seconds.`, 3: `Rose bengal shows devitalized cells and mucin deficiency.`, 4: `The STT measures tear production, not drainage.` }, flags: "None." };
Q.x5 = { lec: EXAM, stem: `An owner must give two topical solutions to her dog's eye at the same visit. How long should she wait between the two drugs?`,
  options: ["5 minutes", "15 minutes", "20 minutes", "No waiting", "2 hours"],
  why: `The lecture's practical rule is to wait 5 minutes between each topical medication, giving time for penetration and action. Solutions go before ointments.`,
  wrong: { 1: `15 minutes is the wait when serum or plasma is given first.`, 2: `20 minutes is the gap between ointments.`, 3: `Without a wait the second drop washes out the first.`, 4: `Every 1 to 2 hours is a dosing frequency for infected ulcers, not a gap between drugs.` }, flags: "None." };
// ---------- EYELIDS ----------
Q.l1 = { lec: LIDS, stem: `An 8-day-old puppy has bulging, swollen eyelids on the right side, and pus oozes from the medial corner of the still-fused lids. Which of the following is the most appropriate first step?`,
  options: ["Separate lids by hand", "Incise the fused margin", "Wait until day 14", "Oral antibiotics alone", "Temporary tarsorrhaphy"],
  why: `This is neonatal ophthalmia: infection beneath fused lids. The lids must be opened prematurely by manually separating the upper and lower lids (do not cut them), then the fornix is flushed and frequent topical antibiotics and lubricants are applied because lid function is immature and tear production is low.`,
  wrong: { 1: `The slide says do not cut lids.`, 2: `Ankyloblepharon is normal until 10-14 days, but infection beneath the lids cannot wait.`, 3: `The lids must be opened and the fornix flushed; systemic drugs alone leave pus trapped.`, 4: `Tarsorrhaphy closes lids to protect a globe; these lids must be opened.` }, flags: "None." };
Q.l2 = { lec: LIDS, stem: `A 5-year-old Labrador retriever has a full-thickness laceration through the upper eyelid margin from a fence. You plan a two-layer repair today. Which suture pattern is placed at the lid margin?`,
  options: ["Figure-of-eight", "Vertical mattress", "Horizontal mattress", "Simple continuous", "Simple interrupted"],
  why: `Lacerations are repaired as soon as possible with minimal debridement and a two-layer closure, first aligning the lid margin with a figure-of-eight suture. The conjunctiva is never stitched.`,
  wrong: { 1: `Vertical mattress sutures are used for temporary entropion tacking.`, 2: `Horizontal mattress sutures form a temporary tarsorrhaphy.`, 3: `Simple continuous is used for the deep layer, not the margin.`, 4: `Simple interrupted sutures close the skin away from the margin.` }, flags: "None." };
Q.l3 = { lec: LIDS, stem: `A 10-year-old Labrador retriever has a small mass on the upper eyelid margin that rubs the cornea. It involves about one-quarter of the margin. Which surgical approach is most appropriate?`,
  options: ["V or house excision", "H-plasty sliding graft", "Lip-to-lid flap", "Medial canthoplasty", "Temporary tarsorrhaphy"],
  why: `Canine eyelid tumors are usually benign but irritate the globe. When less than one-third of the lid margin is involved, the lecture uses a V or four-sided "house" excision with a two-layer closure and a figure-of-eight at the margin.`,
  wrong: { 1: `H-plasty is for larger defects.`, 2: `Lip-to-lid flaps reconstruct eyelid agenesis.`, 3: `Medial canthoplasty shortens the fissure in brachycephalics.`, 4: `Tarsorrhaphy protects the globe and removes no tumor.` }, flags: "None." };
Q.l4 = { lec: LIDS, stem: `A 2-year-old Pug has a large palpebral fissure, medial canthal entropion, medial trichiasis, and early pigment on both corneas. The owner worries about proptosis. Which procedure is most appropriate?`,
  options: ["Medial canthoplasty", "Temporary tacking", "Lateral canthoplasty", "Cryotherapy", "Lip-to-lid flap"],
  why: `Macroblepharon is part of the brachycephalic complex and "a proptosis waiting to happen." Medial canthoplasty corrects medial trichiasis, entropion, and euryblepharon, shortens the fissure, and may prevent proptosis.`,
  wrong: { 1: `Tacking is a temporary fix for puppies or spastic entropion.`, 2: `Wyman's lateral canthoplasty addresses lateral entropion, not the medial problem.`, 3: `Cryotherapy treats distichiasis and eyelid tumors.`, 4: `Lip-to-lid flaps repair eyelid agenesis.` }, flags: "None." };
// ---------- CONJUNCTIVA ----------
Q.c1 = { lec: CONJ, stem: `A 7-year-old Shih Tzu has mucoid discharge and a dull cornea in both eyes. Schirmer tear test: 19 mm/min OU (reference 15-25 mm/min). Tear film break-up time is 5 seconds, and rose bengal is retained. Which diagnosis fits best?`,
  options: ["Evaporative dry eye", "Quantitative KCS", "Neurogenic KCS", "Follicular conjunctivitis", "Small dog epiphora"],
  why: `Evaporative dry eye is a tear quality deficiency: a normal STT with signs of KCS, a TFBUT under 10 seconds, and rose bengal retention. It is treated like quantitative KCS.`,
  wrong: { 1: `Quantitative KCS needs a low STT.`, 2: `Neurogenic KCS has low tears plus nasal crusting.`, 3: `Follicles indicate chronic inflammation, not a tear-film problem.`, 4: `Small dog epiphora is tear overflow, not dryness.` }, flags: "None." };
Q.c2 = { lec: CONJ, stem: `A 6-year-old West Highland white terrier with immune-mediated KCS has started topical cyclosporine. How long should treatment continue before it is called a failure?`,
  options: ["3-4 months", "2 weeks", "4-6 weeks", "Full 10-14 days", "3-8 weeks"],
  why: `Cyclosporine increases tear production in 80% of cases, inhibits T helper cells, and reduces pigmentary keratitis. Treat for 3 to 4 months before considering treatment failure.`,
  wrong: { 1: `Two weeks is far too short.`, 2: `4-6 weeks is the CBL's first recheck, not the failure point.`, 3: `10-14 days is the E-collar period after eyelid surgery.`, 4: `3-8 weeks is the steroid taper for follicular conjunctivitis.` }, flags: "None." };
Q.c3 = { lec: CONJ, stem: `A 5-year-old cat that was recently stressed by a move has a recurrent geographic corneal ulcer and conjunctivitis in the left eye. Feline herpesvirus-1 is confirmed, and the disease is the cytolytic form. Which topical treatment is most appropriate?`,
  options: ["Topical cidofovir", "Topical dexamethasone", "Topical cyclosporine", "Oral tetracycline", "Supportive care alone"],
  why: `Cytolytic FHV-1 is treated with antivirals (mainly for corneal involvement), such as topical cidofovir, idoxuridine, trifluridine, or ganciclovir, plus topical antibiotics. Steroids are contraindicated, and stress and steroids trigger recurrence.`,
  wrong: { 1: `Steroids are contraindicated in cytolytic FHV-1.`, 2: `Cyclosporine is for the immunopathologic form.`, 3: `Tetracyclines treat Chlamydia and Mycoplasma.`, 4: `Supportive care and time is the calicivirus plan.` }, flags: "None." };
Q.c4 = { lec: CONJ, stem: `A 5-year-old Doberman pinscher has recurrent mucus collecting at the medial canthus of both eyes. The orbits are deep and the globes relatively small. STT is 20 mm/min, and the Jones test is positive. Which diagnosis is most likely?`,
  options: ["Medial canthal pocket", "Nasolacrimal obstruction", "Small dog epiphora", "Plasmoma", "Medial entropion"],
  why: `Medial canthal pocket syndrome affects large dogs (Dobermans, Labs, Boxers) with large, deep orbits and small globes. The large nasal fornix traps debris, causing conjunctivitis and mucus at the medial canthus.`,
  wrong: { 1: `A positive Jones test shows the duct is open.`, 2: `Small dog epiphora affects small dogs and brachycephalic cats.`, 3: `Plasmoma is an immune-mediated third eyelid lesion.`, 4: `Medial entropion is a brachycephalic problem with shallow orbits.` }, flags: "None." };
// ---------- LENS ----------
Q.n1 = { lec: LENS, stem: `A 10-year-old Labrador retriever's owner reports cloudy pupils. The dog navigates well. After dilation and retroillumination, the tapetal reflection is seen clearly through a gray central nucleus. Which diagnosis fits best?`,
  options: ["Nuclear sclerosis", "Incipient cataract", "Immature cataract", "Hypermature cataract", "Posterior luxation"],
  why: `Nuclear sclerosis is a normal aging change after 7 to 8 years: the nucleus becomes densely packed with normal fibers. Dogs remain visual with a tapetal reflection, and retroillumination separates it from cataract.`,
  wrong: { 1: `An incipient cataract is a focal opacity under 15%.`, 2: `An immature cataract shows opacity of 15-99% blocking part of the reflex.`, 3: `Hypermature cataracts show sparkling plaques and a wrinkled capsule.`, 4: `A posteriorly luxated lens shows its margin through the pupil.` }, flags: "None." };
Q.n2 = { lec: LENS, stem: `A 12-year-old cat has an anteriorly luxated lens in the left eye. Which underlying cause is most common in cats?`,
  options: ["Chronic uveitis", "Zonular dysplasia", "Diabetes mellitus", "Buphthalmos from glaucoma", "Hypermature cataract"],
  why: `Secondary lens luxation follows glaucoma with buphthalmos, hypermature cataract, or chronic uveitis, which the lecture names as the most common cause in cats.`,
  wrong: { 1: `Zonular dysplasia causes primary luxation in terriers.`, 2: `Diabetic cataracts are extremely rare in cats.`, 3: `Buphthalmos is a cause, but not the most common one in cats.`, 4: `Hypermature shrinkage is a cause, but not the leading feline one.` }, flags: "None." };
Q.n3 = { lec: LENS, stem: `A 9-year-old dog has mature cataracts with aqueous flare and miosis. The owner declines surgery. Which plan is most appropriate?`,
  options: ["Topical steroid, IOP checks", "Recheck once the cataract is ripe", "Topical antibiotic ointment", "No treatment without surgery", "Oral pilocarpine to effect"],
  why: `Lens-induced uveitis must be treated and IOP monitored even when owners decline surgery. Therapy includes topical steroids or NSAIDs, atropine, and systemic NSAIDs.`,
  wrong: { 1: `Waiting until cataracts are "ripe" lowers surgical success and leaves LIU untreated.`, 2: `No ulcer means no topical antibiotics.`, 3: `The slide says to treat LIU even without surgery.`, 4: `Pilocarpine is for neurogenic KCS.` }, flags: "None." };
// ---------- CORNEA ----------
Q.k1 = { lec: CORN, stem: `A 10-year-old Boston terrier has a non-painful blue haze that started in the temporal cornea of both eyes and has spread axially, becoming denser over months. No vessels are present. Which diagnosis fits best?`,
  options: ["Endothelial dystrophy", "Lipid dystrophy", "Chronic superficial keratitis", "Bullous keratopathy", "Corneal degeneration"],
  why: `Corneal endothelial dystrophy affects Boston terriers, Chihuahuas, and Dachshunds and starts as temporal edema that extends axially and becomes denser. Treatment includes 5-10% NaCl and Gunderson flaps.`,
  wrong: { 1: `Lipid dystrophy is white or shiny, not blue edema.`, 2: `Pannus starts temporally but brings vessels and pigment.`, 3: `Bullous keratopathy is acute and linked to immunosuppressive therapy.`, 4: `Degeneration involves lipid or mineral with vessels.` }, flags: "None." };
Q.k2 = { lec: CORN, stem: `A 5-year-old German Shepherd has pannus with vessels and pigment migrating from the temporal limbus. The owner asks what to expect. Which statement is correct?`,
  options: ["Lifelong control, no cure", "Grid keratotomy cures it", "Cure after 6 weeks of steroid", "Antibiotics until healed", "Superficial keratectomy cures it"],
  why: `Pannus (chronic superficial keratitis) is immune-mediated and worsened by UV. Management is medical with no cure: topical steroids and cyclosporine or tacrolimus, with keratectomy, beta irradiation, and UV prevention as adjuncts.`,
  wrong: { 1: `Grid keratotomy is for indolent ulcers.`, 2: `Therapy is lifelong, not a short course.`, 3: `Pannus is not an infection or an ulcer.`, 4: `Keratectomy is an option, not a cure.` }, flags: "None." };
Q.k3 = { lec: CORN, stem: `A 3-year-old Beagle has a simple, non-infected superficial corneal abrasion. Which topical antibiotic plan is most appropriate?`,
  options: ["NeoPolyBac every 6-8 hours", "NeoPolyBac every 1-2 hours", "Ciprofloxacin every 1-2 hours", "Cefazolin every 6-8 hours", "Steroid-antibiotic every 6-8 hours"],
  why: `Simple ulcers get broad-spectrum prophylaxis (polypeptides such as bacitracin, neomycin, polymyxin), not the "big guns." Prophylactic dosing is every 6-8 hours; infected ulcers get every 1-2 hours initially.`,
  wrong: { 1: `Every 1-2 hours is for established infection.`, 2: `Fluoroquinolones are saved for select cases based on culture.`, 3: `Cephalosporins are saved for culture-guided cases.`, 4: `Topical steroids are contraindicated with ulcers.` }, flags: "None." };
Q.k4 = { lec: CORN, stem: `A 7-year-old Persian cat with a history of feline herpesvirus has a dark brown to black plaque in the central cornea of the right eye with mild blepharospasm. Which diagnosis fits best?`,
  options: ["Corneal sequestrum", "Pigmentary keratitis", "Eosinophilic keratitis", "Florida keratopathy", "Corneal melanoma"],
  why: `Corneal sequestration (corneal black spot or mummification) affects Persians and other predisposed breeds, with chronic irritation and FHV-1 as contributors. Treatment is superficial keratectomy, with a graft for deeper lesions.`,
  wrong: { 1: `Pigmentary keratitis is a Pug and Shih Tzu disease of chronic irritation.`, 2: `Eosinophilic keratitis forms white to pink plaques.`, 3: `Florida spots are non-painful and not black plaques.`, 4: `Corneal neoplasia is uncommon in small animals.` }, flags: "None." };
Q.k5 = { lec: CORN, stem: `A 6-year-old cat has a white to pink, fleshy plaque at the lateral limbus extending onto the cornea, with a nearby ulcer that has not healed. Which test is most useful for diagnosis?`,
  options: ["Corneal cytology", "Aerobic culture", "Tonometry", "Rose bengal stain", "Jones test"],
  why: `Eosinophilic (proliferative) keratitis forms these plaques in cats and horses. Cytology is diagnostic, showing eosinophils, mast cells, plasma cells, and lymphocytes.`,
  wrong: { 1: `Culture is for infected or melting ulcers.`, 2: `Tonometry measures IOP.`, 3: `Rose bengal shows mucin deficiency.`, 4: `The Jones test checks nasolacrimal patency.` }, flags: "None." };
// ---------- LARGE ANIMAL EYE ----------
Q.a1 = { lec: LAEYE, stem: `A 9-year-old cow will have the third eyelid excised for squamous cell carcinoma. The owner worries about dry eye afterward. What is the most accurate counsel?`,
  options: ["KCS is not expected", "68% risk of KCS", "43% risk of KCS", "14% risk of KCS", "Lifelong lubricants needed"],
  why: `The large animal lecture states that nictitans excision does not lead to KCS in large animals. Complications are incomplete excision, hemorrhage, and rarely orbital fat prolapse.`,
  wrong: { 1: `68% is the canine rate after gland excision.`, 2: `43% is the canine rate with medical treatment of cherry eye.`, 3: `14% is the canine rate after gland repositioning.`, 4: `KCS is not expected, so lifelong lubrication is not planned.` }, flags: "None." };
Q.a2 = { lec: LAEYE, stem: `During a standing enucleation in a sedated cow, the heart rate drops sharply as the globe is pulled forward to transect the optic nerve. Which explains this?`,
  options: ["Vasovagal reflex", "Orbital hemorrhage", "Orbital fat prolapse", "Ring block failure", "Auriculopalpebral block"],
  why: `Gentle traction and blind transection of the optic nerve can trigger a vasovagal reflex, causing bradycardia or asystole. The nerve can be clamped first.`,
  wrong: { 1: `Hemorrhage is managed by dissecting close to the sclera and packing; the slide ties bradycardia to the vasovagal reflex.`, 2: `Fat prolapse is a rare complication of nictitans excision.`, 3: `Ring block failure causes eyelid pain at the incision, not traction bradycardia.`, 4: `This block provides upper lid akinesia only.` }, flags: "None." };
Q.a3 = { lec: LAEYE, stem: `A 3-day-old lamb has an inward-rolling lower eyelid in both eyes. Manual eversion and antibiotic ointment have not kept the lids out, and the corneas are not ulcerated. Which is the most appropriate next step?`,
  options: ["Michel suture clips", "Permanent Hotz-Celsus", "Enucleation", "Third eyelid flap", "Topical steroid"],
  why: `For lamb entropion, mild cases get manual eversion and antibiotic ointment; Michel clips placed in the skin below the lid pull it outward and drop off on their own. Surgery is for stubborn or complicated cases with ulcers.`,
  wrong: { 1: `Permanent correction is never done under 6 months of age.`, 2: `Enucleation is for neoplasia, proptosis, or infection.`, 3: `A third eyelid flap protects an ulcer but does not evert the lid.`, 4: `Steroids do not correct lid position.` }, flags: "None." };
// ---------- EQUINE DERMATOLOGY ----------
Q.q1 = { lec: EQD, stem: `A 10-year-old Icelandic horse has intense mane and tail head pruritus every summer when midges are active. Which management step best reduces exposure?`,
  options: ["Stable at dusk and dawn", "Oral ivermectin", "Topical imiquimod", "Enilconazole wash", "Turnout at dusk and dawn"],
  why: `Sweet itch is Culicoides hypersensitivity, the commonest cause of severe pruritus, overrepresented in Icelandic, Shire, and Welsh breeds. Management is stabling at dusk and dawn with high-velocity fans, suits, repellents, steroids, and omega-3s.`,
  wrong: { 1: `Ivermectin treats lice and habronemiasis.`, 2: `Imiquimod treats aural plaques.`, 3: `Enilconazole treats ringworm.`, 4: `Midges feed at dusk and dawn, so turnout then increases exposure.` }, flags: "None." };
Q.q2 = { lec: EQD, stem: `In the rainy season on a tropical island, a 7-year-old horse kept outdoors has crusted, matted tufts of hair along the back. Smears from the scabs show a Gram-positive branching actinomycete. Which treatment is most appropriate?`,
  options: ["Remove crusts, chlorhexidine", "Enilconazole wash", "Benign neglect", "Intralesional cisplatin", "Systemic corticosteroids alone"],
  why: `Rain rot (Dermatophilus congolensis) is common in wet, humid climates. Treatment is soaking and removing scabs, chlorhexidine, and an antibacterial ointment, with systemic antibiotics in severe cases.`,
  wrong: { 1: `Enilconazole treats ringworm.`, 2: `Benign neglect is for small occult sarcoids or subcutaneous emphysema.`, 3: `Cisplatin is chemotherapy for tumors.`, 4: `Steroids alone do not treat a bacterial infection.` }, flags: "None." };
Q.q3 = { lec: EQD, stem: `A 14-year-old pony with a history of laminitis develops widespread hives an hour after an injectable drug. Which treatment is most appropriate?`,
  options: ["Oral cetirizine", "Dexamethasone injection", "Oral prednisolone", "Oral ivermectin", "Trimethoprim-sulfa"],
  why: `Urticaria is treated by removing the allergen, corticosteroids (caution in laminitis-prone horses, using an NSAID instead), and antihistamines such as cetirizine.`,
  wrong: { 1: `Steroids carry laminitis risk in this pony.`, 2: `Prednisolone is still a steroid.`, 3: `Ivermectin treats parasites.`, 4: `Trimethoprim-sulfa is for pastern dermatitis.` }, flags: "None." };
// ---------- FARM ANIMAL DERMATOLOGY ----------
Q.f1 = { lec: FAD, stem: `A 12-cow hobby herd has warts spreading after all animals were ear-tagged and tattooed with the same tools. What is the most practical control step?`,
  options: ["Clean shared tagging tools", "Autogenous vaccine", "Commercial vaccine", "Surgical removal of all warts", "Orf vaccine scarification"],
  why: `Papillomavirus spreads iatrogenically, and management includes hygiene of tattoo pliers, ear taggers, and halters. Autogenous vaccines are not a small herd option, most warts regress, and fly control helps.`,
  wrong: { 1: `Autogenous vaccines are not a small herd option.`, 2: `The strain may not be represented in a commercial vaccine.`, 3: `Most warts regress, and removal does not stop spread.`, 4: `The orf vaccine targets a different virus.` }, flags: "None." };
Q.f2 = { lec: FAD, stem: `A dairy farmer asks why to treat calves with gray-white, non-pruritic, crusted, alopecic lesions around the eyes caused by Trichophyton verrucosum. What is the main benefit of treatment?`,
  options: ["Less environmental spread", "Relieve intense pruritus", "Kill the worm in the skin", "Cure faster than untreated", "Replace US vaccination"],
  why: `Cattle ringworm resolves in spite of treatment, but treatment reduces environmental contamination from hardy spores. It is zoonotic and not pruritic; there is no vaccine in the US.`,
  wrong: { 1: `Ringworm is not pruritic.`, 2: `Ringworm is a fungus, not a worm.`, 3: `Animals recover in spite of treatment.`, 4: `There is no ringworm vaccine in the US.` }, flags: "Recovery time conflicts (4-5 weeks vs 90 days) were avoided." };
Q.f3 = { lec: FAD, stem: `On a crowded, poorly cleaned pig farm, many growers have umbilicated crusts on the ventral abdomen and face, and hog lice are abundant. Which control step best prevents spread?`,
  options: ["Control hog lice", "Vaccinate the sows", "Zinc in the ration", "Antiviral therapy", "Culture affected skin"],
  why: `Swine pox is spread by contact, fomites, and mechanically by Haematopinus suis and biting flies. There is no specific antiviral and no commercial vaccine; control lice and insects, isolate, and improve sanitation.`,
  wrong: { 1: `No commercial swine pox vaccine exists.`, 2: `Zinc treats parakeratosis.`, 3: `There is no specific antiviral therapy.`, 4: `Culture confirms exudative epidermitis, a bacterial disease.` }, flags: "None." };
Q.f4 = { lec: FAD, stem: `After a wet season, many sheep have small coalescing scabs on the lower legs and lumpy wool on the back, and impression smears from scabs show Dermatophilus congolensis. What is the top management priority?`,
  options: ["Reduce skin wetness", "Penicillin for all sheep", "Spray crusts with iodine", "Live orf vaccine", "Whitfield's ointment"],
  why: `Dermatophilus needs damaged, wet skin. Removing predisposing factors is the most important step, then antibiotics and antibacterial shampoos worked into the scab.`,
  wrong: { 1: `Antibiotics work, but removing predisposing factors comes first.`, 2: `Spraying does not penetrate the scab.`, 3: `Orf vaccine prevents a different virus.`, 4: `Whitfield's ointment treats ringworm.` }, flags: "None." };
Q.f5 = { lec: FAD, stem: `A beef cow has red, sloughing skin only in the white areas of her face and udder after grazing a weedy pasture. Which test is needed to classify the photosensitization?`,
  options: ["Serum liver enzymes", "Skin scraping", "Fungal culture of crusts", "Impression smear", "Zinc levels"],
  why: `Photosensitization affects only unpigmented skin. Diagnosis includes ruling out primary liver disease and identifying dietary risks such as St. John's wort, senecio, and lantana.`,
  wrong: { 1: `Scrapings find mites.`, 2: `Fungal culture confirms ringworm.`, 3: `Smears diagnose Dermatophilus.`, 4: `Zinc is checked for parakeratosis and pemphigus.` }, flags: "None." };
// ---------- EQUINE WOUNDS ----------
Q.w1 = { lec: WND, stem: `A 6-year-old horse has a 3-day-old wound over the forearm that is warm, swollen, and malodorous. There is no synovial, bone, or cellulitis involvement. Which treatment is most appropriate?`,
  options: ["Lavage and topical therapy", "Systemic broad-spectrum antibiotics", "Regional limb perfusion", "Arthroscopic lavage", "Immediate skin graft"],
  why: `Infected wounds are managed with lavage, debridement, topical antimicrobials, and antimicrobial dressings. Systemic antimicrobials are only for synovial, osseous, cellulitis, or large infected wounds.`,
  wrong: { 1: `Systemic drugs are reserved for complicated wounds.`, 2: `Regional perfusion is for distal limb and synovial infection.`, 3: `Arthroscopy is for synovial wounds.`, 4: `Grafts need a healthy, non-infected bed.` }, flags: "None." };
Q.w2 = { lec: WND, stem: `Punch grafts are placed into a healthy granulation bed on a horse's cannon wound. When should the first bandage change be done?`,
  options: ["At 7 days", "At 24 hours", "At 3 days", "At 14 days", "At 21 days"],
  why: `The bandage is left in place for 7 days without disturbing the wound bed. Donor skin comes from areas such as the neck or pectorals and keeps its color and hair direction.`,
  wrong: { 1: `24 hours is the pressure bandage after enucleation.`, 2: `Earlier changes disturb the bed.`, 3: `14 days is an eyelid suture removal time.`, 4: `21 days is the late tarsorrhaphy removal time.` }, flags: "None." };
Q.w3 = { lec: WND, stem: `A 5-year-old horse has a nodular mass on the eyelid that you suspect is a sarcoid. Which diagnostic approach is preferred?`,
  options: ["Excisional biopsy", "Incisional biopsy", "Fine-needle aspirate", "Skin scraping", "Radiography"],
  why: `Sarcoid diagnosis is by appearance and biopsy, specifically excisional, with histopathology. "Never annoy a sarcoid": treatment always uses adjunctive therapy and recurrence is high.`,
  wrong: { 1: `Partial sampling annoys a sarcoid.`, 2: `FNA is used for melanoma.`, 3: `Scrapings find mites and lice.`, 4: `Radiography diagnoses dentigerous cysts and foreign bodies.` }, flags: "None." };
// ---------- EYE CBL ----------
Q.e1 = { lec: CBLE, stem: `A 4-year-old dog suddenly squints in both eyes. Both anterior chambers are cloudy, the pupils are small, IOP is 6 mmHg OU (reference 10-25 mmHg), and fluorescein is negative. Which treatment is most appropriate while the cause is investigated?`,
  options: ["Topical steroid and atropine", "Topical antibiotic and atropine", "Prostaglandin analogue", "Cyclosporine and tears", "Oral doxycycline"],
  why: `As in Lea's bilateral anterior uveitis, work up the etiology and give topical steroids q6h, atropine q8h, and systemic NSAIDs. Steroids are safe because fluorescein is negative; taper slowly and treat 30 days past resolution.`,
  wrong: { 1: `No ulcer means no topical antibiotics.`, 2: `Prostaglandin analogues lower high IOP in glaucoma.`, 3: `Cyclosporine and tears treat KCS.`, 4: `Doxycycline was used to slow corneal melting.` }, flags: "New case modeled on Lea." };
Q.e2 = { lec: CBLE, stem: `In midsummer, 8 of 60 pastured yearling heifers have unilateral blepharospasm, central corneal opacity, and fluorescein uptake. Which herd step targets a key risk factor?`,
  options: ["Fly control", "Zinc supplementation", "Removing bracken fern", "Autogenous wart vaccine", "Selecting pigmented eyelids"],
  why: `IBK (pink eye) is multifactorial: bacteria (especially Moraxella bovis) plus flies, UV, and mechanical irritation. It affects growing animals; flies were abundant in the CBL outbreak.`,
  wrong: { 1: `Zinc treats parakeratosis in pigs.`, 2: `Bracken fern with papillomavirus causes enzootic hematuria.`, 3: `Wart vaccines target papillomavirus.`, 4: `Lack of pigment is the SCC risk factor.` }, flags: "None." };
Q.e3 = { lec: CBLE, stem: `A 10-year-old white-faced cow has a raised, pink, proliferative, non-ulcerated mass on the third eyelid that has grown over weeks. She has no blepharospasm and is otherwise healthy. Which diagnosis is most likely?`,
  options: ["Ocular squamous cell carcinoma", "Infectious bovine keratoconjunctivitis", "Papilloma", "Lymphoma", "Foreign body granuloma"],
  why: `Ocular SCC is the most common ocular tumor in cattle, at the third eyelid, limbus, or eyelids, linked to UV and lack of pigment. It is non-painful early, proliferative, and chronic, unlike painful, acute, ulcerative IBK.`,
  wrong: { 1: `IBK is painful, acute, and ulcerative.`, 2: `Papilloma is a differential confirmed by biopsy, but SCC is the top differential.`, 3: `Lymphoma is less likely than the most common ocular tumor.`, 4: `There was no trauma or foreign body history.` }, flags: "None." };
Q.e4 = { lec: CBLE, stem: `A 6-year-old Shih Tzu has thick mucoid discharge, corneal vessels, and pigment in both eyes. STT: 7 mm/min OD, 9 mm/min OS (reference 15-25 mm/min); IOP 15 mmHg OU; fluorescein negative OU. Which medical plan is most appropriate?`,
  options: ["Cyclosporine, tears, steroid", "Antibiotic ointment and atropine", "Parotid duct transposition", "Oral pilocarpine", "Grid keratotomy"],
  why: `As in King's case, this is KCS. Goals are stimulating tears, supplementing tears, and decreasing surface inflammation: cyclosporine, artificial tears, and topical dexamethasone (fluorescein negative). Recheck in 4-6 weeks.`,
  wrong: { 1: `Atropine is for uveitis with ulcers; no ulcer is present.`, 2: `Surgery is a referral option only if medical therapy fails.`, 3: `Pilocarpine is for neurogenic KCS with a dry nostril.`, 4: `Grid keratotomy treats indolent ulcers.` }, flags: "New case modeled on King." };
// ---------- ALPACA CBL ----------
Q.p1 = { lec: CBLA, stem: `A 5-year-old alpaca has a superficial corneal ulcer with no underlying cause found. It is treated with meloxicam and topical antibiotic ointment. By about when should an uncomplicated ulcer like this heal?`,
  options: ["5-6 days", "About 1 day", "About 3 weeks", "About 6 weeks", "About 10 days"],
  why: `The Woody takeaway: a non-complicated ulcer should heal in 5-6 days; a delay without an identified cause means an indolent ulcer. Rule out contributing factors and recheck often.`,
  wrong: { 1: `One day is too soon for epithelium moving 0.5-1 mm/day.`, 2: `Three weeks was Woody's indolent ulcer after debridement.`, 3: `Six weeks is the time for basement membrane attachment.`, 4: `Woody resolved in 10 days, later than expected for simple ulcers.` }, flags: "None." };

const order = [
  "x1","l1","k1","f1","c1","e1","q1","n1","w1","a1",
  "x2","f2","k2","l2","e2","c2","f3","q2","n2","k3",
  "x3","a2","w2","e3","l3","c3","f4","k4","x4","p1",
  "q3","f5","n3","a3","w3","l4","c4","x5","e4","k5",
];
const pos = [2,0,3,1,4, 1,4,0,3,2, 3,2,4,0,1, 4,1,2,0,3, 0,3,1,4,2, 2,4,3,1,0, 1,0,4,2,3, 3,2,0,4,1];
const qs = order.map((k, i) => {
  const q = Q[k], p = pos[i];
  const idx = [1, 2, 3, 4]; idx.splice(p, 0, 0);
  const wrong = {}; idx.forEach((o, n) => { if (o) wrong[n] = q.wrong[o]; });
  return { lec: q.lec, stem: q.stem, options: idx.map((o) => q.options[o]), correct: p, why: q.why, wrong, flags: q.flags, key: k };
});
module.exports = { qs };
