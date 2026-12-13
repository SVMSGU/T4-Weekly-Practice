// Week 15 Exam Mode: 40 questions, correct-first then placed
const { UV, GL, PS, OM, LA, VL } = require("./lec");
const Q = {};
// ---------- UVEA ----------
Q.u1 = { lec: UV, stem: `A 9-year-old Appaloosa mare has had low-grade, persistent inflammation in both eyes for months, without obvious painful attacks. Both eyes now have posterior synechiae and early cataracts. Which of the following is the most likely diagnosis?`,
  options: ["Equine recurrent uveitis", "Immune-mediated keratitis", "Corpora nigra cysts", "Equine glaucoma", "Ocular onchocerciasis"],
  why: `ERU is a chronic, immune-mediated uveitis with repeated or persistent bouts of inflammation and is the most common cause of blindness in horses. The lecture lists an insidious subset in Appaloosas, alongside the classic waxing and waning form and a posterior form. Synechiae and cataract are listed sequelae of uveitis.`,
  wrong: { 1: `IMMK is a disease of the corneal surface with low pain, not intraocular inflammation with synechiae.`, 2: `Iris cysts of the corpora nigra may cause headshaking, not chronic uveitis.`, 3: `Equine glaucoma is mostly secondary to ERU, so it is a consequence, not the primary diagnosis.`, 4: `Onchocerca larvae can invade the eye, but the insidious Appaloosa pattern is the lecture's ERU subset.` }, flags: "None." };
Q.u2 = { lec: UV, stem: `A 7-year-old Golden Retriever from an American line has chronic uveitis in both eyes. There is radial pigment on the anterior lens capsule in a spokewheel pattern, iris hyperpigmentation, and several thin-walled uveal cysts. Which of the following is the most likely diagnosis?`,
  options: ["Pigmentary uveitis", "Uveodermatologic syndrome", "Iris melanoma", "Iris atrophy", "Lens-induced uveitis"],
  why: `Golden Retriever pigmentary uveitis is an acute, chronic, and recurrent panuveitis of American lines, with pigment exfoliation (iris hyperpigmentation, spokewheel pigment on the lens capsule), synechiae, and anterior uveal cysts. With chronicity, secondary glaucoma and cataract are common, and angle collapse plus cysts contribute to the glaucoma.`,
  wrong: { 1: `UDS causes iris depigmentation in arctic breeds, not pigment deposition in Goldens.`, 2: `Melanomas are the most common canine uveal tumor, but they do not cause spokewheel capsular pigment with cysts.`, 3: `Iris atrophy is senile and causes holes and a scalloped pupil.`, 4: `LIU follows cataract; it does not explain capsular pigment and cysts in a Golden.` }, flags: "None." };
Q.u3 = { lec: UV, stem: `An 8-week-old Basenji puppy has fine strands running from the iris collarette of one side of the pupil to the other in both eyes. The cornea and lens are clear. Which of the following is the most likely diagnosis?`,
  options: ["Persistent pupillary membranes", "Iris coloboma", "Correctopia", "Multiple ocular anomaly syndrome", "Posterior synechiae"],
  why: `In the fetus the pupil is closed by a pupillary membrane that regresses before or soon after birth. Remnants (PPMs) can attach iris-to-iris, iris-to-lens, or iris-to-cornea, and PPMs are heritable in the Basenji and the Collie.`,
  wrong: { 1: `A coloboma is an absence of iris tissue (a hole), not a strand.`, 2: `Correctopia is an eccentric pupil.`, 3: `ASD (MCOA) is a syndrome of several anomalies such as cysts, cataract, and microphthalmia, not isolated strands.`, 4: `Synechiae are a sequela of uveitis; this puppy has no inflammation.` }, flags: "None." };
Q.u4 = { lec: UV, stem: `A 13-year-old castrated Miniature Poodle squints in bright sunlight. Both irises have multiple holes, the pupillary margins are scalloped, and the PLRs are incomplete. There is no flare and IOP is normal. Which of the following is the lecture's only treatment for this condition?`,
  options: ["Goggles", "Topical atropine", "Topical prednisolone", "Laser removal", "Topical NSAID"],
  why: `Iris atrophy is usually senile: multiple holes develop, the pupillary margin becomes scalloped, and the pupil responds incompletely. Affected animals may have photophobia, and the lecture states the only treatment is goggles.`,
  wrong: { 1: `Atropine dilates the pupil and would worsen light sensitivity.`, 2: `Steroids treat uveitis, and this eye has no inflammation.`, 3: `Aspiration or laser removal is for iris cysts in the visual axis.`, 4: `NSAIDs treat uveitis, which is absent here.` }, flags: "None." };
Q.u5 = { lec: UV, stem: `A 12-year-old cat has had flat brown iris freckles in the left eye for 3 years. Which new finding most strongly suggests transformation to melanoma?`,
  options: ["Dyscoria", "Unchanged flat freckles", "Smooth fluid-filled cyst", "Freckles spreading slowly", "Normal pupil mobility"],
  why: `In feline diffuse iris melanosis, signs of transformation to melanoma include increased size or thickness of the pigmented area, a pigmented mass in the angle, dyscoria, changes in pupil mobility, and rising IOP. FDIM can metastasize to the liver, spleen, and lungs, and the eye should be enucleated if secondary glaucoma develops.`,
  wrong: { 1: `Stable flat freckles are the melanosis stage.`, 2: `A smooth fluid-filled structure suggests a cyst, not a mass.`, 3: `Slow spread is part of melanosis; thickening and structural change signal transformation.`, 4: `A change in pupil mobility is the warning sign, not normal motion.` }, flags: "None." };
Q.u6 = { lec: UV, stem: `A 7-year-old Boxer has bilateral anterior uveitis, and all peripheral lymph nodes are firm and enlarged. Which of the following is the most likely secondary intraocular tumor?`,
  options: ["Lymphoma", "Uveal melanoma", "Iridociliary adenoma", "Diffuse iris melanoma", "Post-traumatic sarcoma"],
  why: `Melanocytic tumors are the most common primary intraocular tumors, and lymphoma is the most common secondary intraocular tumor. Lymphoma is generally systemic, so systemic disease must be treated along with the uveitis. Aqueous centesis is low yield except for lymphoma.`,
  wrong: { 1: `Melanomas are the most common primary uveal tumor in dogs and are not linked to lymphadenopathy.`, 2: `Iridociliary adenomas are primary tumors with almost always benign behavior.`, 3: `Diffuse iris melanoma is a feline tumor.`, 4: `Post-traumatic sarcoma occurs in cats after penetrating trauma.` }, flags: "Boxer breed is a supplied detail." };
Q.u7 = { lec: UV, stem: `A 6-year-old cat has posterior uveitis (chorioretinitis) in both eyes, and a systemic NSAID is chosen. Which of the following is listed for cats?`,
  options: ["Robenacoxib", "Carprofen", "Flunixin", "Phenylbutazone", "Nepafenac"],
  why: `Posterior uveitis needs systemic therapy. The lecture's systemic NSAIDs are carprofen, meloxicam, cimicoxib, and robenacoxib for dogs; meloxicam and robenacoxib for cats; and flunixin, firocoxib, meloxicam, and phenylbutazone for horses.`,
  wrong: { 1: `Carprofen is listed for dogs only.`, 2: `Flunixin is an equine NSAID.`, 3: `Phenylbutazone is an equine NSAID.`, 4: `Nepafenac is a newer topical NSAID added to systemic therapy, not a systemic drug.` }, flags: "None." };
// ---------- GLAUCOMA ----------
Q.g1 = { lec: GL, stem: `A 4-year-old Beagle has slowly rising IOP in both eyes found at a routine visit. The angles look open on gonioscopy, and the dog still sees well. Which form of glaucoma is most likely?`,
  options: ["Primary open angle", "Primary narrow-closed angle", "Congenital glaucoma", "Lens-induced glaucoma", "Aqueous misdirection"],
  why: `Primary open-angle glaucoma is inherited (the Beagle has an ADAMTS10 mutation), has an insidious onset, maintains vision longer, is recognized late, and is bilateral at presentation. The angle and scleral cleft are open at first.`,
  wrong: { 1: `Narrow-closed angle glaucoma has abrupt IOP spikes and is unilateral at first.`, 2: `Congenital glaucoma is a developmental drainage defect with profound buphthalmia.`, 3: `Secondary glaucoma needs a preceding condition such as cataract or LIU.`, 4: `Aqueous misdirection is mainly feline, with a very shallow anterior chamber.` }, flags: "None." };
Q.g2 = { lec: GL, stem: `Dorzolamide is added to a dog's glaucoma treatment. Where is aqueous humor actively secreted, the process this drug targets?`,
  options: ["Nonpigmented ciliary epithelium", "Iridocorneal angle", "Retinal pigment epithelium (RPE)", "Iris stroma", "Corneal endothelium"],
  why: `Aqueous is made by active secretion in the non-pigmented ciliary epithelium (which depends on carbonic anhydrase) and by ultrafiltration of plasma. Carbonic anhydrase inhibitors such as dorzolamide decrease production. In the lecture's "kitchen sink," the ciliary body is the faucet and the iridocorneal angle is the drain.`,
  wrong: { 1: `The iridocorneal angle is the drain, not the faucet.`, 2: `The RPE is part of the blood-retinal barrier.`, 3: `The iris stroma is where melanoma infiltrates, not where aqueous is made.`, 4: `Endothelial loss affects corneal clarity, not aqueous production.` }, flags: "None." };
Q.g3 = { lec: GL, stem: `A dog with acute primary glaucoma (no lens luxation) received latanoprost every 15 minutes for one hour and then mannitol IV, but IOP is still 56 mmHg. What is the next step?`,
  options: ["Aqueocentesis", "Topical pilocarpine", "Topical atropine", "Oral opioids", "Repeat latanoprost hourly"],
  why: `If IOP does not come down with a prostaglandin analogue or mannitol, the lecture's next step is aqueocentesis: deep sedation (preferably GA), dilute betadine prep, a 30-gauge needle, and no contact with iris or lens. Surgery should still be considered.`,
  wrong: { 1: `Parasympathomimetics do not work well in dogs and cats.`, 2: `Atropine causes post-dilation IOP elevations.`, 3: `Opioids may blunt discomfort but do not relieve pressure pain.`, 4: `The latanoprost protocol has already failed.` }, flags: "None." };
Q.g4 = { lec: GL, stem: `Mannitol is chosen for a dog with acute glaucoma. Which dose and route does the lecture give?`,
  options: ["1-2 g/kg IV", "1-2 mg/kg IV", "10-20 g/kg IV", "1-2 g/kg PO", "1-2 g/kg SC"],
  why: `The emergency protocol is mannitol IV at 1-2 g/kg, then withholding water for 4 hours, then starting maintenance topicals (CAI q8h and beta-blocker q8-12h). Hyperosmotics are the lecture's "emergency drugs."`,
  wrong: { 1: `The unit is grams per kilogram, not milligrams.`, 2: `This is ten times the lecture's dose.`, 3: `The lecture gives mannitol intravenously.`, 4: `The lecture gives mannitol intravenously.` }, flags: "None." };
Q.g5 = { lec: GL, stem: `A 10-year-old cat with feline asthma has secondary glaucoma after uveitis. Which topical drug is the safest choice to lower IOP?`,
  options: ["Dorzolamide", "Timolol", "Latanoprost", "Pilocarpine", "Atropine sulfate"],
  why: `The lecture warns to be careful with beta-blockers in cats with asthma or respiratory disease, and states that prostaglandin analogues cause miosis in cats but often (about 50%) do not decrease IOP. A carbonic anhydrase inhibitor fits.`,
  wrong: { 1: `Beta-blockers need caution in cats with asthma.`, 2: `PG analogues often fail to lower IOP in cats and are pro-inflammatory.`, 3: `Parasympathomimetics do not work well in cats.`, 4: `Atropine causes post-dilation IOP elevations.` }, flags: "None." };
Q.g6 = { lec: GL, stem: `An 11-year-old cat had a penetrating cat-claw injury that damaged the lens 4 years ago. Now the eye has uveitis, glaucoma, hemorrhage, and a white-to-pink intraocular mass. What is the most likely diagnosis?`,
  options: ["Post-traumatic sarcoma", "Feline diffuse iris melanoma", "Ocular lymphoma", "Iris cyst", "Iridociliary adenoma"],
  why: `Any penetrating trauma, especially with lens damage, can incite post-traumatic sarcoma in the cat, along with chronic uveitis. It presents with uveitis, glaucoma, hemorrhage, and white-to-pink masses and is aggressive and non-responsive.`,
  wrong: { 1: `FDIM begins as flat pigmented freckles, not a white-pink mass after trauma.`, 2: `Lymphoma is often FeLV-related and systemic.`, 3: `Cysts are smooth, regular, and fluid-filled.`, 4: `Iridociliary adenomas are described in dogs with benign behavior.` }, flags: "None." };
Q.g7 = { lec: GL, stem: `A horse with ERU has a mid-range pupil and corneal edema in the right eye, but IOP is 22 mmHg today. Which approach is best for detecting glaucoma in this horse?`,
  options: ["Serial tonometry", "One IOP reading", "Electroretinography", "Fluorescein stain", "Corneal cytology"],
  why: `Equine glaucoma is mostly secondary (ERU) and can be hard to diagnose because IOP can fluctuate wildly and may not be elevated when measured. A mid-range to mydriatic pupil with concurrent inflammation is suggestive, so repeated IOP checks are needed.`,
  wrong: { 1: `IOP fluctuates in horses, so one normal reading does not exclude glaucoma.`, 2: `ERG assesses retinal function, not IOP.`, 3: `Fluorescein detects ulcers.`, 4: `Corneal cytology is for IMMK.` }, flags: "None." };
// ---------- POSTERIOR SEGMENT ----------
Q.p1 = { lec: PS, stem: `On a pre-purchase exam, a horse's retinal vessels extend only a short distance around the optic nerve head. The rest of the fundus is normal. What is the best interpretation?`,
  options: ["Paurangiotic pattern", "Retinal vessel attenuation", "Holangiotic pattern", "Optic nerve atrophy", "Retinal detachment"],
  why: `The equine fundus is paurangiotic: vessels lie only close to the optic nerve head. Dogs and cats are holangiotic, with vessels through the whole retina. The equine optic nerve is oval, the cat's is round, and the dog's is triangular.`,
  wrong: { 1: `Attenuation is a PRA sign in dogs and cats, not the equine norm.`, 2: `Holangiotic is the dog and cat pattern.`, 3: `Atrophy makes the disc pale and recessed.`, 4: `Detachment displaces the retina.` }, flags: "None." };
Q.p2 = { lec: PS, stem: `A 7-week-old Rough Collie puppy has thin, pale areas of choroid lateral to the optic disc and an excavation of the posterior pole in both eyes, more severe on the left. What is the most likely diagnosis?`,
  options: ["Collie eye anomaly", "Retinal dysplasia", "Progressive retinal atrophy", "Optic neuritis", "Persistent pupillary membrane"],
  why: `Collie eye anomaly is a congenital, bilateral, asymmetric anomaly of the choroid, optic nerve, and sclera, affecting more than 85% of Collies. Findings include choroidal hypoplasia, posterior pole colobomas, retinal detachment, tortuous vessels, and variable vision loss.`,
  wrong: { 1: `Retinal dysplasia causes folds and rosettes.`, 2: `PRA is a later-onset degeneration, not a congenital choroidal defect.`, 3: `Optic neuritis is swelling of the disc with absent PLRs.`, 4: `PPMs are anterior segment strands.` }, flags: "None." };
Q.p3 = { lec: PS, stem: `A 4-year-old Miniature Poodle has night blindness, tapetal hyperreflectivity, and attenuated vessels in both eyes. What inheritance pattern should you explain to the breeder?`,
  options: ["Usually autosomal recessive", "Usually X-linked", "Usually autosomal dominant", "Acquired after chorioretinitis", "Nutritional, not genetic"],
  why: `PRA is an inherited photoreceptor dysplasia or degeneration that is bilateral, with breed-specific age of onset and usually an autosomal recessive pattern. Rods are lost first, so night vision goes before day vision. There is no commercially available treatment.`,
  wrong: { 1: `The lecture gives autosomal recessive as the usual pattern.`, 2: `The lecture gives autosomal recessive as the usual pattern.`, 3: `Post-inflammatory degeneration is acquired, but PRA is inherited.`, 4: `Taurine deficiency is the nutritional retinal degeneration.` }, flags: "None." };
Q.p4 = { lec: PS, stem: `A cat is blind in both eyes 3 days after starting a high dose of a systemic antibiotic for a skin abscess. Which drug most likely caused this?`,
  options: ["Enrofloxacin", "Gentamicin", "Amiodarone", "Digoxin", "Trimethoprim-sulfa"],
  why: `Fluoroquinolone toxicity is an idiopathic, dose-dependent drug reaction causing acute blindness after systemic use, mainly with enrofloxacin. If a fluoroquinolone must be used, use the smallest dose possible.`,
  wrong: { 1: `Aminoglycoside retinal and ciliary body toxicity follows intraocular delivery, not systemic use.`, 2: `Amiodarone causes cataract and is not an antibiotic.`, 3: `Digoxin causes retinal dysfunction and is not an antibiotic.`, 4: `Sulfonamides cause KCS, not acute blindness.` }, flags: "None." };
Q.p5 = { lec: PS, stem: `Why must a retinal detachment be treated promptly to save function?`,
  options: ["Loss of choroidal supply", "Loss of retinal vessel supply", "Retinal regeneration is slow", "IOP rises after detachment", "Vitreous floods the retina"],
  why: `The retina's main source of glucose and oxygen is the choroid, and oxygen can diffuse only 142 µm. When the retina separates from the choroid, it degenerates rapidly. The retina and optic nerve also cannot regenerate.`,
  wrong: { 1: `The lecture names the choroid, not retinal vessels, as the main supply.`, 2: `The retina has no capacity to regenerate at all.`, 3: `The lecture does not link detachment to IOP rise.`, 4: `The lecture's reason is distance from the choroid.` }, flags: "None." };
Q.p6 = { lec: PS, stem: `A 12-year-old dog has many tiny, sparkling white particles suspended in the vitreous of one eye. Vision is normal, and there is no inflammation. What are these particles made of?`,
  options: ["Calcium-lipid complexes", "Inflammatory cells", "Red blood cells", "Persistent hyaloid remnants", "Liquefied vitreous"],
  why: `Asteroid hyalosis is a vitreal degeneration made of calcium-lipid soap complexes. Vitreal degeneration occurs with age, genetic predisposition, or after inflammation, and also includes syneresis (liquefaction) with "floaters."`,
  wrong: { 1: `Cells mean vitritis, and this eye has no inflammation.`, 2: `Hemorrhage is vitritis, not sparkling particles.`, 3: `Hyaloid remnants form PHPV or Mittendorf's dot.`, 4: `Syneresis is liquefaction, not suspended particles.` }, flags: "None." };
// ---------- OMSD ----------
Q.o1 = { lec: OM, stem: `Why does the eye so often show signs of a disease that starts elsewhere in the body?`,
  options: ["High-flow ocular circulation", "Low, sluggish ocular flow", "Absent blood-ocular barriers", "Lymphatic drainage of the eye", "Direct spread from the sinuses"],
  why: `The uveal, retinal, and optic nerve head microcirculation has high volume, rapid flow, and laminar flow. The lecture's summary says ocular involvement results from this high-flow vasculature together with compromise of the blood-ocular barriers.`,
  wrong: { 1: `The lecture describes rapid, high-volume flow.`, 2: `The barriers exist and are compromised in disease.`, 3: `Lymphatics are not the lecture's mechanism.`, 4: `Local spread is not the OMSD mechanism.` }, flags: "None." };
Q.o2 = { lec: OM, stem: `A 10-year-old dog with pituitary-dependent hyperadrenocorticism becomes blind and develops cranial nerve deficits. Blood pressure is normal, and the fundus and lenses are normal. What is the most likely cause?`,
  options: ["Pituitary macrotumor", "Hypertensive retinopathy", "Diabetic cataract", "Lipemia retinalis", "Corneal infiltrates"],
  why: `Pituitary macrotumors occur in 10-20% of dogs with PDH and can cause blindness and cranial nerve dysfunction. Other Cushing's eye effects include hypertensive retinopathy, cataracts with concurrent diabetes, lipid changes, and corneal infiltrates from immunosuppression.`,
  wrong: { 1: `Blood pressure and fundus are normal.`, 2: `The lenses are clear.`, 3: `The fundus is normal.`, 4: `Corneal infiltrates do not cause cranial nerve deficits.` }, flags: "None." };
Q.o3 = { lec: OM, stem: `A dog with low T4 has a facial nerve paralysis, a corneal ulcer, and corneal lipid deposits in the same eye. What is the most likely cause of the ulcer?`,
  options: ["Exposure from facial paralysis", "Lipid infiltration of the cornea", "Sulfonamide-induced KCS", "Herpesvirus keratitis", "Uveitis spreading forward"],
  why: `Hypothyroidism can cause facial paralysis that leads to exposure and keratitis, plus corneal lipid deposits, ulceration, uveitis with lipid in the aqueous, dry eye, and Horner's syndrome.`,
  wrong: { 1: `Lipid deposits occur but are not the ulcer's cause.`, 2: `No sulfonamide history is given.`, 3: `Dendritic ulcers occur with canine herpesvirus in adults, not hypothyroidism.`, 4: `Uveitis does not cause an ulcer.` }, flags: "None." };
Q.o4 = { lec: OM, stem: `A 5-year-old dog that recovered from a severe respiratory and GI illness as a puppy has multifocal, round, hyperreflective "gold-medallion" scars in the tapetal fundus. Which infection is most likely?`,
  options: ["Canine distemper", "Canine adenovirus", "Ehrlichia canis", "Blastomycosis", "Protothecosis"],
  why: `Canine distemper causes serous to mucopurulent discharge, KCS, conjunctivitis, corneal ulcers, optic neuritis, and multifocal, non-granulomatous chorioretinitis that leaves "gold-medallion" scars.`,
  wrong: { 1: `Adenovirus causes corneal edema, uveitis, and secondary glaucoma.`, 2: `Rickettsial disease causes vasculitis with hemorrhage.`, 3: `Fungal disease causes granulomatous to pyogranulomatous chorioretinitis.`, 4: `Protothecosis causes posterior uveitis with colitis.` }, flags: "Respiratory and GI history is general knowledge for distemper; the scars decide." };
Q.o5 = { lec: OM, stem: `A 4-year-old dog has chronic bloody diarrhea (colitis) but no fever, cough, or liver enzyme changes, and both eyes have posterior uveitis with retinal detachment. Which disease is most likely?`,
  options: ["Protothecosis", "Toxoplasma infection", "Fungal blastomycosis", "Leptospira infection", "Canine distemper"],
  why: `Protothecosis is the lecture's algal disease. It causes posterior uveitis, retinal detachment, anterior uveitis, colitis, and diarrhea, and carries a poor prognosis.`,
  wrong: { 1: `Toxoplasma causes chorioretinitis with GI signs, but usually with fever, hepatitis, or pneumonia, which are absent.`, 2: `Fungal disease causes chorioretinitis without colitis on the slides.`, 3: `Leptospira is a septic bacterial cause of uveitis.`, 4: `Distemper causes optic neuritis and gold-medallion scars.` }, flags: "None." };
Q.o6 = { lec: OM, stem: `A dog has hyphema and retinal hemorrhages. Blood pressure is 130 mmHg, PT and aPTT are normal, PCV is 45% (RI 37-55%), and platelets are 12 x10^3/µL (RI 175-500). What is the most likely cause?`,
  options: ["Thrombocytopenia", "Systemic hypertension", "Vitamin K antagonist", "Polycythemia", "Hemolytic anemia"],
  why: `The lecture lists systemic hypertension, coagulopathies (factor deficiencies, DIC, platelet abnormalities, vitamin K toxins), vasculopathies (polycythemia, hyperviscosity), and immune-mediated disease (hemolytic anemia, thrombocytopenia) as non-infectious causes of ocular hemorrhage. Only the platelet count is abnormal.`,
  wrong: { 1: `Blood pressure is normal.`, 2: `PT and aPTT are normal.`, 3: `The PCV is normal.`, 4: `The PCV is normal, so there is no anemia.` }, flags: "Lab values and reference intervals are supplied." };
Q.o7 = { lec: OM, stem: `A tick-exposed dog with Ehrlichia canis has anterior uveitis, retinal hemorrhages, and retinal edema. What mechanism causes these lesions?`,
  options: ["Vasculitis", "Bacterial embolization", "Lipid infiltration", "Hyperviscosity", "Optic nerve compression"],
  why: `Rickettsial diseases (Rickettsia, Ehrlichia, Anaplasma) incite a vasculitis in target tissues, causing anterior uveitis, ocular hemorrhage, chorioretinitis, retinal vasculitis, and retinal edema.`,
  wrong: { 1: `Embolization is the lecture's mechanism for septic bacterial disease.`, 2: `Lipid infiltration follows hyperlipidemia.`, 3: `Hyperviscosity follows myeloma or polycythemia.`, 4: `Optic nerve compression is the vitamin A deficiency mechanism.` }, flags: "None." };
// ---------- LARGE ANIMAL ----------
Q.l1 = { lec: LA, stem: `A horse's eyelids clamp shut so tightly that you cannot open them to examine a painful eye. Which nerve block will stop the upper lid from closing?`,
  options: ["Auriculopalpebral block", "Supraorbital nerve block", "Ring block", "Topical proparacaine", "Sedation alone"],
  why: `The auriculopalpebral nerve (CN VII) block gives akinesia of the upper lid. The supraorbital (CN V) block is sensory to the upper lid, a ring block is sensory to both lids, and topical anesthetic covers the conjunctiva and cornea.`,
  wrong: { 1: `The supraorbital block is sensory, not motor.`, 2: `A ring block is sensory.`, 3: `Topical drops numb the cornea and conjunctiva only.`, 4: `Sedation helps, but the motor block for the upper lid is the auriculopalpebral.` }, flags: "None." };
Q.l2 = { lec: LA, stem: `A 14-month-old horse has conjunctivitis, tearing, and eyelid swelling. Thin, white, moving worms are seen in the conjunctival sac in summer when face flies are numerous. Which parasite is most likely?`,
  options: ["Thelazia lacrymalis", "Onchocerca microfilariae", "Setaria spp.", "Strongylus spp.", "Toxocara canis"],
  why: `Thelazia lacrymalis lives in the conjunctival sac, lacrimal glands, and nasolacrimal ducts of horses. Worms are white, thin, and often visible moving across the conjunctiva or cornea. Face flies feeding on eye secretions transmit it, and young horses (6 months to 2 years) are affected most.`,
  wrong: { 1: `Onchocerca microfilariae live in the skin and can invade the eye, not the conjunctival sac as adult worms.`, 2: `Setaria is listed as a parasitic cause of equine uveitis.`, 3: `Strongylus is listed as a cause of equine uveitis.`, 4: `Toxocara is a canine uveitis cause.` }, flags: "None." };
Q.l3 = { lec: LA, stem: `A horse in the tropics has itchy nodules along the ventral midline and keratitis. Ocular onchocerciasis is suspected. Where do the adult female worms live?`,
  options: ["Nuchal ligament", "Conjunctival sac", "Nasolacrimal duct", "Anterior chamber", "Skin nodules"],
  why: `Adult female Onchocerca (up to 30 cm) live in the nuchal ligament. Microfilariae migrate to the skin, forming itchy lumps, and biting insects (especially sand flies) spread them within 20-25 days. Larvae can invade the eye and cause blindness.`,
  wrong: { 1: `The conjunctival sac is Thelazia's home.`, 2: `The nasolacrimal duct is another Thelazia site.`, 3: `Larvae, not adults, invade the eye.`, 4: `Microfilariae, not adults, form the skin lumps.` }, flags: "Ventral midline nodule location is a supplied detail; the slide says lumps under the skin." };
Q.l4 = { lec: LA, stem: `In January, several housed ewes sharing feed troughs develop red conjunctivae and cloudy corneas. No ewes are fed silage. Which organism is most likely?`,
  options: ["Mycoplasma conjunctivae", "Listeria monocytogenes", "Moraxella bovis", "Chlamydia psittaci alone", "Ovine herpesvirus-2"],
  why: `Infectious keratoconjunctivitis (pink eye) of sheep is caused by Mycoplasma spp., often in winter when sheep are close together indoors and spread by fomites such as feed troughs. Carrier sheep keep M. conjunctivae for months. Flock treatment is IM oxytetracycline with an NSAID.`,
  wrong: { 1: `Listeria causes silage eye, and no silage is fed.`, 2: `Moraxella bovis causes IBK in cattle.`, 3: `Chlamydia complicates as a secondary infection.`, 4: `OvHV-2 causes MCF in cattle.` }, flags: "None." };
Q.l5 = { lec: LA, stem: `The owner of a pet goat with a corneal ulcer offers leftover eye drops. Which product must not be used, even though the goat is a pet?`,
  options: ["Ciprofloxacin drops", "Cloxacillin ointment", "Oxytetracycline", "Meloxicam", "Tropicamide"],
  why: `Ciprofloxacin drops are illegal in food animals, even pet food animals. Gentamicin drops are also not to be used because of the prolonged (18-month) withdrawal time. Corticosteroids are not used for ulcers in ruminants.`,
  wrong: { 1: `Topical cloxacillin is the lecture's IBK treatment.`, 2: `Oxytetracycline is a listed parenteral ruminant option.`, 3: `Meloxicam is a listed field NSAID.`, 4: `Tropicamide is listed; keep the animal inside.` }, flags: "None." };
Q.l6 = { lec: LA, stem: `A thin ewe carrying triplets is blind and dull in late pregnancy, and her blood BHB is high. Which treatment is listed?`,
  options: ["Oral propylene glycol", "IM oxytetracycline", "Systemic penicillin", "Dexamethasone", "Topical cloxacillin ointment"],
  why: `Twin lamb disease causes blindness in the terminal stages through severe metabolic acidosis and brain dysfunction from extremely high ketones. Diagnosis uses signs (loss of menace), signalment, and BHB. Treatment is propylene glycol PO, dextrose IV, or aborting the fetuses.`,
  wrong: { 1: `Oxytetracycline treats ovine pink eye.`, 2: `Penicillin treats silage eye.`, 3: `Corticosteroids carry abortion risk in ruminants.`, 4: `Cloxacillin treats IBK.` }, flags: "None." };
Q.l7 = { lec: LA, stem: `Several calves are born with cataracts, microphthalmia, and retinal dysplasia. Their dams had a mild viral illness around day 150 of gestation. Which cause is most likely?`,
  options: ["BVDV in utero", "BHV-1 infection", "OvHV-2 infection", "Hypovitaminosis A", "Lead poisoning"],
  why: `BVDV crosses the placenta. Infection at about days 125-175 of gestation, during the final stages of nervous system organogenesis, can cause retinal atrophy, optic neuritis, cataract, and microphthalmia with retinal dysplasia, leading to varying degrees of blindness.`,
  wrong: { 1: `BHV-1 (IBR) causes conjunctivitis and red nose.`, 2: `OvHV-2 causes MCF.`, 3: `Vitamin A deficiency blinds growing cattle through optic nerve compression.`, 4: `Lead causes no menace and mydriasis, not congenital defects.` }, flags: "None." };
// ---------- VISION LOSS ----------
Q.v1 = { lec: VL, stem: `A dog has a forebrain lesion causing bilateral central blindness. What PLRs do you expect?`,
  options: ["Normal PLRs", "Absent PLRs", "Incomplete PLRs", "Unilateral absent PLR", "Rapid, exaggerated PLRs"],
  why: `In the lecture's algorithm, altered vision with normal PLRs and forebrain signs means central blindness. Absent PLRs point instead to the optic nerve, as in optic neuritis.`,
  wrong: { 1: `Absent PLRs with mydriasis fit optic neuritis.`, 2: `Incomplete PLRs fit SARDS.`, 3: `Cortical blindness does not abolish one PLR.`, 4: `PLRs are normal.` }, flags: "None." };
Q.v2 = { lec: VL, stem: `A 13-year-old cat is blind with bilateral retinal detachments. Which test should be performed on all such patients?`,
  options: ["Systemic blood pressure", "Schirmer tear test", "Electroretinography (ERG)", "Clotting times", "Fluorescein stain"],
  why: `Systemic hypertension causes bleeding into the eye and retinal detachment and is more common in older cats. Blood pressure is part of every OMSD workup. Retinas can reattach and vision can sometimes return with prompt treatment.`,
  wrong: { 1: `STT measures tears.`, 2: `ERG is for a blind animal with a normal fundus.`, 3: `Coagulopathy is a hemorrhage cause, but hypertension is the detachment priority.`, 4: `Fluorescein is for ulcers.` }, flags: "None." };
Q.v3 = { lec: VL, stem: `A blind dog's ERG is normal. Which test records the electrical activity of the occipital cortex after a light flash?`,
  options: ["Visual evoked potentials", "Electroretinography (ERG)", "Menace response", "Dazzle reflex", "Tonometry"],
  why: `ERG records the retina's electrical activity after a bright flash, and VEP records the occipital cortex after a flash. Neither is a test of vision; both assess the integrity of the visual pathway for lesion localization.`,
  wrong: { 1: `ERG records the retina.`, 2: `Menace is a vision test, not an electrical recording.`, 3: `Dazzle is a reflex.`, 4: `Tonometry measures IOP.` }, flags: "None." };
Q.v4 = { lec: VL, stem: `A dog went blind in the left eye this morning. The eye has episcleral injection, corneal edema, and a dilated pupil. Which test must be performed?`,
  options: ["Tonometry", "Schirmer tear test", "Blood pressure", "Electroretinography", "Fluorescein stain"],
  why: `Episcleral injection, corneal edema, and mydriasis are the picture of acute glaucoma, where elevated IOP comes from obstructed aqueous outflow. IOP must be measured, and acute glaucoma is an emergency.`,
  wrong: { 1: `Tears are not the issue in this picture.`, 2: `Blood pressure is for retinal detachment and hemorrhage.`, 3: `ERG is for a normal-looking eye.`, 4: `Fluorescein finds ulcers, not the cause here.` }, flags: "None." };
Q.v5 = { lec: VL, stem: `A comfortable 10-year-old dog has lost vision gradually over 12 months. Which differential fits this timeline best?`,
  options: ["Cataract", "SARDS", "Optic neuritis", "Hypertensive retinopathy", "Acute glaucoma"],
  why: `The lecture separates acute blindness (SARDS, hypertensive retinopathy, optic neuritis, retinal detachment, glaucoma) from chronic or gradual blindness (cataract, pigmentary keratitis, chronic KCS, uveal neoplasia, chronic glaucoma, inherited retinal degeneration).`,
  wrong: { 1: `SARDS is acute.`, 2: `Optic neuritis is acute.`, 3: `Hypertensive retinopathy is acute.`, 4: `Acute glaucoma is sudden and painful.` }, flags: "None." };
Q.v6 = { lec: VL, stem: `An owner calls because her dog suddenly cannot see this morning. How soon should the dog be seen?`,
  options: ["As an emergency today", "Within a week", "At the next annual visit", "Only if painful", "After a trial of steroids"],
  why: `The lecture's summary: acute vision loss is an emergency, and the patient must be seen as soon as possible in case vision can return. Look for a cause, and don't forget comfort.`,
  wrong: { 1: `Delay can cost the chance of vision return.`, 2: `Acute loss needs immediate attention.`, 3: `Many acute causes are not painful, such as SARDS.`, 4: `Diagnostics come before steroids.` }, flags: "None." };
const order = [
  "u1","g1","p1","o1","l1","v1","u2","g2","p2","o2",
  "l2","v2","u3","g3","o3","p3","l3","u4","v3","g4",
  "o4","l4","p4","u5","g5","v4","o5","l5","p5","u6",
  "g6","o6","l6","v5","p6","u7","g7","o7","l7","v6",
];
const pos = [2,0,3,1,4, 1,4,0,3,2, 3,2,4,0,1, 4,1,2,0,3, 0,3,1,4,2, 2,4,3,1,0, 1,0,4,2,3, 3,2,0,4,1];
const qs = order.map((k, i) => {
  const q = Q[k], p = pos[i];
  const idx = [1, 2, 3, 4]; idx.splice(p, 0, 0);
  const wrong = {}; idx.forEach((o, n) => { if (o) wrong[n] = q.wrong[o]; });
  return { lec: q.lec, stem: q.stem, options: idx.map((o) => q.options[o]), correct: p, why: q.why, wrong, flags: q.flags, key: k };
});
module.exports = { qs };
