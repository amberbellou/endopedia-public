// All the words in the tool live here, so the medical advisor can review text
// without touching code. A doctor has reviewed the site.
window.CONTENT = {
  meta: {
    title: "Endopedia",
    tagline: "Is my period pain normal?",
    disclaimer: "This is education, not a diagnosis. Talk to a doctor about your symptoms.",
    copyright: "© 2026 Ambrine Bellou",
    draftBanner: "A doctor has reviewed this site.", helpNow: "Get help now", updated: "28 Dec 2026", next: "Next", onPage: "On this page",
    tabs: { home: "Home", help: "Get help", links: "Links" },
    // Fill in email to show a Contact part on the About page. Leave it empty to hide it.
    contact: {
      email: "",
      heading: "Contact",
      ask: "Found a mistake, a broken link or something hard to understand? Write to",
      note: "Please do not send private health details. For medical questions, talk to a doctor or a school nurse."
    }
  },

  // Peer-reviewed sources, checked 19 Nov 2026. Shown under 'Read the research'.
  // 26 Dec 2026: ACOG has withdrawn Committee Opinions 760 and 605. They were replaced
  // here by NICE NG73, the Australian guideline, ACOG guideline 11 and Panay 2024.
  sources: {
    result: [
      { "cite": "NHS (UK). Period pain (reviewed 18 March 2026).", "url": "https://www.nhs.uk/symptoms/period-pain/", "supports": "See a doctor if period pain stops you doing usual activities, or if it hurts to pee or poop. Get help fast if the pain is bad or worse than usual and painkillers have not helped." },
      { "cite": "NHS (UK). Endometriosis (reviewed 27 August 2024).", "url": "https://www.nhs.uk/conditions/endometriosis/", "supports": "Signs of endometriosis, including pain that stops normal activities, pain at any time in the lower belly and back, pain when peeing or pooping, and heavy periods." },
      { "cite": "NICE (UK). Endometriosis: diagnosis and management, guideline NG73 (updated 11 Nov 2024).", "url": "https://www.nice.org.uk/guidance/ng73/chapter/recommendations", "supports": "One sign is enough for a doctor to suspect endometriosis, also at 17 and under. The list includes period pain that affects daily life, lasting pelvic pain, and pain when pooping or peeing with periods. Doctors should ask if it runs in the family." },
      { "cite": "American College of Obstetricians and Gynecologists (2026). Clinical Practice Guideline No. 11: Diagnosis of Endometriosis.", "url": "https://www.acog.org/clinical/guidance/clinical-practice-guideline/2026/03/diagnosis-of-endometriosis/", "supports": "The US guideline for doctors on finding endometriosis. Its advice applies to teens too, unless it says otherwise." },
      { "cite": "Chapron C et al. (2024). Questionnaire-based screening of adolescents and young adult women can identify markers associated with endometriosis. Hum Reprod.", "url": "https://pubmed.ncbi.nlm.nih.gov/38901867/", "supports": "In 262 patients aged 24 or younger at one hospital in Paris, fainting during periods, missing school and endometriosis in the family were more common in those who had endometriosis." },
      { "cite": "Verket NJ et al. (2019). Development of a prediction model to aid primary care physicians in early identification of women at high risk of developing endometriosis. BMJ Open.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6924695/", "supports": "Missing school because of period pain and having endometriosis in the family had the strongest links with endometriosis in this study of 313 women." },
      { "cite": "Mishra GD et al. (2026). Development of an early prediction model for endometriosis risk: the simplified adolescent factors for endometriosis (SAFE) score. EClinicalMedicine.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13043476/", "supports": "Six things from the teen years linked with endometriosis later: pelvic pain that comes often, getting treatment for it, taking painkillers for it, painful periods, heavy periods and family history. Our quiz is not the SAFE score." },
      { "cite": "Centers for Disease Control and Prevention (US). About Heavy Menstrual Bleeding.", "url": "https://www.cdc.gov/female-blood-disorders/about/heavy-menstrual-bleeding.html", "supports": "Periods longer than 7 days are a sign of heavy bleeding." },
      { "cite": "Teede HJ et al. (2023). Recommendations from the 2023 International Evidence-based Guideline for the Assessment and Management of Polycystic Ovary Syndrome. Hum Reprod.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10477934/", "supports": "How far apart periods can be before they need a check, by years since the first period, and that doctors look for bad acne and extra hair in teens." },
      { "cite": "Peña AS et al. (2022). Criteria for Diagnosis of Polycystic Ovary Syndrome during Adolescence: Literature Review. Diagnostics.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9406411/", "supports": "In teens, doctors look for two things together: periods that are irregular for their stage, and signs of high androgens." },
      { "cite": "NHS (UK). PMOS, which used to be called PCOS (reviewed 30 June 2026).", "url": "https://www.nhs.uk/conditions/polyendocrine-metabolic-ovarian-syndrome-pmos/", "supports": "Long gaps between periods, extra hair and acne are signs, and having them does not always mean you have PMOS." },
      { "cite": "Sophie Gibson ME et al. (2020). Where Have the Periods Gone? J Clin Res Pediatr Endocrinol.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7053439/", "supports": "Stress and not eating enough can also stop periods." }
    ],
    "body": [
      { "cite": "Cleveland Clinic. Female Reproductive System.", "url": "https://my.clevelandclinic.org/health/articles/9118-female-reproductive-system", "supports": "What the ovaries, tubes, uterus, cervix and vagina do. The empty follicle makes progesterone. Pee comes out of its own opening." },
      { "cite": "Cleveland Clinic. Uterus.", "url": "https://my.clevelandclinic.org/health/body/22467-uterus", "supports": "The uterus is a hollow muscle about the size of a fist, between the bladder and the rectum. It squeezes to shed the lining." },
      { "cite": "Office on Women's Health, US Department of Health and Human Services. Your menstrual cycle.", "url": "https://womenshealth.gov/menstrual-cycle/your-menstrual-cycle", "supports": "How the blood and lining leave the body, and how estrogen and progesterone fall when there is no pregnancy." },
      { "cite": "NHS (UK). Periods and fertility in the menstrual cycle.", "url": "https://www.nhs.uk/conditions/periods/fertility-in-the-menstrual-cycle/", "supports": "Day 1 is the first day of a period. Usually one egg is released, around 10 to 16 days before the next period. Most people lose about 1 to 5 tablespoons of blood." },
      { "cite": "NHS (UK). Periods.", "url": "https://www.nhs.uk/conditions/periods/", "supports": "A period usually lasts between 2 and 7 days." },
      { "cite": "Peña AS et al. (2022). Criteria for Diagnosis of Polycystic Ovary Syndrome during Adolescence. Diagnostics.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9406411/", "supports": "Usual cycle lengths by years since the first period, and why some early cycles do not release an egg." },
      { "cite": "Cleveland Clinic. Uterus Didelphys (updated 2 Jul 2026).", "url": "https://my.clevelandclinic.org/health/diseases/23301-uterus-didelphys", "supports": "With two uteruses, each has its own tube and ovary, and both usually have their period at the same time." },
      { "cite": "Dixit R et al. (2025). Mullerian anomalies: revisiting imaging and classification. Insights Imaging.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11832971/", "supports": "Each shape, how common they are, and what people notice. The ovaries form separately. A tampon can leak when there is a wall in the vagina." },
      { "cite": "Tanitame K et al. (2021). Congenital anomalies causing hemato/hydrocolpos: imaging findings, treatments, and outcomes. Jpn J Radiol.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8338850/", "supports": "How blood gets trapped with a closed hymen, a wall across the vagina, or one blocked side." },
      { "cite": "American College of Obstetricians and Gynecologists (2018). Committee Opinion No. 728: Müllerian Agenesis. Obstet Gynecol.", "url": "https://pubmed.ncbi.nlm.nih.gov/29266078/", "supports": "When the uterus did not form, the first sign is usually that no period comes, while growth and puberty are otherwise typical." }
    ],
    "urgent": [
      { "cite": "Office on Women's Health (US). Sexual assault (updated 17 Nov 2026).", "url": "https://womenshealth.gov/relationships-and-safety/sexual-assault-and-rape/sexual-assault", "supports": "Go to an emergency room. They treat injuries and may give medicine to prevent HIV, other infections and pregnancy. The hotline can help find a hospital with trained staff. Do not wash or change clothes first, if you can." },
      { "cite": "CDC. Preventing HIV with PEP (2 Dec 2024).", "url": "https://www.cdc.gov/hiv/prevention/pep.html", "supports": "PEP has to start within 72 hours (3 days) of possible contact with HIV, also after a sexual assault. Talk to a doctor, urgent care or an emergency room right away." },
      { "cite": "NHS (UK). Ectopic pregnancy: symptoms.", "url": "https://www.nhs.uk/conditions/ectopic-pregnancy/symptoms/", "supports": "Belly pain or bleeding with a missed period or possible pregnancy needs urgent care." },
      { "cite": "American College of Obstetricians and Gynecologists (2019). Committee Opinion No. 783: Adnexal Torsion in Adolescents. Obstet Gynecol.", "url": "https://pubmed.ncbi.nlm.nih.gov/31348225/", "supports": "A twisted ovary causes sudden belly pain that can come and go, with nausea and vomiting." },
      { "cite": "Cleveland Clinic. Ovarian torsion (23 Jul 2024).", "url": "https://my.clevelandclinic.org/health/diseases/ovarian-torsion", "supports": "A twisted ovary is an emergency. The pain is most often all over the lower belly. It can also be on one side only." },
      { "cite": "Centers for Disease Control and Prevention (US). About Heavy Menstrual Bleeding.", "url": "https://www.cdc.gov/female-blood-disorders/about/heavy-menstrual-bleeding.html", "supports": "Signs of heavy bleeding: soaking through pads or tampons every hour for several hours, periods longer than 7 days, and large clots." },
      { "cite": "Cleveland Clinic. Menorrhagia, heavy menstrual bleeding (1 Jul 2024).", "url": "https://my.clevelandclinic.org/health/diseases/17734-menorrhagia-heavy-menstrual-bleeding", "supports": "Soaking a pad or tampon every hour for more than 2 hours in a row is a sign of heavy bleeding. Soaking 2 or more an hour for 2 to 3 hours means see a doctor or go to the emergency room." },
      { "cite": "American College of Obstetricians and Gynecologists (2019). Committee Opinion No. 785: Screening and Management of Bleeding Disorders in Adolescents With Heavy Menstrual Bleeding. Obstet Gynecol.", "url": "https://pubmed.ncbi.nlm.nih.gov/31441825/", "supports": "How heavy bleeding in teens is checked and treated." },
      { "cite": "NHS (UK). Stroke: symptoms.", "url": "https://www.nhs.uk/conditions/stroke/symptoms/", "supports": "Weakness on one side, trouble speaking and sudden severe headache need an emergency call." },
      { "cite": "US Food and Drug Administration. The Facts on Tampons and Tampon Safety (content current as of 15 Sep 2026).", "url": "https://www.fda.gov/consumers/consumer-updates/facts-tampons-and-how-use-them-safely", "supports": "Signs of toxic shock syndrome during or soon after a period need medical help right away." }
    ],
    // Toxic shock syndrome and vulva pain pages, added 21 Dec 2026. Every line on
    // those pages was checked against the text of these sources. Reed 2013 and
    // Schlievert 2020: abstract only (full text would not download).
    "tss": [
      { "cite": "US Food and Drug Administration. The Facts on Tampons and Tampon Safety (content current as of 15 Sep 2026).", "url": "https://www.fda.gov/consumers/consumer-updates/facts-tampons-and-how-use-them-safely", "supports": "TSS is rare. The signs, what to do, using the lowest absorbency, changing tampons every 4 to 8 hours, and never wearing one for more than 8." },
      { "cite": "Anses, the French health safety agency (11 May 2023). Choc toxique menstruel (in French, on Santé.fr).", "url": "https://www.sante.fr/node/7005479", "supports": "Tampons and cups should stay in for 6 hours at most, and pads are the better choice at night. The risk goes up the longer they stay in." },
      { "cite": "Billon A et al. (2020). Association of characteristics of tampon use with menstrual toxic shock syndrome in France. EClinicalMedicine.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7201028/", "supports": "55 people who had TSS were compared with 126 who did not. Wearing a tampon for more than 6 hours went with about twice the risk. More of those with TSS had slept with one in." },
      { "cite": "NHS (UK). Toxic shock syndrome (reviewed 6 Jun 2023).", "url": "https://www.nhs.uk/conditions/toxic-shock-syndrome/", "supports": "It can happen with tampons or menstrual cups. Take it out and say you were using one. The chance is higher if you have had it before." },
      { "cite": "Atchade E et al. (2024). Toxic Shock Syndrome: A Literature Review. Antibiotics (Basel).", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10812596/", "supports": "Period-related TSS mostly affects healthy young women (middle age 18 in 102 cases in France). Tampons help the bacteria make the toxin, and cups have been linked too. Cases fell after tampons changed in the 1980s. Deaths are rare." },
      { "cite": "Schlievert PM, Davis CC (2020). Device-Associated Menstrual Toxic Shock Syndrome. Clin Microbiol Rev.", "url": "https://pubmed.ncbi.nlm.nih.gov/32461307/", "supports": "Tampon use is a known risk, which led to the warning labels in tampon boxes. Cases still happen." }
    ],
    "vulva": [
      { "cite": "US label for gabapentin (DailyMed, Apr 2024).", "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01b810b7-f4c8-4412-bbc5-b9220d8770d8", "supports": "It can make you sleepy or dizzy, the warning about suicidal thoughts, and not to stop it suddenly." },
      { "cite": "Morin M et al. (2021). Multimodal physical therapy versus topical lidocaine for provoked vestibulodynia: a randomized trial. Am J Obstet Gynecol.", "url": "https://pubmed.ncbi.nlm.nih.gov/32818475/", "supports": "79% of women felt much better after physical therapy, and 39% after a numbing cream." },
      { "cite": "Reed BD et al. (2016). Remission, Relapse, and Persistence of Vulvodynia. J Womens Health.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4790209/", "supports": "Of 239 women, 51% got better and stayed better, 40% got better and it came back, and 10% had it the whole time." },
      { "cite": "American College of Obstetricians and Gynecologists. Vulvodynia (FAQ, reviewed Apr 2024).", "url": "https://www.acog.org/womens-health/faqs/vulvodynia", "supports": "How each treatment works, that it can take a few months, and when surgery is used." },
      { "cite": "US label for amitriptyline (DailyMed, Jun 2024).", "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0067b698-ee1d-4524-b1cc-af1028d13736", "supports": "It can make you sleepy or dizzy, and the warning about suicidal thoughts in young people." },
      { "cite": "Schlaeger JM et al. (2023). Evaluation and Treatment of Vulvodynia: State of the Science. J Midwifery Womens Health.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10107324/", "supports": "About 7% of US women have it. Pain for 3 months or more, what it feels like, what sets it off, and being mistaken for an infection. Doctors ask if the pain started on the combined pill." },
      { "cite": "Vasileva P et al. (2020). Aetiology, diagnosis, and clinical management of vulvodynia. Prz Menopauzalny.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7258372/", "supports": "It affects girls and women of any age, and the cause is unknown. For some it started with a hormone change, such as starting birth control pills. Gentle care, CBT, physical therapy and creams. Ordinary pain pills have not proven helpful." },
      { "cite": "Bouchard C et al. (2002). Use of oral contraceptive pills and vulvar vestibulitis: a case-control study. Am J Epidemiol.", "url": "https://pubmed.ncbi.nlm.nih.gov/12142260/", "supports": "In 138 women with vulva pain and 309 without, pain was more common in pill users, more so if they started before 16, and with pills lower in estrogen and stronger in progestin." },
      { "cite": "Reed BD et al. (2013). Oral contraceptive use and risk of vulvodynia: a population-based longitudinal study. BJOG.", "url": "https://pubmed.ncbi.nlm.nih.gov/23937077/", "supports": "In 906 women, taking the pill did not raise the chance of getting vulvodynia later." },
      { "cite": "Burrows LJ, Goldstein AT (2013). The treatment of vestibulodynia with topical estradiol and testosterone. Sex Med.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4184715/", "supports": "Combined pills lower free testosterone. In 50 women whose pain began on the combined pill, stopping it and using a hormone cream lowered the pain. The study was small and had no comparison group." },
      { "cite": "Hersh JE (2018). Vulvodynia in adolescents: presentation, diagnosis and treatment options. Curr Opin Obstet Gynecol.", "url": "https://pubmed.ncbi.nlm.nih.gov/30153128/", "supports": "Vulvodynia can start in the teen years. There is little research in teens." },
      { "cite": "NHS (UK). Vulvodynia (vulval pain) (reviewed 16 Jan 2024).", "url": "https://www.nhs.uk/conditions/vulvodynia/", "supports": "Changes in hormones such as estrogen are one possible link. Self-care tips, including pads instead of tampons." }
    ],
    // Pain during sex and STIs/PID, added 21 Dec 2026. Landry 2009 and Schneider 2020:
    // abstract only. Hotline numbers: CDC (RAINN), childhelphotline.org, loveisrespect.org.
    "sexpain": [
      { "cite": "Zulfikaroglu E (2026). Vaginismus treatment: a systematic review and meta-analysis. J Sex Med.", "url": "https://pubmed.ncbi.nlm.nih.gov/41148166/", "supports": "Talking therapy, physical therapy and trainers worked for 78 to 86 in 100 people." },
      { "cite": "American College of Obstetricians and Gynecologists. When Sex Is Painful (FAQ, reviewed May 2026).", "url": "https://www.acog.org/womens-health/faqs/when-sex-is-painful", "supports": "Infections and other causes can lead to more problems if they are not treated. Lubricants, and what not to use with condoms." },
      { "cite": "RAINN (US). National Sexual Assault Hotline.", "url": "https://rainn.org/help-and-healing/hotline/", "supports": "You do not have to give your name. If you are under 18 and share your name and location, the hotline has to report it." },
      { "cite": "Child Welfare Information Gateway (US). Mandatory reporting of child abuse and neglect.", "url": "https://www.childwelfare.gov/resources/mandatory-reporting-child-abuse-and-neglect/", "supports": "In the US, some professionals have to report child abuse, and the rules are different in each state." },
      { "cite": "Office on Women's Health (US). Sexual assault (updated 17 Nov 2026).", "url": "https://womenshealth.gov/relationships-and-safety/sexual-assault-and-rape/sexual-assault", "supports": "Go to an emergency room. They treat injuries and may give medicine to prevent HIV, other infections and pregnancy. The hotline can help find a hospital with trained staff. Do not wash or change clothes first, if you can." },
      { "cite": "CDC. Preventing HIV with PEP (2 Dec 2024).", "url": "https://www.cdc.gov/hiv/prevention/pep.html", "supports": "PEP has to start within 72 hours (3 days) of possible contact with HIV, also after a sexual assault. Talk to a doctor, urgent care or an emergency room right away." },
      { "cite": "American College of Obstetricians and Gynecologists. Emergency Contraception (FAQ).", "url": "https://www.acog.org/womens-health/faqs/emergency-contraception", "supports": "Emergency birth control works best as soon as possible and can be used up to 3 to 5 days after sex, depending on the kind." },
      { "cite": "Landry T, Bergeron S (2009). How young does vulvo-vaginal pain begin? Prevalence and characteristics of dyspareunia in adolescents. J Sex Med.", "url": "https://pubmed.ncbi.nlm.nih.gov/19207275/", "supports": "In 1,425 high school girls, 20% of those who had had sex had regular pain during sex for 6 months or more. The opening was the most common place. Bad pain at the first tampon went with 4 times the risk." },
      { "cite": "Schneider MP et al. (2020). Quality of Life in Adolescent and Young Adult Women With Dyspareunia and Endometriosis. J Adolesc Health.", "url": "https://pubmed.ncbi.nlm.nih.gov/32291152/", "supports": "Aged 18 to 25: pain with sex in 79% with endo and 40% without. It lowered quality of life, more so with endo." },
      { "cite": "Becker CM et al. (2022). ESHRE guideline: endometriosis. Hum Reprod Open.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8951218/", "supports": "Deep pain with sex is a sign to consider endo, in teens too. Combined hormonal birth control lowers it." },
      { "cite": "Sachedina A, Todd N (2020). Dysmenorrhea, Endometriosis and Chronic Pelvic Pain in Adolescents. J Clin Res Pediatr Endocrinol.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7053437/", "supports": "Teens with endo may not have the classic signs, including pain with sex." },
      { "cite": "NHS (UK). Vaginismus (reviewed 13 May 2024).", "url": "https://www.nhs.uk/conditions/vaginismus/", "supports": "What it is, what is linked to it, and how it is treated." },
      { "cite": "NHS (UK). Pelvic inflammatory disease (reviewed 17 Dec 2025).", "url": "https://www.nhs.uk/conditions/pelvic-inflammatory-disease-pid/", "supports": "PID can cause pain felt deep inside during sex." },
      { "cite": "Office on Women's Health (US). Sexual assault and rape (updated 15 Feb 2021).", "url": "https://www.womenshealth.gov/relationships-and-safety/sexual-assault-and-rape", "supports": "If you have been sexually assaulted, it is not your fault." },
      { "cite": "CDC. About sexual violence (reviewed 26 Oct 2026).", "url": "https://www.cdc.gov/sexual-violence/about/index.html", "supports": "The RAINN National Sexual Assault Hotline number." },
      { "cite": "World Health Organization (2018). United Nations agencies call for ban on virginity testing.", "url": "https://www.who.int/news/item/17-10-2018-united-nations-agencies-call-for-ban-on-virginity-testing", "supports": "No exam can show whether someone has had sex. These tests have no scientific basis." },
      { "cite": "Nemours KidsHealth. Virginity and tampons, for teens (reviewed Oct 2024).", "url": "https://www.nemours.org/kidshealth/teens/articles/virgin.html", "supports": "Using a tampon does not change whether you are a virgin." }
    ],
    "sti": [
      { "cite": "Workowski KA et al. (2021). Sexually Transmitted Infections Treatment Guidelines, 2021. CDC, MMWR Recomm Rep.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8344968/", "supports": "No sex for 7 days after a one-dose medicine or until the pills are finished, treating partners, and a new test 3 months later." },
      { "cite": "Office on Women's Health (US). Chlamydia (updated 3 Dec 2026).", "url": "https://womenshealth.gov/a-z-topics/chlamydia", "supports": "Antibiotics cure it but cannot undo damage. 10 to 15% of women with untreated chlamydia get PID." },
      { "cite": "World Health Organization. Sexually transmitted infections (fact sheet, 19 Nov 2026).", "url": "https://www.who.int/news-room/fact-sheets/detail/sexually-transmitted-infections-(stis)", "supports": "Which STIs can be cured, and that medicine can control herpes and HIV." },
      { "cite": "World Health Organization. Human papillomavirus and cancer (fact sheet, 5 Mar 2024).", "url": "https://www.who.int/news-room/fact-sheets/detail/human-papilloma-virus-and-cancer", "supports": "The body usually clears HPV within a year or two, and the vaccine is the best way to prevent it." },
      { "cite": "RAINN (US). National Sexual Assault Hotline.", "url": "https://rainn.org/help-and-healing/hotline/", "supports": "You do not have to give your name. If you are under 18 and share your name and location, the hotline has to report it." },
      { "cite": "Child Welfare Information Gateway (US). Mandatory reporting of child abuse and neglect.", "url": "https://www.childwelfare.gov/resources/mandatory-reporting-child-abuse-and-neglect/", "supports": "In the US, some professionals have to report child abuse, and the rules are different in each state." },
      { "cite": "CDC. Preventing HIV with PEP (2 Dec 2024).", "url": "https://www.cdc.gov/hiv/prevention/pep.html", "supports": "PEP has to start within 72 hours (3 days) of possible contact with HIV, also after a sexual assault. Talk to a doctor, urgent care or an emergency room right away." },
      { "cite": "Office on Women's Health (US). Sexual assault (updated 17 Nov 2026).", "url": "https://womenshealth.gov/relationships-and-safety/sexual-assault-and-rape/sexual-assault", "supports": "Go to an emergency room. They treat injuries and may give medicine to prevent HIV, other infections and pregnancy. The hotline can help find a hospital with trained staff. Do not wash or change clothes first, if you can." },
      { "cite": "American College of Obstetricians and Gynecologists. Emergency Contraception (FAQ).", "url": "https://www.acog.org/womens-health/faqs/emergency-contraception", "supports": "Emergency birth control works best as soon as possible and can be used up to 3 to 5 days after sex, depending on the kind." },
      { "cite": "CDC. About chlamydia (31 Jan 2025).", "url": "https://www.cdc.gov/chlamydia/about/index.html", "supports": "How it spreads, that it often has no signs, the signs when there are some, that it can be cured, finishing the medicine, and yearly tests under 25." },
      { "cite": "CDC. About pelvic inflammatory disease (13 Dec 2023).", "url": "https://www.cdc.gov/pid/about/index.html", "supports": "Signs, long-term problems, 1 in 8 with trouble getting pregnant, treatment, partners, and condoms." },
      { "cite": "NHS (UK). Pelvic inflammatory disease (reviewed 17 Dec 2025).", "url": "https://www.nhs.uk/conditions/pelvic-inflammatory-disease-pid/", "supports": "PID affects the womb, tubes and ovaries. Antibiotics for 2 weeks. When to get help right away." },
      { "cite": "CDC (2021). Sexually Transmitted Infections Treatment Guidelines: Pelvic inflammatory disease.", "url": "https://www.cdc.gov/std/treatment-guidelines/pid.htm", "supports": "Signs are often mild or missing, and testing and treating chlamydia and gonorrhea lowers the risk of PID." },
      { "cite": "CDC (2021). Sexually Transmitted Infections Treatment Guidelines: Adolescents.", "url": "https://www.cdc.gov/std/treatment-guidelines/adolescents.htm", "supports": "Some STIs are most common in teens and young adults. All 50 states let minors consent to STI care, some let doctors tell parents, and insurance letters can show a visit. HPV vaccine through age 26." },
      { "cite": "CDC. About sexual violence (reviewed 26 Oct 2026).", "url": "https://www.cdc.gov/sexual-violence/about/index.html", "supports": "The RAINN National Sexual Assault Hotline number." },
      { "cite": "Office on Women's Health (US). Douching (updated 8 Dec 2026).", "url": "https://womenshealth.gov/a-z-topics/douching", "supports": "Douching does not prevent STIs and can raise the chance of getting one." }
    ],
    // Read on 22 Dec 2026 on the official pages. Studies: abstract, plus the parts we
    // quote from the full text of Nickel 2025 and Teede 2023. Yuan 2025 is used on
    // another page too and was read earlier. NICE NG73 was read on 26 Dec 2026.
    "myths": [
      { "cite": "NICE (UK). Endometriosis: diagnosis and management, guideline NG73 (updated 11 Nov 2024).", "url": "https://www.nice.org.uk/guidance/ng73/chapter/recommendations", "supports": "Period pain that affects daily life is a reason for a doctor to suspect endo, also at 17 and under." },
      { "cite": "NHS (UK). Endometriosis (reviewed 27 August 2024).", "url": "https://www.nhs.uk/conditions/endometriosis/", "supports": "See a doctor if your symptoms affect your everyday life." },
      { "cite": "NHS (UK). Starting your periods (reviewed 5 Jan 2023).", "url": "https://www.nhs.uk/conditions/periods/starting-periods/", "supports": "A tampon cannot get lost inside you, and who can take it out if you cannot." },
      { "cite": "Office on Women's Health (US). Physical activity and your menstrual cycle (updated 16 Feb 2021).", "url": "https://womenshealth.gov/getting-active/physical-activity-menstrual-cycle", "supports": "It is OK to exercise during your period, and some people who exercise often have less painful cramps." },
      { "cite": "World Health Organization (2025). Endometriosis fact sheet.", "url": "https://www.who.int/news-room/fact-sheets/detail/endometriosis", "supports": "Endo can affect people from their first period on. There is no cure yet. A hysterectomy is not a cure, and some people still have symptoms after it." },
      { "cite": "Leeners B et al. (2018). The effect of pregnancy on endometriosis: facts or fiction? Hum Reprod Update.", "url": "https://pubmed.ncbi.nlm.nih.gov/29471493/", "supports": "No evidence that pregnancy can be expected to make endo spots smaller or fewer. The studies were few and small." },
      { "cite": "Teede HJ et al. (2023). International Evidence-based Guideline for Polycystic Ovary Syndrome. Hum Reprod.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10477934/", "supports": "People with PMOS (PCOS) should be told that pregnancy is often possible, with or without help." },
      { "cite": "NHS (UK). Polyendocrine metabolic ovarian syndrome (PMOS) (reviewed 30 Jun 2026).", "url": "https://www.nhs.uk/conditions/polyendocrine-metabolic-ovarian-syndrome-pmos/", "supports": "PMOS can sometimes make it harder to get pregnant, usually because no egg comes out each month. There is no cure, but treatments help." },
      { "cite": "Girum T, Wasie A (2018). Return of fertility after discontinuation of contraception: a systematic review and meta-analysis. Contracept Reprod Med.", "url": "https://pubmed.ncbi.nlm.nih.gov/30062044/", "supports": "In 22 studies of 14,884 women who stopped birth control to get pregnant, 83 in 100 were pregnant within 12 months. How long they had used the pill made no clear difference." },
      { "cite": "Todd N, Black A (2020). Contraception for Adolescents. J Clin Res Pediatr Endocrinol.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7053440/", "supports": "After the shot, it can take longer to get pregnant." },
      { "cite": "CDC. HPV vaccine safety (6 Mar 2025).", "url": "https://www.cdc.gov/vaccine-safety/vaccines/hpv.html", "supports": "The CDC and FDA have not found proof that HPV vaccines cause problems with having children." },
      { "cite": "CDC. HPV vaccination.", "url": "https://www.cdc.gov/hpv/vaccines/index.html", "supports": "The vaccine could prevent more than 90 in 100 cancers caused by HPV." },
      { "cite": "US Food and Drug Administration. 6 Tip-offs to Rip-offs: Don't Fall for Health Fraud Scams (4 Mar 2021).", "url": "https://www.fda.gov/consumers/consumer-updates/6-tip-offs-rip-offs-dont-fall-health-fraud-scams", "supports": "The warning signs: one product for everything, personal stories, quick fixes, all natural, miracle cures and conspiracy theories. Some all natural products had hidden medicines in them. Reviews can be fake." },
      { "cite": "US Federal Trade Commission. Common Health Scams (Nov 2024).", "url": "https://consumer.ftc.gov/articles/common-health-scams", "supports": "Pressure to act now is a warning sign. Ask a doctor first. Where to report." },
      { "cite": "Cleveland Clinic. Vaginal steaming (19 Apr 2022).", "url": "https://health.clevelandclinic.org/vaginal-steaming", "supports": "No evidence for the claims. It can burn you and lead to infections. The steam does not reach the uterus. People have done it for centuries." },
      { "cite": "Robert M (2019). Second-Degree Burn Sustained After Vaginal Steaming. J Obstet Gynaecol Can.", "url": "https://pubmed.ncbi.nlm.nih.gov/30366886/", "supports": "A report of one woman who was burned." },
      { "cite": "Cleveland Clinic. Yoni eggs (26 Dec 2025).", "url": "https://health.clevelandclinic.org/are-yoni-eggs-safe", "supports": "No hard science behind the claims. They can scratch, get stuck, cause infection and raise the risk of TSS." },
      { "cite": "Cleveland Clinic. Vaginal detox pearls (5 Feb 2025).", "url": "https://health.clevelandclinic.org/detox-pearls", "supports": "Not backed by science. They can irritate the vagina and cause infection, and in rare cases TSS. The vagina does not need a detox." },
      { "cite": "Orange County District Attorney, California (4 Sep 2018). Settlement over jade egg claims.", "url": "https://ocdistrictattorney.gov/?p=24198", "supports": "The $145,000 settlement, and that the claims were said to have no competent and reliable science behind them." },
      { "cite": "Office on Women's Health (US). Douching (updated 8 Dec 2026).", "url": "https://womenshealth.gov/a-z-topics/douching", "supports": "The vagina cleans itself. Douching is linked to infections. Scented products may raise the chance of infection. A mild smell is normal. When to see a doctor." },
      { "cite": "NHS (UK). Vaginitis (reviewed 1 Dec 2026).", "url": "https://www.nhs.uk/conditions/vaginitis/", "supports": "Do not use scented hygiene products in or around the vagina, and do not wash inside it." },
      { "cite": "US Food and Drug Administration. FDA 101: Dietary Supplements (2 Jun 2022).", "url": "https://www.fda.gov/consumers/consumer-updates/fda-101-dietary-supplements", "supports": "The FDA does not approve supplements before they are sold. Some can clash with medicines." },
      { "cite": "Salmeri N et al. (2026). Dietary Supplements for Endometriosis-Associated Pain: systematic review and meta-analysis. Gynecol Obstet Invest.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12158398/", "supports": "In 9 trials with 545 people, supplements did not do better than a placebo for endo pain." },
      { "cite": "Seven M et al. (2026). Nutritional supplements in the treatment of endometriosis-associated symptoms: a systematic review. Reprod Fertil.", "url": "https://pubmed.ncbi.nlm.nih.gov/42900597/", "supports": "In 24 trials, results were mixed. A few products helped in some trials, but there is not enough evidence to use them on their own." },
      { "cite": "Pattanittum P et al. (2016). Dietary supplements for dysmenorrhoea. Cochrane Database Syst Rev.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7387104/", "supports": "No high quality evidence that any supplement helps period cramps. A few had low quality signs of helping. Little is known about safety." },
      { "cite": "US Food and Drug Administration (20 May 2021). Warning letter to EU Natural Inc.", "url": "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/eu-natural-inc-605871-05202021", "supports": "The company's web page on treating endometriosis naturally." },
      { "cite": "National Center for Complementary and Integrative Health (US). Detoxes and cleanses (Mar 2025).", "url": "https://www.nccih.nih.gov/health/detoxes-and-cleanses-what-you-need-to-know", "supports": "No good research shows they remove toxins. Laxatives in them can cause diarrhea, which can lead to dehydration. The FDA and FTC acted against companies with hidden ingredients." },
      { "cite": "Cleveland Clinic. Castor oil (8 Dec 2023).", "url": "https://health.clevelandclinic.org/castor-oil-benefits", "supports": "No proof that castor oil packs help. It can cause a rash, and drinking it can cause cramping and diarrhea. A heating pad is suggested for cramps." },
      { "cite": "Yuan D et al. (2025). Heat therapy for primary dysmenorrhea: a systematic review and meta-analysis. Front Med.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12876241/", "supports": "Heat has been tested for cramps and helps." },
      { "cite": "Nickel B et al. (2025). Social Media Posts About Medical Tests With Potential for Overdiagnosis. JAMA Netw Open.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11866028/", "supports": "In 982 posts about 5 medical tests, two of them hormone tests, 15 in 100 talked about harms and 68 in 100 accounts had a financial interest, like an ad or a discount code." },
      { "cite": "ACOG Committee Opinion No. 795 (2020). Elective Female Genital Cosmetic Surgery. Obstet Gynecol.", "url": "https://pubmed.ncbi.nlm.nih.gov/31856125/", "supports": "Little high quality research shows this surgery works. It can cause pain, bleeding, infection, scars and changes in feeling." },
      { "cite": "Cleveland Clinic. Is my vagina normal? (7 May 2021).", "url": "https://health.clevelandclinic.org/is-my-vagina-normal", "supports": "Vulvas differ a lot in shape, size and color. See a doctor for pain, itching or trouble with tampons." },
      { "cite": "MedlinePlus, US National Library of Medicine. Evaluating health information (26 Feb 2024).", "url": "https://medlineplus.gov/evaluatinghealthinformation.html", "supports": "Check who runs a site, who pays for it and whether it sells something." }
    ],
    "painPage": [
      { "cite": "MedlinePlus, US National Library of Medicine. Neck pain.", "url": "https://medlineplus.gov/ency/article/003025.htm", "supports": "Do not fall asleep with a heating pad on, because it can hurt your skin." },
      { "cite": "US label for aspirin (DailyMed, Apr 2024).", "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0058175f-3474-40c3-a046-6cfaec86d84b", "supports": "Children and teens with chickenpox or the flu should not take it, because of Reye's syndrome." },
      { "cite": "NHS (UK). Aspirin for pain relief (reviewed 3 Jul 2026).", "url": "https://www.nhs.uk/medicines/aspirin-for-pain-relief/about-aspirin-for-pain-relief/", "supports": "Not under 16, because in rare cases it causes Reye's syndrome." },
      { "cite": "Marjoribanks J et al. (2015). Nonsteroidal anti-inflammatory drugs for dysmenorrhoea. Cochrane Database Syst Rev.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6953236/", "supports": "About 45 to 53 in 100 women who took one had good pain relief, and about 18 in 100 with a dummy pill. No kind was better than the others." },
      { "cite": "Schroll JB et al. (2023). Combined oral contraceptive pill for primary dysmenorrhoea. Cochrane Database Syst Rev.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10388393/", "supports": "37 to 60 in 100 women had less pain on the pill, and 28 in 100 without it. Bleeding between periods, headaches and nausea were more common." },
      { "cite": "Armour M et al. (2019). Exercise for dysmenorrhoea. Cochrane Database Syst Rev.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6753056/", "supports": "45 to 60 minutes, 3 times a week, may lower the pain, with gentle or hard exercise. The studies were small." },
      { "cite": "Han S et al. (2024). TENS for pain control in women with primary dysmenorrhoea. Cochrane Database Syst Rev.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11262556/", "supports": "TENS may lower the pain, but the studies were small and weak." },
      { "cite": "Smith CA et al. (2016). Acupuncture for dysmenorrhoea. Cochrane Database Syst Rev.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8406933/", "supports": "The studies did not agree, so it is not clear if it helps." },
      { "cite": "NHS (UK). TENS (reviewed 14 Feb 2025).", "url": "https://www.nhs.uk/tests-and-treatments/transcutaneous-electrical-nerve-stimulation-tens/", "supports": "How TENS may work, and who should not use it." },
      { "cite": "American College of Obstetricians and Gynecologists. Dysmenorrhea: Painful Periods (FAQ, reviewed Jan 2022).", "url": "https://www.acog.org/womens-health/faqs/dysmenorrhea-painful-periods", "supports": "How prostaglandins cause cramps, how pain medicines, hormones, heat and exercise help, and taking medicine for 1 or 2 days." },
      { "cite": "Boston Children's Hospital, Center for Young Women's Health. Endometriosis (updated 23 Nov 2022).", "url": "https://youngwomenshealth.org/guides/endometriosis/", "supports": "It takes about 2 to 3 months to see if a hormone medicine helps. Asking the school nurse for a place to lie down." },
      { "cite": "Armour M et al. (2019). The Prevalence and Academic Impact of Dysmenorrhea in 21,573 Young Women. J Womens Health.", "url": "https://pubmed.ncbi.nlm.nih.gov/31170024/", "supports": "About 20 in 100 had missed school or college, and 41 in 100 found it harder to focus." },
      { "cite": "Iacovides S et al. (2015). What we know about primary dysmenorrhea today. Hum Reprod Update.", "url": "https://pubmed.ncbi.nlm.nih.gov/26346058/", "supports": "Women with period pain are more sensitive to pain all month. It is not known if treating the pain changes that." },
      { "cite": "NHS (UK). Period pain (reviewed 18 March 2026).", "url": "https://www.nhs.uk/symptoms/period-pain/", "supports": "Use a heat pad or hot water bottle wrapped in a towel on your belly." },
      { "cite": "US label for ibuprofen, sold without a prescription (DailyMed, Apr 2026).", "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00653b7c-7099-487e-9a01-e89781c21323", "supports": "Stomach bleeding and allergic reactions, the signs to stop, who should not take it, who should ask a doctor first, and not taking two medicines of this kind together." },
      { "cite": "US label for acetaminophen, sold without a prescription (DailyMed, Jan 2026).", "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0005aafa-08f8-4990-a54d-cc097195708f", "supports": "It can be used for period cramps. Too much, or two medicines that both have it, can cause severe liver damage." },
      { "cite": "American College of Obstetricians and Gynecologists (2019). Committee Opinion No. 783: Adnexal Torsion in Adolescents. Obstet Gynecol.", "url": "https://pubmed.ncbi.nlm.nih.gov/31348225/", "supports": "A twisted ovary causes sudden belly pain that can come and go, with nausea and vomiting." },
      { "cite": "Cleveland Clinic. Ovarian torsion (23 Jul 2024).", "url": "https://my.clevelandclinic.org/health/diseases/ovarian-torsion", "supports": "A twisted ovary is an emergency. The pain is most often all over the lower belly. It can also be on one side only." },
      { "cite": "Sachedina A et al. (2020). Dysmenorrhea, Endometriosis and Chronic Pelvic Pain in Adolescents. J Clin Res Pediatr Endocrinol.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7053437/", "supports": "How common period pain is, the two kinds, prostaglandins, and what helps. When something else is behind the pain, endo is the most common cause." },
      { "cite": "NICE (UK). Endometriosis: diagnosis and management, guideline NG73 (updated 11 Nov 2024).", "url": "https://www.nice.org.uk/guidance/ng73/chapter/recommendations", "supports": "Pain medicine can be tried first, for example for 3 months. If it does not help enough, doctors should think about other treatment and more checks. Under-18s who may have endo should be sent to a teen gynecology service or an endo center." },
      { "cite": "RANZCOG (2025). Australian Living Evidence Guideline: Endometriosis.", "url": "https://ranzcog.edu.au/womens-health/endometriosis/", "supports": "Hormone treatment should be looked at again after 3 months, and changed if it has not helped. Teens with bad period pain should be taken seriously, checked for a cause and treated promptly." },
      { "cite": "Burnett M (2025). SOGC Guideline No. 345: Primary Dysmenorrhea (Canada). J Obstet Gynaecol Can.", "url": "https://pubmed.ncbi.nlm.nih.gov/40216328/", "supports": "Period pain can be treated without an exam inside the body, and treatment should not wait until the cause is certain." },
      { "cite": "Maddern J et al. (2020). Pain in Endometriosis. Front Cell Neurosci.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7573391/", "supports": "The bowel, bladder and uterus share nerve routes, and nerves can become more sensitive over time." },
      { "cite": "Yuan D et al. (2025). Heat therapy for primary dysmenorrhea: a systematic review and meta-analysis. Front Med.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12876241/", "supports": "Heat worked as well as pain medicines, or slightly better, with fewer side effects." }
    ],
    "hormones": [
      { "cite": "Panay N et al. (2024). Evidence-based guideline: premature ovarian insufficiency (ESHRE, ASRM, CREWHIRL and IMS). Climacteric.", "url": "https://pubmed.ncbi.nlm.nih.gov/39647506/", "supports": "One raised FSH test is enough for diagnosis, repeated when the picture is unclear." },
      { "cite": "NHS. Periods and fertility in the menstrual cycle.", "url": "https://www.nhs.uk/conditions/periods/fertility-in-the-menstrual-cycle/", "supports": "What estrogen and progesterone do during one cycle." },
      { "cite": "D'Souza AC et al. (2023). Menstrual cycle hormones and oral contraceptives. J Appl Physiol.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10979803/", "supports": "How the four main hormones rise and fall, and how much healthy cycles differ." },
      { "cite": "Cleveland Clinic. High estrogen (reviewed 17 Apr 2026).", "url": "https://my.clevelandclinic.org/health/diseases/22363-high-estrogen", "supports": "What some doctors mean by estrogen dominance, and why a blood test may not be accurate with periods." },
      { "cite": "Zhang P, Wang G (2023). Progesterone Resistance in Endometriosis. Int J Mol Sci.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10138736/", "supports": "Endo depends on estrogen and can resist progesterone." },
      { "cite": "Donnez J, Dolmans MM (2021). Endometriosis and Medical Therapy. J Clin Med.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7961981/", "supports": "Endo spots can keep estrogen active. Hormone treatment fails in about a third." },
      { "cite": "Martire FG et al. (2024). Adenomyosis and Adolescence. Diagnostics.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11544982/", "supports": "Local estrogen activity and less response to progestin in adenomyosis." },
      { "cite": "Wang S et al. (2026). The estrogen-progestogen-oxidative stress network in uterine fibroids. Redox Rep.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12879505/", "supports": "Estrogen and progesterone both drive fibroids." },
      { "cite": "Chan JL et al. (2026). PMOS/PCOS: current and future trends. J Clin Invest.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13262721/", "supports": "Androgens, insulin, LH, and low progesterone when no egg is released." },
      { "cite": "Sophie Gibson ME et al. (2020). Where Have the Periods Gone? J Clin Res Pediatr Endocrinol.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7053439/", "supports": "Weaker brain signals, low LH and FSH, and the triggers." },
      { "cite": "Güngör Semiz G, Hekimsoy Z (2024). Menstrual Cycle Characteristics in Women With and Without Thyroid Disease. Cureus.", "url": "https://pubmed.ncbi.nlm.nih.gov/39036195/", "supports": "Heavy periods in 33% with an underactive thyroid and 6% without thyroid disease." },
      { "cite": "Eren E et al. (2019). Hyperprolactinemia in Children and Adolescents. J Clin Res Pediatr Endocrinol.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6571533/", "supports": "Irregular or missing periods, headaches and milk in girls with high prolactin." },
      { "cite": "Bakhsh H (2025). Management of Primary Ovarian Insufficiency in Adolescents and Young Women. Life.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12471269/", "supports": "How it is found, and low bone mass in nearly a third of those checked." },
      { "cite": "Islas-Preciado D et al. (2024). Unveiling the burden of premenstrual dysphoric disorder. Front Psychiatry.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11790554/", "supports": "When PMDD symptoms come and go, how common it is, and tracking over two cycles." }
    ],
    "bc": [
      { "cite": "Trussell J (2011). Contraceptive failure in the United States. Contraception.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3638209/", "supports": "With no birth control, about 85 in 100 get pregnant in a year." },
      { "cite": "Curtis KM et al. (2024). US Selected Practice Recommendations for Contraceptive Use, 2024. CDC, MMWR Recomm Rep.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11340200/", "supports": "How progestin-only pills work, and using the pill, patch or ring with few or no weeks off." },
      { "cite": "NHS. How to take the combined pill (reviewed 15 Feb 2024).", "url": "https://www.nhs.uk/contraception/methods-of-contraception/combined-pill/how-to-take-it/", "supports": "The same time every day, and shorter or no breaks." },
      { "cite": "NHS. How to take the progestogen-only pill (reviewed 22 Feb 2024).", "url": "https://www.nhs.uk/contraception/methods-of-contraception/progestogen-only-pill/how-to-take-it/", "supports": "The same time every day, within 3 hours for some kinds." },
      { "cite": "NHS. Hormonal coil, or IUS (reviewed 22 Feb 2024).", "url": "https://www.nhs.uk/contraception/methods-of-contraception/ius-hormonal-coil/what-is-it/", "supports": "It lasts 3 to 8 years, depending on the kind." },
      { "cite": "US label for the hormonal IUD Mirena (DailyMed, US National Library of Medicine, Oct 2025).", "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=dcbd6aa2-b3fa-479a-a676-56ea742962fc", "supports": "It can come out unnoticed. In a large US study it went through the wall of the uterus in 1.3 of 1,000 women who had not just had a baby. PID is most likely in the first month. Very bad pain or fever in the first days needs a call right away. When else to call." },
      { "cite": "US label for the copper IUD Paragard (DailyMed, Jun 2024).", "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3c420b53-c95e-46af-aebd-73741be58391", "supports": "It went through the wall of the uterus in 0.2% of women. PID can follow when it is put in. Very bad pain or fever in the first days needs a call right away. When else to call." },
      { "cite": "Madden T et al. (2014). Association of age and parity with intrauterine device expulsion. Obstet Gynecol.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4172535/", "supports": "Within 3 years an IUD had come out in 18.8 of 100 women aged 14 to 19, and in 9.3 of 100 older women. It was about the same for both kinds." },
      { "cite": "US label for the shot, Depo-SubQ Provera 104 (DailyMed, Dec 2025).", "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=390087a6-f3c3-4f0b-a930-79acf412f153", "supports": "Bone loss is greater with longer use. In girls aged 12 to 18, hip bone came back after 2 years of use or less, and had not fully come back within 5 years after longer use. More broken bones in a UK study, cause not known. Low mood. An egg can be released soon after a late shot." },
      { "cite": "US label for the implant Nexplanon (DailyMed, May 2026).", "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487f8a62-e142-457c-97cc-2e398fde7594", "supports": "If you cannot feel the implant, call right away and use condoms. In rare cases it has moved to the chest. Low mood has been reported." },
      { "cite": "Vinogradova Y et al. (2015). Use of combined oral contraceptives and risk of venous thromboembolism. BMJ.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4444976/", "supports": "Extra clots a year for every 10,000 women: about 6 with levonorgestrel pills and 14 with desogestrel pills." },
      { "cite": "US label for Yaz, a pill with drospirenone (DailyMed, May 2025).", "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=065f33e4-b587-4e66-b896-ca9ab7b7c876", "supports": "Pills with drospirenone may have a higher risk of blood clots than some other pills, and are not for people with kidney or adrenal problems. Not for anyone who has had a blood clot. High blood pressure and smoking raise the risk of stroke." },
      { "cite": "US label for the patch Xulane (DailyMed, Feb 2024).", "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=adcf17ef-e60b-48a4-9478-3998dab2bbbd", "supports": "The patch gives about 60% more estrogen than a usual pill, which may raise the risk of clots. Not for people with a BMI of 30 or more." },
      { "cite": "Yonis H et al. (2025). Stroke and myocardial infarction with contemporary hormonal contraception. BMJ.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11816856/", "supports": "In 2 million women in Denmark, strokes a year for every 100,000: 18 with no hormones, 39 with combined pills, 33 with progestin-only pills. The implant had a higher risk too, and the hormonal IUD did not." },
      { "cite": "American College of Obstetricians and Gynecologists. Emergency Contraception (FAQ).", "url": "https://www.acog.org/womens-health/faqs/emergency-contraception", "supports": "Emergency birth control works best as soon as possible and can be used up to 3 to 5 days after sex, depending on the kind." },
      { "cite": "NHS (UK). Stroke: symptoms.", "url": "https://www.nhs.uk/conditions/stroke/symptoms/", "supports": "Signs of a stroke need an emergency call straight away." },
      { "cite": "CDC (2024). US Medical Eligibility Criteria for Contraceptive Use, summary table.", "url": "https://www.cdc.gov/contraception/hcp/usmec/summary-contraceptive.html", "supports": "Every safety rating on this page." },
      { "cite": "CDC (2024). Contraception and birth control methods.", "url": "https://www.cdc.gov/contraception/about/index.html", "supports": "How many people get pregnant with each kind, and condoms and infections." },
      { "cite": "Todd N, Black A (2020). Contraception for Adolescents. J Clin Res Pediatr Endocrinol.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7053440/", "supports": "What each kind helps and can cause, clot numbers, weight, mood, age and privacy." },
      { "cite": "Becker CM et al. (2022). ESHRE guideline: endometriosis. Hum Reprod Open.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8951218/", "supports": "First hormone treatments for teens with endo." },
      { "cite": "As-Sanie S et al. (2025). Endometriosis: A Review. JAMA.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13498397/", "supports": "11% to 19% had no pain relief, and 25% to 34% had pain again within a year of stopping." },
      { "cite": "Donnez J, Dolmans MM (2021). Endometriosis and Medical Therapy. J Clin Med.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7961981/", "supports": "Pills and progestins help about two-thirds. Progesterone resistance is a reason for the rest." },
      { "cite": "Chan JL et al. (2026). PMOS/PCOS: current and future trends. J Clin Invest.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13262721/", "supports": "Combined kinds lower androgens and are a first choice for acne and extra hair." },
      { "cite": "Yang S et al. (2026). Adolescent and Early-Onset Adenomyosis. Int J Med Sci.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13685038/", "supports": "What is used for adenomyosis in teens, mostly based on adults." },
      { "cite": "Diaz I et al. (2025). Medical treatment of fibroids: FIGO best practice guidance. Int J Gynaecol Obstet.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12553110/", "supports": "Which kinds make bleeding from fibroids lighter." },
      { "cite": "Bachrach LK (2020). Hormonal Contraception and Bone Health in Adolescents. Front Endocrinol.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7472551/", "supports": "The bone warning on the shot." },
      { "cite": "Reynolds LM et al. (2026). Depot Medroxyprogesterone Acetate and Cerebral Meningioma: systematic review. Cancers.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13114450/", "supports": "Meningioma was more common with the shot. The link was strongest with 2 years or more of use." },
      { "cite": "European Medicines Agency (July 2026). Safety committee (PRAC) meeting highlights, 6 to 9 July 2026.", "url": "https://www.ema.europa.eu/en/news/meeting-highlights-pharmacovigilance-risk-assessment-committee-prac-6-9-july-2026", "supports": "A small added risk of meningioma after more than a year of use of desogestrel (in some pills) or etonogestrel (in the implant and the ring). About 1 more case for every 67,300 women. Not for anyone who has, or has had, a meningioma." },
      { "cite": "MHRA, the UK medicines agency (7 Dec 2026). Progestogen containing medicines: be aware of a small increased risk of meningioma with certain products.", "url": "https://www.gov.uk/drug-safety-update/progestogen-containing-medicines-be-aware-of-a-small-increased-risk-of-meningioma-with-certain-products", "supports": "The same warning in the UK, and for the shot too: about 1 more case for every 3,265 women who use it. Not for anyone who has, or has had, a meningioma. The risk goes up with longer use." },
      { "cite": "Roland N et al. (2025). Oral contraceptives with progestogens desogestrel or levonorgestrel and risk of intracranial meningioma: national case-control study. BMJ.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12153057/", "supports": "The study behind the new warning, with 8,391 women in France who had surgery for a meningioma. The added risk with desogestrel pills came mostly after 5 years of use. Pills with levonorgestrel showed no added risk." },
      { "cite": "CDC (2024). US Selected Practice Recommendations: progestin-only pills.", "url": "https://www.cdc.gov/contraception/hcp/usspr/progestin-only-pills.html", "supports": "Progestin-only pills sold in the US have norethindrone, norgestrel or drospirenone in them." },
      { "cite": "Lacy B et al. (2025). NASPAG Clinical Consensus: Use of Tranexamic Acid in the Treatment of Heavy Menstrual Bleeding. J Pediatr Adolesc Gynecol.", "url": "https://pubmed.ncbi.nlm.nih.gov/40651840/", "supports": "US teen gynecology doctors on using tranexamic acid for heavy periods in teens." },
      { "cite": "US label for tranexamic acid tablets (DailyMed, US National Library of Medicine, Dec 2026).", "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e5a52dad-e328-48f2-9182-4df46f5572ef", "supports": "For heavy periods, taken only during the period and for up to 5 days. Not with the combined pill, patch or ring, and not for people who have had blood clots or have a high risk of them." },
      { "cite": "Bryant-Smith AC et al. (2018). Antifibrinolytics for heavy menstrual bleeding. Cochrane Database Syst Rev.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6494516/", "supports": "In trials, tranexamic acid lowered blood loss more than a placebo did." },
      { "cite": "CDC (2024). US Medical Eligibility Criteria: combined hormonal contraceptives.", "url": "https://www.cdc.gov/contraception/hcp/usmec/combined-hormonal-contraceptives.html", "supports": "Migraine with aura and combined pills are each linked to more strokes. The patch and ring get the same ratings as the pills." },
      { "cite": "CDC (2024). US Selected Practice Recommendations: exams and tests before starting birth control.", "url": "https://www.cdc.gov/contraception/hcp/usspr/tests-before-contraception.html", "supports": "An exam inside the body is needed before an IUD. It is not needed before the pill, patch, ring, implant or shot." },
      { "cite": "NHS. Side effects and risks of the combined pill.", "url": "https://www.nhs.uk/contraception/methods-of-contraception/combined-pill/side-effects/", "supports": "Common side effects in the first months, and clots." },
      { "cite": "NHS. Blood clots.", "url": "https://www.nhs.uk/conditions/blood-clots/", "supports": "Warning signs of a clot." },
      { "cite": "NHS. Symptoms of a stroke.", "url": "https://www.nhs.uk/conditions/stroke/symptoms/", "supports": "Warning signs of a stroke." }
    ],
    "periods": [
      { "cite": "ACOG Committee Opinion 651 (2015). Menstruation in Girls and Adolescents: Using the Menstrual Cycle as a Vital Sign. Obstet Gynecol.", "url": "https://pubmed.ncbi.nlm.nih.gov/26595586/", "supports": "The middle age for a first period is between 12 and 13." },
      { "cite": "Srilanchakon K et al. (2025). Precocious puberty: a comprehensive review. Asian Biomed.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12189176/", "supports": "Early means breast growth before 8 or a period before 9.5. Most have no cause found. Tests and treatment." },
      { "cite": "Smets AM et al. (2025). Abdominal imaging in precocious puberty in girls. Pediatr Radiol.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11982095/", "supports": "The kinds of early puberty: central, peripheral and incomplete." },
      { "cite": "Aftab S et al. (2022). Precocious puberty: clinical profile and etiological classification. Pak J Med Sci.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9121963/", "supports": "The central kind is more common. At one children's hospital it was 22 of 26 girls with early puberty." },
      { "cite": "Sophie Gibson ME et al. (2020). Where Have the Periods Gone? J Clin Res Pediatr Endocrinol.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7053439/", "supports": "What counts as late or stopped, and how stress, not eating enough and a lot of exercise can stop periods and weaken bones." },
      { "cite": "Mörö S et al. (2024). Girls referred for amenorrhea: analysis of a patient series from a specialist center. Front Public Health.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10906086/", "supports": "In 423 girls at one specialist clinic in Finland, stress, exercise and low energy (functional hypothalamic amenorrhea) were behind 53% of late first periods and 72% of stopped periods. Late puberty can run in families." },
      { "cite": "Panay N et al. (2024). Evidence-based guideline: premature ovarian insufficiency (ESHRE, ASRM, CREWHIRL and IMS). Climacteric.", "url": "https://pubmed.ncbi.nlm.nih.gov/39647506/", "supports": "What it means when ovaries stop working early, and that doctors should check for it when periods stop or are irregular." },
      { "cite": "Bakhsh H (2025). Management of Primary Ovarian Insufficiency in Adolescents and Young Women. Life.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12471269/", "supports": "Ovaries that stop working early are rare, about 1 in 10,000 under age 20." },
      { "cite": "Peña AS et al. (2022). Criteria for Diagnosis of Polycystic Ovary Syndrome during Adolescence. Diagnostics.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9406411/", "supports": "What is usual for periods by years since the first one." }
    ],
    "fibroids": [
      { "cite": "US label for Lupron Depot, a GnRH medicine (DailyMed, Sep 2025).", "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00c486b0-bd7b-4898-834d-8c656e5e73cb", "supports": "Bone loss, low mood, and that it is not birth control." },
      { "cite": "American College of Obstetricians and Gynecologists. Uterine Fibroids (FAQ, reviewed Dec 2025).", "url": "https://www.acog.org/womens-health/faqs/uterine-fibroids", "supports": "When fibroids need no treatment, what each medicine and operation does, and the risks." },
      { "cite": "Wright KN, Laufer MR (2011). Leiomyomas in adolescents. Fertil Steril.", "url": "https://pubmed.ncbi.nlm.nih.gov/21392748/", "supports": "Taking out the fibroid and keeping the uterus is the operation of choice in teens. A fibroid can come back." },
      { "cite": "NHS (UK). Fibroids (reviewed 17 March 2026).", "url": "https://www.nhs.uk/conditions/fibroids/", "supports": "Treatment is not always needed. Without it, heavy bleeding can cause anemia." },
      { "cite": "US label for tranexamic acid tablets (DailyMed, US National Library of Medicine, Dec 2026).", "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e5a52dad-e328-48f2-9182-4df46f5572ef", "supports": "Not with the combined pill, patch or ring, and not for people who have had blood clots or have a high risk of them." },
      { "cite": "Diaz I et al. (2025). Medical treatment of fibroids: FIGO best practice guidance. Int J Gynaecol Obstet.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12553110/", "supports": "Most people with fibroids have no symptoms. About 30% do. Lists symptoms and medicines." },
      { "cite": "Huang D et al. (2023). Presence of Fibroids on Transvaginal Ultrasonography in a Diverse Cohort of 996 Participants. JAMA Netw Open.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10173016/", "supports": "Fibroids in 20% overall, aged 25 to 45: Black 35.7%, Asian-Chinese 21.8%, Hispanic 12.7%, White 10.7%." },
      { "cite": "Wang S et al. (2026). The estrogen-progestogen-oxidative stress network in uterine fibroids. Redox Rep.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12879505/", "supports": "Estrogen and progesterone both drive fibroids." },
      { "cite": "Donnez J, Dolmans MM (2016). Uterine fibroid management: from the present to the future. Hum Reprod Update.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5853598/", "supports": "The kinds of fibroids by place, shown on MRI." },
      { "cite": "Morita N et al. (2019). Uterine leiomyoma in a 13-year-old adolescent. Medicine.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6919386/", "supports": "Fibroids are extremely rare in teens. A 13-year-old with one was treated with keyhole surgery." },
      { "cite": "Foti PV et al. (2019). Cross-sectional imaging of acute gynaecologic disorders, part II. Insights Imaging.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6923316/", "supports": "MRI is the most accurate scan for fibroids." },
      { "cite": "Centers for Disease Control and Prevention (US). About Heavy Menstrual Bleeding.", "url": "https://www.cdc.gov/female-blood-disorders/about/heavy-menstrual-bleeding.html", "supports": "Bleeding is too heavy if you need a new pad or tampon in less than 2 hours, pass clots the size of a quarter or larger, or bleed for more than 7 days." },
      { "cite": "Cleveland Clinic. Menorrhagia, heavy menstrual bleeding (1 Jul 2024).", "url": "https://my.clevelandclinic.org/health/diseases/17734-menorrhagia-heavy-menstrual-bleeding", "supports": "Soaking a pad or tampon every hour for more than 2 hours in a row is a sign of heavy bleeding. Soaking 2 or more an hour for 2 to 3 hours means see a doctor or go to the emergency room." }
    ],
    "adenoPage": [
      { "cite": "US label for Lupron Depot, a GnRH medicine (DailyMed, Sep 2025).", "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00c486b0-bd7b-4898-834d-8c656e5e73cb", "supports": "Bone loss, low mood, and that it is not birth control." },
      { "cite": "NHS (UK). Adenomyosis (reviewed 14 Oct 2026).", "url": "https://www.nhs.uk/conditions/adenomyosis/", "supports": "A hormonal IUD and other hormones, pain medicines and tranexamic acid." },
      { "cite": "Cleveland Clinic. Adenomyosis (30 Jan 2023).", "url": "https://my.clevelandclinic.org/health/diseases/14167-adenomyosis", "supports": "Heavy bleeding from adenomyosis can lead to anemia." },
      { "cite": "US label for tranexamic acid tablets (DailyMed, US National Library of Medicine, Dec 2026).", "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e5a52dad-e328-48f2-9182-4df46f5572ef", "supports": "Who should not take it, not with the combined pill, patch or ring, and for up to 5 days of a period." },
      { "cite": "Boston Children's Hospital, Center for Young Women's Health. Endometriosis (updated 23 Nov 2022).", "url": "https://youngwomenshealth.org/guides/endometriosis/", "supports": "It takes about 2 to 3 months to see if a hormone medicine helps." },
      { "cite": "Centers for Disease Control and Prevention (US). About Heavy Menstrual Bleeding.", "url": "https://www.cdc.gov/female-blood-disorders/about/heavy-menstrual-bleeding.html", "supports": "Bleeding is too heavy if you need a new pad or tampon in less than 2 hours, pass clots the size of a quarter or larger, or bleed for more than 7 days." },
      { "cite": "Cleveland Clinic. Menorrhagia, heavy menstrual bleeding (1 Jul 2024).", "url": "https://my.clevelandclinic.org/health/diseases/17734-menorrhagia-heavy-menstrual-bleeding", "supports": "Soaking a pad or tampon every hour for more than 2 hours in a row is a sign of heavy bleeding that needs care." },
      { "cite": "Martire FG et al. (2024). Adenomyosis and Adolescence. Diagnostics.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11544982/", "supports": "Painful and heavy periods, no symptoms in about a third, and endo in about half of cases." },
      { "cite": "Yang S et al. (2026). Adolescent and Early-Onset Adenomyosis. Int J Med Sci.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13685038/", "supports": "In teens it is often mild, focal or cystic. Signs were found in 47 of 267 teens with severe period pain. Ultrasound first, MRI when unclear." },
      { "cite": "Agostinho L et al. (2017). MRI for adenomyosis: a pictorial review. Insights Imaging.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5707223/", "supports": "What adenomyosis looks like on MRI, and how it differs from a fibroid." },
      { "cite": "Exacoustos C et al. (2022). Ultrasound Findings of Adenomyosis in Adolescents. J Minim Invasive Gynecol.", "url": "https://doi.org/10.1016/j.jmig.2021.08.023", "supports": "Among 43 teens with adenomyosis, 44% also had endo." }
    ],
    "tests": [
      { "cite": "NHS (UK). Colposcopy.", "url": "https://www.nhs.uk/tests-and-treatments/colposcopy/", "supports": "What happens at a colposcopy and how long it takes." },
      { "cite": "American College of Obstetricians and Gynecologists (2019). Committee Opinion No. 783: Adnexal Torsion in Adolescents. Obstet Gynecol.", "url": "https://pubmed.ncbi.nlm.nih.gov/31348225/", "supports": "Signs of a twisted ovary in teens." },
      { "cite": "Cleveland Clinic. Ovarian torsion (23 Jul 2024).", "url": "https://my.clevelandclinic.org/health/diseases/ovarian-torsion", "supports": "A twisted ovary is an emergency. The pain is most often all over the lower belly. It can also be on one side only." },
      { "cite": "NHS (UK). Ultrasound scan (reviewed 25 Feb 2025).", "url": "https://www.nhs.uk/tests-and-treatments/ultrasound-scan/", "supports": "Gel and a probe on the skin, sometimes a full bladder, and 10 to 45 minutes. An internal one uses a probe in the vagina." },
      { "cite": "NHS (UK). MRI scan (reviewed 11 Sep 2025).", "url": "https://www.nhs.uk/tests-and-treatments/mri-scan/", "supports": "It takes 15 minutes to 1 hour and it is loud. Tell them about metal, or if small spaces scare you." },
      { "cite": "NHS (UK). CT scan (reviewed 8 Nov 2023).", "url": "https://www.nhs.uk/tests-and-treatments/ct-scan/", "supports": "A large ring moves around you and uses X-rays. It takes 10 to 20 minutes." },
      { "cite": "NHS (UK). X-ray (reviewed 4 Feb 2026).", "url": "https://www.nhs.uk/tests-and-treatments/x-ray/", "supports": "You keep still for a few seconds while the picture is taken." },
      { "cite": "NHS (UK). Laparoscopy (reviewed 20 Dec 2023).", "url": "https://www.nhs.uk/tests-and-treatments/laparoscopy/", "supports": "You are asleep. The first cut is near the belly button. If it is only to look, it takes 30 to 60 minutes and up to 10 days to recover. Your shoulder can hurt after. It also lists the signs that mean get help after the surgery." },
      { "cite": "NHS (UK). Hysteroscopy (reviewed 18 Jan 2024).", "url": "https://www.nhs.uk/tests-and-treatments/hysteroscopy/", "supports": "A camera goes through the vagina and cervix. It takes 10 to 15 minutes, it can hurt, and you can ask to stop." },
      { "cite": "NHS (UK). Colonoscopy (reviewed 29 Sep 2026).", "url": "https://www.nhs.uk/tests-and-treatments/colonoscopy/", "supports": "You take laxatives first. It takes 30 to 45 minutes, and you can have medicine to relax." },
      { "cite": "NHS (UK). Gastroscopy (reviewed 13 Aug 2026).", "url": "https://www.nhs.uk/tests-and-treatments/gastroscopy/", "supports": "A camera goes in through the mouth. You can have a numbing spray or medicine to relax." },
      { "cite": "NHS (UK). Cystoscopy: how it is done (reviewed 29 Jan 2024).", "url": "https://www.nhs.uk/tests-and-treatments/cystoscopy/how-its-done/", "supports": "A camera goes in through the opening you pee from, with numbing gel or while you are asleep." },
      { "cite": "Policriti MA et al. (2026). Ultrasound modalities and age-specific normative findings in pediatric and adolescent gynecology (2026). Front Reprod Health.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13682351/", "supports": "Ultrasound over the belly comes first at every age. Internal ultrasound in teens is only for some, and only with their agreement." },
      { "cite": "Becker CM et al. (2022). ESHRE guideline: endometriosis. Hum Reprod Open.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8951218/", "supports": "Use ultrasound or MRI, a normal scan does not rule out endo, do not use a blood test to find endo, and laparoscopy is for when scans are normal or treatment has not worked." },
      { "cite": "American College of Obstetricians and Gynecologists (2026). Clinical Practice Guideline No. 11: Diagnosis of Endometriosis.", "url": "https://www.acog.org/clinical/guidance/clinical-practice-guideline/2026/03/diagnosis-of-endometriosis/", "supports": "The US guideline. It says not to use blood or other lab markers to find endo." },
      { "cite": "University of Cincinnati (30 Sep 2026). Do endometriosis tests really work?", "url": "https://www.uc.edu/news/articles/2026/09/do-endometriosis-tests-really-work.html", "supports": "Companies sell tests for endo that need no surgery. The FDA has not approved any of them, and the studies so far are small." },
      { "cite": "As-Sanie S et al. (2025). Endometriosis: A Review. JAMA.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13498397/", "supports": "Ultrasound finds endometriomas well, deep endo less well, and surface endo poorly." },
      { "cite": "Condous G et al. (2024). Non-invasive imaging techniques for diagnosis of pelvic deep endometriosis. Hum Reprod Open.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11134890/", "supports": "Ultrasound and MRI are the main scans for deep endo. CT is used less." },
      { "cite": "Dixit R et al. (2025). Mullerian anomalies: revisiting imaging and classification. Insights Imaging.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11832971/", "supports": "MRI is the best scan for differences you are born with." },
      { "cite": "Foti PV et al. (2019). Cross-sectional imaging of acute gynaecologic disorders, part II. Insights Imaging.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6923316/", "supports": "MRI is the most accurate scan for fibroids and does not use X-rays." },
      { "cite": "RadiologyInfo (RSNA and ACR). Pelvic pain.", "url": "https://www.radiologyinfo.org/en/info/pelvic-pain", "supports": "CT helps find kidney stones and appendicitis." },
      { "cite": "Yaşa C et al. (2020). Approach to Abnormal Uterine Bleeding in Adolescents. J Clin Res Pediatr Endocrinol.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7053441/", "supports": "Blood count first for heavy bleeding in teens, and checks for bleeding disorders." },
      { "cite": "Charatsi D et al. (2018). Gastrointestinal and Urinary Tract Endometriosis. Adv Med.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6180923/", "supports": "What colonoscopy and cystoscopy can and cannot show." },
      { "cite": "Nezhat C et al. (2024). Thoracic Endometriosis Syndrome: A Comprehensive Review. J Clin Med.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11678721/", "supports": "Chest X-ray or CT for a collapsed lung, MRI before surgery, and chest keyhole surgery." },
      { "cite": "Peña AS et al. (2022). Criteria for Diagnosis of Polycystic Ovary Syndrome during Adolescence. Diagnostics.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9406411/", "supports": "PMOS in teens is found with period history and blood tests, not ultrasound." }
    ],
    "gut": [
      { "cite": "Ek M et al. (2015). Gastrointestinal symptoms among endometriosis patients. BMC Womens Health.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4535676/", "supports": "Belly pain, constipation, bloating and gas, rushing to the toilet and not feeling finished were worse in women with endo. Symptoms did not match where the endo was, except nausea and vomiting." },
      { "cite": "Nabi MY et al. (2022). Endometriosis and irritable bowel syndrome: A systematic review and meta-analyses. Front Med.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9357916/", "supports": "IBS was about 3 times more likely in people with endo. About 1 in 4 people with endo had IBS." },
      { "cite": "Fruscalzo A et al. (2026). Comprehensive Approaches to Endometriosis Management and Targeted Strategies for Bowel Endometriosis. J Clin Med.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12898175/", "supports": "Bowel endo symptoms, that they may get worse with the cycle, and that blockage is rare." },
      { "cite": "Charatsi D et al. (2018). Gastrointestinal and Urinary Tract Endometriosis. Adv Med.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6180923/", "supports": "Which parts of the bowel are affected, and why colonoscopy can look normal." },
      { "cite": "Allahqoli L et al. (2023). Appendiceal Endometriosis: A Comprehensive Review of the Literature. Diagnostics.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10253163/", "supports": "Endo was found on the appendix in about 3 in 100 women treated for appendicitis." },
      { "cite": "Macpherson B et al. (2026). Endometriosis-related peritoneal adhesion formation. Hum Reprod Update.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13731758/", "supports": "Adhesions can pull on the bowel and can cause long-lasting pain and, sometimes, a blocked bowel." },
      { "cite": "Naem A et al. (2023). Diaphragmatic Endometriosis: A Single-Center Retrospective Analysis. J Clin Med.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10607902/", "supports": "In 23 patients: upper belly pain 61%, chest pain 44%, shoulder pain 35%. MRI found it before surgery in 2. Found in 0.7 to 4.7% of endo cases." },
      { "cite": "Naem A et al. (2024). A bird-eye view of diaphragmatic endometriosis. Front Med.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11604425/", "supports": "It is mostly on the right side and usually comes with endo in the pelvis." },
      { "cite": "Nezhat C et al. (2024). Thoracic Endometriosis Syndrome: A Comprehensive Review. J Clin Med.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11678721/", "supports": "Chest symptoms, collapsed lung around a period, right side in about 9 in 10, and which tests are used." }
    ],
    "pmos": [
      { "cite": "American Academy of Dermatology. Laser hair removal: FAQs.", "url": "https://www.aad.org/public/cosmetic/hair-removal/laser-hair-removal-faqs", "supports": "Laser can burn, scar or change skin color in hands without experience." },
      { "cite": "Boston Children's Hospital, Center for Young Women's Health. PCOS: Insulin and Metformin (updated 8 Nov 2022).", "url": "https://youngwomenshealth.org/guides/metformin/", "supports": "When to stop metformin and call, alcohol, and that it can make pregnancy more likely." },
      { "cite": "NHS (UK). Polyendocrine metabolic ovarian syndrome (PMOS) (reviewed 30 Jun 2026).", "url": "https://www.nhs.uk/conditions/polyendocrine-metabolic-ovarian-syndrome-pmos/", "supports": "There is no cure, and the treatments for periods, hair, acne and mood." },
      { "cite": "Boston Children's Hospital, Center for Young Women's Health. Polycystic ovary syndrome (updated 8 Nov 2022).", "url": "https://youngwomenshealth.org/guides/polycystic-ovary-syndrome/", "supports": "Treatments for teens, and that hair can take 6 to 8 months to change." },
      { "cite": "Office on Women's Health (US). Polycystic ovary syndrome (updated 7 Dec 2026).", "url": "https://womenshealth.gov/a-z-topics/polycystic-ovary-syndrome", "supports": "Having PCOS does not mean you cannot get pregnant. Extra insulin can lead to type 2 diabetes over time. Treatments can protect the lining of the uterus." },
      { "cite": "Teede HJ et al. (2023). Recommendations from the 2023 International Evidence-based Guideline for polycystic ovary syndrome. J Clin Endocrinol Metab.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10505534/", "supports": "A higher chance of type 2 diabetes, so blood sugar is checked. The lining can get too thick, most of all when periods stay away for a long time. This raises the chance of cancer there, which is still low, and medicine helps protect it." },
      {
        "cite": "Endocrine Society (12 May 2026). Polyendocrine Metabolic Ovarian Syndrome: new name to improve diagnosis and care.",
        "url": "https://www.endocrine.org/news-and-advocacy/news-room/2026/pcos-name-change",
        "supports": "The new name, why it changed, that it affects 1 in 8 women, and that there is no increase in abnormal cysts on the ovary."
      },
      {
        "cite": "Chan JL et al. (2026). PMOS/PCOS: current and future trends. J Clin Invest.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13262721/",
        "supports": "How the hormones affect each other, that it runs in families, that treatment fits the person, and why going more than 3 months without a period matters."
      },
      {
        "cite": "Peña AS et al. (2022). Criteria for Diagnosis of Polycystic Ovary Syndrome during Adolescence: Literature Review. Diagnostics.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9406411/",
        "supports": "What counts as irregular by years since the first period, the two things doctors look for in teens, why ultrasound is not used, and what 'at risk' means."
      },
      {
        "cite": "Barbagallo F et al. (2024). Body Image and Other Mood Vulnerabilities in Adolescents with Polycystic Ovary Syndrome and Metabolic Alterations. Children.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11119722/",
        "supports": "Anxiety, low mood and worries about body and eating were common in teens with PMOS in this study."
      },
      {
        "cite": "Sophie Gibson ME et al. (2020). Where Have the Periods Gone? J Clin Res Pediatr Endocrinol.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7053439/",
        "supports": "Stress and not eating enough can also stop periods. A first period that has not come by 15, or within 3 years of breast growth, needs a check."
      }
    ],
    "endoPics": [
      { "cite": "Donnez J, Dolmans MM (2021). Endometriosis and Medical Therapy. J Clin Med.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7961981/", "supports": "The first hormone medicines work for about two thirds of women." },
      { "cite": "Abbott J et al. (2004). Laparoscopic excision of endometriosis: a randomized, placebo-controlled trial. Fertil Steril.", "url": "https://pubmed.ncbi.nlm.nih.gov/15482763/", "supports": "39 women. 80% felt better after surgery, and 32% after only a look inside. Without treatment, endo grew in 45%, stayed the same in 33% and got better in 22%." },
      { "cite": "Gaia-Oltean AI et al. (2026). Adolescent Endometriosis: an early recognition and prevention-oriented paradigm. Healthcare.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13664832/", "supports": "It is not known if hormone medicine stops endo from growing in teens. How pain affects school, sleep and sport." },
      { "cite": "NHS (UK). Endometriosis (reviewed 27 August 2024).", "url": "https://www.nhs.uk/conditions/endometriosis/", "supports": "There is no cure yet, and the treatments that can help." },
      { "cite": "Boston Children's Hospital, Center for Young Women's Health. Endometriosis (updated 23 Nov 2022).", "url": "https://youngwomenshealth.org/guides/endometriosis/", "supports": "2 to 3 months to see if a medicine helps, shots every month or every 3 months, and tips for school, sleep and friends." },
      { "cite": "US label for Lupron Depot, a GnRH medicine (DailyMed, Sep 2025).", "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00c486b0-bd7b-4898-834d-8c656e5e73cb", "supports": "Hot flashes, headaches, low mood and mood swings. Some bone loss may not come back, so it is used for up to 12 months with extra hormone. It is not birth control." },
      { "cite": "NHS (UK). Laparoscopy (reviewed 20 Dec 2023).", "url": "https://www.nhs.uk/tests-and-treatments/laparoscopy/", "supports": "Keyhole surgery: you are asleep for it, it can take up to 6 to 8 weeks to recover, and the serious problems that can happen, which are rare." },
      {
        "cite": "As-Sanie S et al. (2025). Endometriosis: A Review. JAMA.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13498397/",
        "supports": "Names the four kinds: superficial peritoneal, deep, ovarian and extrapelvic. Ultrasound finds endometriomas well but often misses surface endo."
      },
      {
        "cite": "Dev H et al. (2026). Navigating complexity: review and updates of endometriosis and adenomyosis imaging. Br J Radiol.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13070643/",
        "supports": "Surface spots can be red, black, white or clear, and surface endo is the kind seen most in teens. Explains the name chocolate cyst."
      },
      {
        "cite": "Khashchenko EP et al. (2023). Endometriosis in Adolescents: Diagnostics, Clinical and Laparoscopic Features. J Clin Med.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9962715/",
        "supports": "In 90 teens, where endo was found at surgery and what color the spots were. Clear spots were the most common and were linked to pain."
      },
      {
        "cite": "Chapron C et al. (2003). Anatomical distribution of deeply infiltrating endometriosis. Hum Reprod.",
        "url": "https://doi.org/10.1093/humrep/deg009",
        "supports": "Deep endo was found on the ligaments behind the uterus, the vagina and rectum area, the bowel and the bladder."
      },
      {
        "cite": "Leibetseder A et al. (2022). Endometriosis detection and localization in laparoscopic gynecology. Multimed Tools Appl.",
        "url": "https://link.springer.com/article/10.1007/s11042-021-11730-1",
        "supports": "Source of the surgery photos, sorted by place."
      },
      {
        "cite": "Macpherson B et al. (2026). Endometriosis-related peritoneal adhesion formation. Hum Reprod Update.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13731758/",
        "supports": "Adhesions are bands of tissue, are common in endo, cause pain, and can form without any surgery."
      },
      {
        "cite": "Becker CM et al. (2022). ESHRE guideline: endometriosis. Hum Reprod Open.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8951218/",
        "supports": "A normal scan does not rule out endo, especially on the surface. For teens: pain medicines; the pill, patch, ring or progestin medicines (including the hormonal IUD) as first hormone treatment; stronger hormone medicines for up to a year with add-back if those fail; surgery by an experienced surgeon; hormone medicine after surgery, because pain often comes back without it. Teens should be told that endo on the ovary, and surgery for it, can lower the number of eggs. The stronger medicines are for endo seen at surgery, after a talk with a specialist about the risks."
      },
      {
        "cite": "Sachedina A, Todd N (2020). Dysmenorrhea, Endometriosis and Chronic Pelvic Pain in Adolescents. J Clin Res Pediatr Endocrinol.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7053437/",
        "supports": "Endo is a chronic disease. Most hormone treatments work by lightening or stopping periods, and treatment should not wait for an exam or tests. Stronger hormone medicines can lower bone density, so add-back is given, and it says to wait until 16 to start them. Teens should be offered support for school and mental health."
      },
      { "cite": "American College of Obstetricians and Gynecologists (20 Feb 2026). ACOG Publishes New Endometriosis Clinical Guidance (news release).", "url": "https://www.acog.org/news/2026/02/acog-publishes-new-endometriosis-clinical-guidance-aiming-shorten-time-diagnosis-improve-access-care/", "supports": "Doctors can go by symptoms and an exam, and start medicine while scans are still being done." },
      { "cite": "Burghaus S et al. (2026). Diagnosis and Therapy of Endometriosis: guideline of the German, Austrian and Swiss societies (DGGG, OEGGG, SGGG). Geburtshilfe Frauenheilkd.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12893799/", "supports": "For teens who may have endo, medicine comes first. Keyhole surgery is for pain that medicine does not help." }
    ],
    "born": [
      { "cite": "American College of Obstetricians and Gynecologists (2018, reaffirmed 2026). Committee Opinion No. 728: Müllerian Agenesis.", "url": "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2018/01/mullerian-agenesis-diagnosis-management-and-treatment", "supports": "Stretching comes before surgery and works for 90 to 96% of people who feel ready. Counseling and peer groups." },
      { "cite": "American College of Obstetricians and Gynecologists (2019, reaffirmed 2025). Committee Opinion No. 779: Management of Acute Obstructive Uterovaginal Anomalies.", "url": "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2019/06/management-of-acute-obstructive-uterovaginal-anomalies", "supports": "A planned operation at a center that knows these differences gives the best result." },
      { "cite": "Isaacson EE et al. (2026). Success of Menstrual Suppression for Patients with Obstructive Müllerian Anomalies. J Pediatr Adolesc Gynecol.", "url": "https://pubmed.ncbi.nlm.nih.gov/41386366/", "supports": "Hormone medicine can stop periods and ease the pain before surgery." },
      { "cite": "Dayan D et al. (2024). Endometriosis Coinciding with Uterus Didelphys and Renal Agenesis. J Clin Med.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11727832/", "supports": "When one side is blocked, taking out the wall through the vagina is usually enough." },
      { "cite": "Selntigia A et al. (2024). Dysmorphic Uterus: More Questions than Answers. J Clin Med.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11312930/", "supports": "There is no strong evidence yet that an operation helps." },
      { "cite": "Cleveland Clinic. Uterus didelphys (2 Jul 2026).", "url": "https://my.clevelandclinic.org/health/diseases/23301-uterus-didelphys", "supports": "Most people need no treatment." },
      { "cite": "Cleveland Clinic. Unicornuate uterus (2 Jul 2026).", "url": "https://my.clevelandclinic.org/health/diseases/23302-unicornuate-uterus", "supports": "Usually no treatment. The small side can be taken out if it hurts." },
      { "cite": "Cleveland Clinic. Septate uterus (27 Aug 2025).", "url": "https://my.clevelandclinic.org/health/diseases/22809-septate-uterus", "supports": "It does not always need treatment, and how the wall is taken out." },
      { "cite": "Cleveland Clinic. Vaginal septum (9 Dec 2026).", "url": "https://my.clevelandclinic.org/health/diseases/24677-vaginal-septum", "supports": "Surgery takes out the wall. It may not be needed if it causes no trouble." },
      { "cite": "Cleveland Clinic. Treatment for Müllerian anomalies.", "url": "https://my.clevelandclinic.org/services/mullerian-anomaly-treatment", "supports": "Doctors may just keep an eye on it when there are no symptoms." },
      { "cite": "Boston Children's Hospital, Center for Young Women's Health. Period products (updated 11 Aug 2022).", "url": "https://youngwomenshealth.org/guides/period-products/", "supports": "If a tampon will not go in after several tries, see a doctor or nurse. Feeling tense, the angle or a very small opening can be the reason." },
      { "cite": "CDC (2024). US Medical Eligibility Criteria for Contraceptive Use, summary table.", "url": "https://www.cdc.gov/contraception/hcp/usmec/summary-contraceptive.html", "supports": "An IUD should not be used when the space inside the uterus has a different shape." },
      {
        "cite": "Dixit R et al. (2025). Mullerian anomalies: revisiting imaging and classification. Insights Imaging.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11832971/",
        "supports": "Describes each type, how common it is, what people notice, and how doctors find it. About 5.5% of women have one."
      },
      {
        "cite": "Tanitame K et al. (2021). Congenital anomalies causing hemato/hydrocolpos: imaging findings, treatments, and outcomes. Jpn J Radiol.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8338850/",
        "supports": "Blocked periods usually show up at puberty, can be mistaken for appendicitis or a urine infection, and usually turn out well with early treatment."
      },
      {
        "cite": "Kapczuk K et al. (2023). Endometriosis in Adolescents with Obstructive Anomalies of the Reproductive Tract. J Clin Med.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10003989/",
        "supports": "23 of 50 teens treated for a blocked reproductive tract (46%) also had endo."
      },
      {
        "cite": "Lee KH et al. (2019). Imperforate Hymen: A Comprehensive Systematic Review. J Clin Med.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6352236/",
        "supports": "Teens with belly pain, lower back pain or trouble peeing should be checked for a closed hymen."
      },
      {
        "cite": "Sophie Gibson ME et al. (2020). Where Have the Periods Gone? J Clin Res Pediatr Endocrinol.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7053439/",
        "supports": "A first period that has not come by 15, or within 3 years of breast growth starting, needs a check."
      }
    ],
    "whatIs": [
      {
        "cite": "Hirsch M et al. (2020). The Prevalence of Endometriosis in Adolescents with Pelvic Pain: A Systematic Review. J Pediatr Adolesc Gynecol.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32736134/",
        "supports": "Across 19 studies, 64% of teens with pelvic pain who had keyhole surgery had endometriosis."
      },
      {
        "cite": "Janssen EB et al. (2013). Prevalence of endometriosis diagnosed by laparoscopy in adolescents with dysmenorrhea or chronic pelvic pain: a systematic review. Hum Reprod Update.",
        "url": "https://doi.org/10.1093/humupd/dmt016",
        "supports": "Endometriosis was found in about 7 in 10 girls with painful periods who had surgery; the true figure may be lower."
      },
      { "cite": "RANZCOG (2025). Australian Living Evidence Guideline: Endometriosis.", "url": "https://ranzcog.edu.au/womens-health/endometriosis/", "supports": "When teens still have bad pain after the first treatments, the chance of finding endo at keyhole surgery is about half. It is lower in those who already take medicine to stop their periods." }
    ],
    "why": [
      { "cite": "World Health Organization (2025). Endometriosis fact sheet.", "url": "https://www.who.int/news-room/fact-sheets/detail/endometriosis", "supports": "On average it takes between 4 and 12 years to be diagnosed." },
      {
        "cite": "De Corte P et al. (2025). Time to Diagnose Endometriosis: Current Status, Challenges and Regional Characteristics. A Systematic Literature Review. BJOG.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11625652/",
        "supports": "Recent studies report diagnosis times of up to 12 years, mostly because of delays in care."
      },
      {
        "cite": "As-Sanie S et al. (2025). Endometriosis: A Review. JAMA.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13498397/",
        "supports": "Diagnosis takes 5 to 12 years on average, and most patients see 3 or more clinicians first."
      },
      { "cite": "Bergus KC et al. (2025). Characteristics and Preoperative Management of Adolescent Patients with Pathology-Confirmed Endometriosis: A Multi-Institutional Study. J Pediatr Adolesc Gynecol.", "url": "https://pubmed.ncbi.nlm.nih.gov/40318750/", "supports": "In 305 US teens with confirmed endo, 55% had missed school or activities because of period pain. Only 4.3% had the diagnosis before their first visit to a teen gynecologist." }
    ],
    "bathroom": [
      {
        "cite": "Chiaffarino F et al. (2021). Endometriosis and irritable bowel syndrome: a systematic review and meta-analysis. Arch Gynecol Obstet.",
        "url": "https://doi.org/10.1007/s00404-020-05797-8",
        "supports": "Endo and IBS share symptoms; women with endo were about 3 times more likely to have an IBS diagnosis."
      },
      {
        "cite": "Sherman AK, MacLachlan LS (2022). A Review of Urinary Tract Endometriosis. Curr Urol Rep.",
        "url": "https://doi.org/10.1007/s11934-022-01107-8",
        "supports": "Bladder endo is easily misdiagnosed because it looks like recurrent UTIs or bladder pain conditions."
      }
    ],
    "deep": [
      {
        "cite": "Chapron C et al. (2003). Anatomical distribution of deeply infiltrating endometriosis. Hum Reprod.",
        "url": "https://doi.org/10.1093/humrep/deg009",
        "supports": "Deep endo was found on the ligaments behind the uterus, the vagina and rectum area, the bowel and the bladder."
      },
      {
        "cite": "Martire FG et al. (2024). Deep Infiltrating Endometriosis in Adolescence. J Clin Med.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10816815/",
        "supports": "Deep endo happens in teens too and is often missed because it is hard to see early on ultrasound."
      }
    ],
    "adhesions": [
      {
        "cite": "Macpherson B et al. (2026). Endometriosis-related peritoneal adhesion formation. Hum Reprod Update.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13731758/",
        "supports": "Endo is strongly linked to adhesions, which add to pelvic pain and infertility."
      }
    ],
    "pelvicfloor": [
      {
        "cite": "Fraga MV et al. (2021). Pelvic floor muscle dysfunctions in women with deep infiltrative endometriosis. Int J Clin Pract.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33973308/",
        "supports": "Women with deep endo had tighter pelvic floor muscles that relaxed less well, and this was linked to pain."
      }
    ],
    "joints": [
      {
        "cite": "Silva de Barros A et al. (2024). Musculoskeletal evaluation of the lower pelvic complex in women with endometriosis. Eur J Obstet Gynecol Reprod Biol.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38959628/",
        "supports": "Women with endo had more lower back and pelvic muscle and joint problems than women without it (small study)."
      },
      {
        "cite": "Rahmioglu N et al. (2023). The genetic basis of endometriosis and comorbidity with other pain and inflammatory conditions. Nat Genet.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10042257/",
        "supports": "Endo shares genetic risk with other pain conditions, including back pain, pain in many places, and osteoarthritis."
      }
    ],
    "adeno": [
      {
        "cite": "Martire FG et al. (2024). Adenomyosis and Adolescence: A Challenging Diagnosis and Complex Management. Diagnostics.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11544982/",
        "supports": "Adenomyosis can start in the teen years, causes painful and heavy periods, and often comes with endo."
      },
      {
        "cite": "Exacoustos C et al. (2022). Ultrasound Findings of Adenomyosis in Adolescents. J Minim Invasive Gynecol.",
        "url": "https://doi.org/10.1016/j.jmig.2021.08.023",
        "supports": "Among 43 teens with adenomyosis, most had painful periods and 44% also had endo."
      }
    ],
    "didelphys": [
      {
        "cite": "Kapczuk K et al. (2023). Endometriosis in Adolescents with Obstructive Anomalies of the Reproductive Tract. J Clin Med.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10003989/",
        "supports": "Almost half of teens who had surgery for a blocked reproductive tract also had endo."
      },
      {
        "cite": "Dayan D et al. (2024). Endometriosis Coinciding with Uterus Didelphys and Renal Agenesis: A Literature Review. J Clin Med.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11727832/",
        "supports": "In 563 cases, the main symptoms were painful periods and belly pain, and endo risk was higher."
      }
    ],
    "bleeding": [
      {
        "cite": "ACOG Committee Opinion No. 785 (2019). Screening and Management of Bleeding Disorders in Adolescents With Heavy Menstrual Bleeding. Obstet Gynecol.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31441825/",
        "supports": "Teens with heavy bleeding should be checked for anemia, hormone problems and bleeding disorders."
      },
      {
        "cite": "Hall EM et al. (2024). Systematic review and meta-analysis of the etiology of heavy menstrual bleeding in 2,770 adolescent females. BMC Womens Health.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10880246/",
        "supports": "Heavy bleeding in teens has several possible causes, so a doctor needs to look into it."
      },
      { "cite": "Centers for Disease Control and Prevention (US). About Heavy Menstrual Bleeding.", "url": "https://www.cdc.gov/female-blood-disorders/about/heavy-menstrual-bleeding.html", "supports": "Bleeding is too heavy if you need a new pad or tampon in less than 2 hours, pass clots the size of a quarter or larger, or bleed for more than 7 days." },
      { "cite": "Cleveland Clinic. Menorrhagia, heavy menstrual bleeding (1 Jul 2024).", "url": "https://my.clevelandclinic.org/health/diseases/17734-menorrhagia-heavy-menstrual-bleeding", "supports": "Soaking a pad or tampon every hour for more than 2 hours in a row is a sign of heavy bleeding. Soaking 2 or more an hour for 2 to 3 hours means see a doctor or go to the emergency room." }
    ],
    "shoulder": [
      {
        "cite": "Piccus R et al. (2021). Diagnosis and treatment of diaphragmatic endometriosis: results of an international patient survey. Eur J Obstet Gynecol Reprod Biol.",
        "url": "https://doi.org/10.1016/j.ejogrb.2021.03.003",
        "supports": "Over half of patients with diaphragm endo had shoulder pain. Half of them waited 2 years or more to find out. The authors say patients and doctors did not know enough about it."
      },
      { "cite": "Nezhat C et al. (2024). Thoracic Endometriosis Syndrome: A Comprehensive Review. J Clin Med.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11678721/", "supports": "Endo on the diaphragm can irritate the phrenic nerve, and the pain is then felt near the shoulder or neck." },
      {
        "cite": "Lukac S et al. (2022). Extragenital Endometriosis in the Differential Diagnosis of Non-Gynecological Diseases. Dtsch Arztebl Int.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9472266/",
        "supports": "The diaphragm is the most common place for endo in the chest area and can cause period-linked shoulder pain."
      }
    ],
    "imaging": [
      {
        "cite": "Becker CM et al. (2022). ESHRE guideline: endometriosis. Hum Reprod Open.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8951218/",
        "supports": "A normal ultrasound or MRI does not rule out endometriosis."
      },
      {
        "cite": "As-Sanie S et al. (2025). Endometriosis: A Review. JAMA.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13498397/",
        "supports": "Normal exams and normal scans do not rule out endometriosis."
      }
    ],
    "stigma": [
      {
        "cite": "Davenport S et al. (2023). Barriers to a Timely Diagnosis of Endometriosis: A Qualitative Systematic Review. Obstet Gynecol.",
        "url": "https://doi.org/10.1097/AOG.0000000000005255",
        "supports": "Stigma, treating period pain as normal, and doctors' attitudes all delay diagnosis."
      },
      {
        "cite": "Meagher S et al. (2026). The help-seeking experiences of adolescents and youth with endometriosis: a systematic review. BMC Womens Health.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13393719/",
        "supports": "Young people found it hard to tell normal from abnormal periods and expected to be brushed off."
      }
    ],
    "fertility": [
      {
        "cite": "Moradi Y et al. (2021). A systematic review on the prevalence of endometriosis in women. Indian J Med Res.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9131783/",
        "supports": "About 3 in 10 women with infertility had endometriosis."
      },
      {
        "cite": "Meuleman C et al. (2009). High prevalence of endometriosis in infertile women with normal ovulation and normospermic partners. Fertil Steril.",
        "url": "https://doi.org/10.1016/j.fertnstert.2008.04.056",
        "supports": "Almost half of women with unexplained infertility had endometriosis."
      }
    ],
    "chronicpain": [
      {
        "cite": "Gallagher JS et al. (2018). The Impact of Endometriosis on Quality of Life in Adolescents. J Adolesc Health.",
        "url": "https://doi.org/10.1016/j.jadohealth.2018.06.027",
        "supports": "Young people with endo had worse physical and mental quality of life, and longer delays went with worse scores."
      },
      {
        "cite": "DiVasta AD et al. (2018). Spectrum of symptoms in women diagnosed with endometriosis during adolescence vs adulthood. Am J Obstet Gynecol.",
        "url": "https://doi.org/10.1016/j.ajog.2017.12.007",
        "supports": "Pain got in the way of school, daily life, exercise and sleep for teens as much as adults."
      }
    ],
    "mental": [
      {
        "cite": "van Barneveld E et al. (2022). Depression, Anxiety, and Correlating Factors in Endometriosis: A Systematic Review and Meta-Analysis. J Womens Health.",
        "url": "https://doi.org/10.1089/jwh.2021.0021",
        "supports": "People with endo had more depression and anxiety than people without it, linked to chronic pain."
      },
      {
        "cite": "Delanerolle G et al. (2021). A systematic review and meta-analysis of the Endometriosis and Mental-Health Sequelae; The ELEMI Project. Womens Health.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8182632/",
        "supports": "Anxiety and depression were the most common mental health effects reported in endometriosis."
      }
    ],
    "treatment": [
      {
        "cite": "NICE (UK). Endometriosis: diagnosis and management, guideline NG73 (updated 11 Nov 2024).",
        "url": "https://www.nice.org.uk/guidance/ng73/chapter/recommendations",
        "supports": "Treatment should follow the person's symptoms, wishes and priorities."
      },
      {
        "cite": "RANZCOG (2025). Australian Living Evidence Guideline: Endometriosis.",
        "url": "https://ranzcog.edu.au/womens-health/endometriosis/",
        "supports": "All the hormone options can be used in young people. If the first one does not help or has side effects, another one should be tried."
      },
      {
        "cite": "Ebert AD et al. (2017). Dienogest 2 mg Daily in the Treatment of Adolescents with Clinically Suspected Endometriosis (VISADO). J Pediatr Adolesc Gynecol.",
        "url": "https://doi.org/10.1016/j.jpag.2017.01.014",
        "supports": "Dienogest greatly reduced pain in girls aged 12 to 17 over a year, with a small drop in bone density that partly recovered."
      },
      {
        "cite": "Becker CM et al. (2022). ESHRE guideline: endometriosis. Hum Reprod Open.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8951218/",
        "supports": "For teens, hormonal contraceptives or progestogens are first-line hormone treatments."
      }
    ]
  },

  welcome: {
    heading: "Is my period pain normal?",
    lines: [
      "Period pain that stops your life is not something you have to just put up with.",
      "The quiz takes about 3 minutes. It is private: no sign-up, and nothing you tap is saved."
    ],
    who: "A free guide to endometriosis and other period problems. It is written for ages 14 to 18, and anyone can use it.",
    agePrompt: "Pick your age so the words fit you:",
    ages: [
      { id: "younger", label: "I'm 11 to 13" },
      { id: "older", label: "I'm 14 to 18" }
    ],
    topicsBtn: "See all topics",
    start: "Start",
    perks: ["3-minute quiz", "Nothing is saved", "Medical pictures"],
    topicsSkip: "Skip the quiz and see all topics",
    topicsFirst: "Pick your age first.",
    topicsNote: "Short pages with medical pictures. You can skip the quiz."
  },

  checklist: {
    heading: "Quiz: should I get this checked?",
    stepName: "Quiz",
    intro: "Answer one question at a time. This is not a medical test. It looks for signs of endometriosis and PMOS (PCOS) that are worth showing a doctor. Other things can cause them too. Only a doctor can tell you which.",
    answers: [
      { id: "yes", label: "Yes" },
      { id: "some", label: "Sometimes" },
      { id: "no", label: "No" }
    ],
    doneHeading: "All done!",
    doneText: "Tap Next to see your results.",
    redo: "Change my answers",
    items: [
      { id: "miss", strong: true, text: "My period pain makes me miss school, sports or plans.", card: "Period pain makes me miss school, sports or plans" },
      { id: "meds", strong: true, text: "Painkillers from the store do not really help.", card: "Over-the-counter painkillers do not relieve the pain" },
      { id: "sick", strong: true, text: "The pain is so bad I feel sick or throw up.", card: "Pain bad enough to cause nausea or vomiting" },
      { id: "faint", strong: true, text: "I faint or feel like I might faint during my period.", card: "Fainting or nearly fainting during periods" },
      { id: "between", strong: true, text: "I have pain in my lower belly or back even when I am not on my period.", card: "Pelvic or lower back pain between periods" },
      { id: "heavy", text: "My periods are very heavy.", card: "Very heavy periods" },
      { id: "bathroom", strong: true, text: "It hurts to pee or poop, especially around my period.", card: "Pain when peeing or pooping, especially around my period" },
      { id: "uti", text: "I keep being told I have a UTI or stomach problem, but treatment does not fix it or tests come back clear.", card: "Repeated UTI or stomach diagnoses that treatment does not fix, or clear tests" },
      { id: "long", strong: true, text: "My bleeding lasts much longer than a week, or it does not stop.", card: "Bleeding that lasts much longer than a week or does not stop" },
      { id: "family", text: "Someone in my family has endometriosis.", unsure: "I don't know", card: "Family history of endometriosis" },
      { id: "gap", pmos: true, text: "My periods are often more than 6 weeks apart, or I have gone more than 3 months without one.", card: "Periods often more than 6 weeks apart, or more than 3 months without one" },
      { id: "hair", pmos: true, text: "I get thick, dark hair on my face, chest, belly or back.", card: "Thick, dark hair on the face, chest, belly or back" },
      { id: "acne", pmos: true, text: "I have bad acne, or acne that does not get better with creams.", card: "Bad acne, or acne that creams do not help" }
    ]
  },

  where: {
    heading: "Where does it hurt?",
    intro: "Tap every place. This goes on your card so you can show a doctor exactly where.",
    places: [
      "Lower belly", "Lower back", "Bottom / rectum", "When I pee",
      "When I poop", "Hips or legs", "Shoulder", "Chest"
    ]
  },

  // No number and no risk level (BRIEF section 7). Rules are in resultOf() in index.html.
  result: {
    check: { heading: "This is worth getting checked.", text: "Please talk to a doctor about this, even if you only said yes to one thing. The quiz cannot tell you what is causing it, but a doctor can help find out. Soon we will make a card you can show them." },
    few: { heading: "This is worth telling someone about.", text: "Mention it to a parent, school nurse or doctor. Take the quiz again if it gets worse, happens more often or gets in the way of your life." },
    none: { heading: "None of the signs on this quiz.", text: "Mild cramps that get better with painkillers are common. If things change, come back and take the quiz again." },
    urgentLink: "Is it very bad right now? See when to get help right away",
    bleed: "Bleeding that lasts much longer than a week, or does not stop, should be checked by a doctor soon, even if it is your only sign.",
    faint: "Fainting should be checked by a doctor soon, even if it is your only sign. If you faint again, or feel like you might right now, get help right away.",
    first: "Tell the doctor this first",
    also: "Also mention",
    noticed: "What you noticed",
    sometimes: "sometimes",
    pain: { heading: "Pain and bleeding", text: "These can point to endometriosis. Other things can cause them too." },
    pmos: {
      heading: "Period gaps, hair and skin",
      gapText: "Long gaps between periods should be checked. PMOS (PCOS) can cause them. So can stress, not eating enough, a thyroid problem or pregnancy. Gaps are common in the first year of periods, so tell the doctor when yours started.",
      bothText: "Together, these can be signs of PMOS (PCOS), a common hormone condition. Ask a doctor about it.",
      singleText: "Some hair and some acne are part of growing up. Tell a doctor if it bothers you or does not get better.",
      link: "Read about PMOS"
    },
    how: {
      heading: "How we worked this out",
      lines: [
        "Some signs count more than others. The ones that count most are pain that makes you miss things, pain that makes you feel sick, fainting, pain that painkillers do not help, pain between periods, pain when you pee or poop, and bleeding that lasts much longer than a week.",
        "One yes to any of those is enough for the quiz to say get checked. A sometimes counts for half, so two of them are enough.",
        "The UK guideline for doctors also says one sign is enough to think of endo, even if you are under 18. Its list includes period pain that gets in the way of daily life, pelvic pain that does not go away, and pain when you pee or poop around your period.",
        "Very heavy periods, a UTI or stomach problem that treatment does not fix, and endometriosis in the family count for half as much. Two yes answers together are enough. If you do not know about your family, that does not count as a sign.",
        "For PMOS, long gaps between periods are enough alone. Hair and acne are enough when you have both.",
        "We wrote these rules from health advice and studies. Nobody has tested them as a medical test."
      ]
    },
    caveat: "This quiz cannot diagnose anything. If it finds few signs or none, that does not rule out endometriosis or PMOS. If something worries you, see a doctor anyway."
  },

  whatIs: {
    heading: "What is endometriosis?",
    younger: [
      "Inside the uterus there is a lining that leaves your body during your period.",
      "With endometriosis, tissue like that lining grows in other places inside your body, where it should not be.",
      "It can cause a lot of pain, and it can start from your very first period."
    ],
    older: [
      "Endometriosis (endo) is when tissue similar to the lining of the uterus grows outside the uterus.",
      "It causes inflammation and pain, and it can start from your first period.",
      "It affects about 1 in 10 women and girls of reproductive age.",
      "When teens with bad pelvic pain have keyhole surgery, doctors find endometriosis in about half to 2 in 3 of them."
    ],
    diagram: {
      img: "areas",
      alt: "Drawing of a uterus in the middle with a tube and an ovary on each side. Small dark pink spots of endometriosis are on the uterus and ovaries. Purple strings, called adhesions, stretch between the parts.",
      younger: "The same parts with endo. The dark pink spots are endo.",
      older: "The same parts with endo. The dark pink spots are endo, and the purple strings are adhesions.",
      credit: "Alimi Y et al. (2018), Cureus, drawn by David Fisher, CC BY 3.0",
      creditUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6257623/"
    },
    source: "WHO endometriosis fact sheet, 2025"
  },

  // What endo looks like, ages 14 to 18.
  // Facts were checked against sources.endoPics on 30 Nov 2026. Pictures are in
  // site/img/endo/, made by tools/make_endo.py. Surgery photos stay behind a tap.
  // A typical uterus, shown before the pictures of endo, adenomyosis and fibroids.
  typical: {
    img: "endo/typical", ratio: "1200/869",
    alt: "Drawing of a typical uterus from the front, cut open to show the inside. A tube and an ovary are on each side, with the cervix and vagina below. Labels name each part.",
    cap: "A typical uterus, with a tube and an ovary on each side.",
    short: "Blausen.com staff (2014), Medical gallery of Blausen Medical, CC BY 3.0, cropped",
    url: "https://commons.wikimedia.org/wiki/File:Blausen_0399_FemaleReproSystem_01.png"
  },
  // How your body works: the first topic page.
  // Facts were checked against sources.body on 22 Dec 2026. Pictures are in site/img/body/, made by
  // tools/make_body.py. The birth differences reuse names and drawings from C.born by id.
  body: {
    link: "How your body works",
    heading: "How your body works",
    intro: [
      "What is inside, what each part does, and how a period happens.",
      "Start here if you are new. The other pages are easier after this one."
    ],
    place: {
      heading: "Where it is",
      pic: { img: "body/where", ratio: "510/590", size: "small", alt: "Outline of a body from the shoulders to the thighs. The uterus, tubes, ovaries and vagina are drawn low in the belly.", cap: "Low in your belly, between your hips." }
    },
    parts: {
      heading: "Each part and what it does",
      list: [
        { name: "Ovaries", line: "Two small organs, one on each side. They store your eggs. They also make hormones, like estrogen and progesterone." },
        { name: "Tubes", line: "Two thin tubes. They carry an egg from an ovary to the uterus. Doctors call them uterine tubes or fallopian tubes." },
        { name: "Uterus", line: "A hollow muscle, about as big as your fist. A pregnancy grows here. Some people say womb." },
        { name: "Lining", line: "The inside layer of the uterus. It gets thicker during the month and leaves as your period. Doctors call it the endometrium." },
        { name: "Cervix", line: "The bottom part of the uterus. It has a small opening that period blood passes through." },
        { name: "Vagina", line: "The passage from the cervix to the outside of your body. Period blood leaves this way." },
        { name: "Vulva", line: "The part on the outside. It has the lips, the clitoris and the openings. Pee comes out of its own small opening there." }
      ]
    },
    beside: {
      heading: "What is next to it",
      pic: { img: "endo/side", ratio: "2195/1682", alt: "Side view drawing of the pelvis with labels, including the uterus, cervix, vagina, bladder, rectum and ovary.", cap: "A typical body from the side. The front is on the left." },
      lines: [
        "The bladder is in front of the uterus. The rectum, the last part of your bowel, is behind it.",
        "These parts share nerve routes, so period pain can feel like bladder or gut pain."
      ]
    },
    month: {
      heading: "How a period happens",
      intro: [
        "This happens again and again. Doctors call it the menstrual cycle.",
        "Day 1 is the first day of your period."
      ],
      steps: [
        {
          name: "Your period",
          pics: [{ img: "body/lining-1", ratio: "890/1300", size: "small", alt: "Drawing of the lining of the uterus on days 1 to 7. It starts thick and gets thinner each day, with dark red blood along the top.", cap: "The lining on days 1 to 7. Dark red is blood." }],
          lines: [
            "The lining comes away. Blood and lining leave through the cervix and the vagina.",
            "The uterus squeezes to push the lining out. You can feel that as cramps.",
            "A period usually lasts 2 to 7 days."
          ]
        },
        {
          name: "An egg grows",
          pics: [{ img: "body/follicles", ratio: "1022/424", alt: "Four drawings of one follicle getting bigger, with a small round egg inside.", cap: "One follicle growing. The egg is the small orange circle inside." }],
          lines: [
            "Your ovaries have thousands of tiny sacs called follicles. They hold the eggs.",
            "Each month a few start to grow. Usually only one lets its egg go.",
            "At the same time, the lining starts to get thick again."
          ]
        },
        {
          name: "The egg comes out",
          pics: [
            { img: "body/egg-out", ratio: "450/410", alt: "Drawing of a follicle that has opened on one side. The egg is outside it.", cap: "The follicle opens and lets the egg go." },
            { img: "body/tube", ratio: "300/262", alt: "Drawing of one ovary with the uterine tube curving over it and running to the uterus.", cap: "The tube curves over the ovary and leads to the uterus." }
          ],
          lines: [
            "This is called ovulation. It usually happens 10 to 16 days before your next period.",
            "The egg goes into the tube and moves toward the uterus."
          ]
        },
        {
          name: "The lining gets ready",
          pics: [
            { img: "body/after", ratio: "1000/378", alt: "Two drawings of the empty follicle, now yellow. The second one is smaller.", cap: "The empty follicle turns yellow, then shrinks." },
            { img: "body/lining-2", ratio: "1520/1300", alt: "Drawing of the lining of the uterus on days 17 to 28. It is thick.", cap: "The lining on days 17 to 28." }
          ],
          lines: [
            "The empty follicle makes progesterone. This hormone gets the lining ready for a pregnancy.",
            "If there is no pregnancy, estrogen and progesterone fall. The lining comes away, and it is day 1 again."
          ]
        }
      ],
      all: { img: "body/month", ratio: "3540/1690", alt: "Drawing of the lining of the uterus over 28 days. It comes away on days 1 to 7, grows back, and is thickest near day 28. Ovulation is marked near day 14.", cap: "The whole month. Menstruation is another word for your period." },
      note: "These drawings show 28 days. Yours can be shorter or longer and still be healthy."
    },
    usual: {
      heading: "What is usual",
      lines: [
        "In the first year, periods can come at very different times.",
        "From 1 to 3 years after your first period, 21 to 45 days from the start of one period to the start of the next is usual.",
        "In some months no egg comes out, mostly in the first years. That can make your periods irregular.",
        "Most people lose about 1 to 5 tablespoons of blood in one whole period.",
        "Some cramping is common. Pain that keeps you from school, sleep or things you enjoy should be checked."
      ]
    },
    endo: {
      heading: "Where endo fits in",
      lines: [
        "In endo, tissue similar to the lining grows outside the uterus.",
        "It can cause inflammation and pain."
      ]
    },
    two: {
      heading: "If you have two uteruses",
      med: "Uterus didelphys",
      intro: "Some people are born with two uteruses. Here is what is different.",
      typicalCap: "Typical: one uterus",
      twoCap: "Two uteruses, with a wall down the vagina",
      twoAlt: "Drawing of two separate uteruses side by side, each with its own cervix, and a wall down the middle of the vagina.",
      lines: [
        "Each uterus has its own lining, tube and ovary. Each one usually has its own cervix.",
        "Both usually have their period at the same time.",
        "There is often a wall down the vagina too. A tampon sits on one side of it, so you can still leak.",
        "If one side is blocked, you still bleed from the other side. The trapped blood can hurt a lot."
      ]
    },
    shapes: {
      heading: "Other differences you can be born with",
      intro: [
        "About 5 or 6 in every 100 women have a uterus or vagina that formed differently.",
        "Your ovaries form separately, so they are usually not affected."
      ],
      hint: "Tap one to see more.",
      groups: [
        {
          heading: "Blood can usually come out",
          items: [
            { id: "septate", line: "One uterus with a wall inside. You may not notice anything." },
            { id: "bicornuate", line: "The top has a dip, like a heart. Some people have pain on one side every month." },
            { id: "unicornuate", line: "One side grew and the other is small or missing. A small side can trap blood and hurt every month." },
            { id: "longitudinal", line: "Two passages, side by side. A tampon can leak because it only fills one." },
            { id: "dysmorphic", line: "The space inside is narrow or small. Doctors find it on a scan." }
          ]
        },
        {
          heading: "Blood gets trapped",
          items: [
            { id: "hymen", line: "The period happens inside, but the opening of the vagina is closed." },
            { id: "transverse", img: "born/blocked-transverse", line: "The period happens inside, but a wall holds the blood back." },
            { id: "cervix", line: "The blood cannot leave the uterus, so it builds up and hurts." }
          ],
          note: "Tell a doctor if your belly hurts every month but no period comes.",
          urgent: "If you cannot pee, or the pain is sudden and very bad, get help right away."
        },
        {
          heading: "No period comes",
          items: [
            { id: "agenesis", line: "The uterus did not form, or only small parts did. The rest of the body usually grows as expected." }
          ]
        }
      ]
    },
    todo: {
      heading: "What you can do",
      items: [
        "Learn the names. They help you say where it hurts.",
        "Write down the first day of each period.",
        "Show a doctor one of these drawings and point to where it hurts."
      ]
    },
    credit: "Body, front and side drawings: Blausen.com staff (2014), Medical gallery of Blausen Medical, CC BY 3.0, some cropped. Month drawings: Speck-Made, Wikimedia Commons, CC BY-SA 3.0, cropped. Birth difference drawings: Dixit R et al. (2025), Insights into Imaging, and Tanitame K et al. (2021), Japanese Journal of Radiology, CC BY 4.0, cropped.",
    creditLinks: [
      { label: "Front drawing", url: "https://commons.wikimedia.org/wiki/File:Blausen_0399_FemaleReproSystem_01.png" },
      { label: "Side drawing", url: "https://commons.wikimedia.org/wiki/File:Blausen_0400_FemaleReproSystem_02b.png" },
      { label: "Month drawings", url: "https://commons.wikimedia.org/wiki/File:MenstrualCycle_en.svg" },
      { label: "Dixit 2025", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11832971/" },
      { label: "Tanitame 2021", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8338850/" },
      { label: "CC BY 3.0", url: "https://creativecommons.org/licenses/by/3.0/" },
      { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
      { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" }
    ]
  },
  endoPics: {
    link: "What endo looks like",
    heading: "What endo looks like",
    intro: [
      "Endo does not look the same in everyone.",
      "Doctors talk about four main kinds. Some people have more than one."
    ],
    organs: { img: "organs", alt: "Drawing of endometriosis patches on the ovaries, tubes, uterus and bowel.", cap: "Endo patches on the ovaries, tubes, uterus and bowel" },
    zoomHint: "Tap the picture to make it bigger.",
    zoomClose: "Close",
    photosShow: "Tap to see real surgery photos",
    photosNote: "These are real photos from inside the body during surgery. You do not have to look. Thin colored lines were drawn by the researchers to show the endo.",
    noPic: "No picture yet",
    kindsHeading: "The four kinds",
    kinds: [
      { name: "On the surface", med: "Superficial peritoneal endometriosis",
        lines: ["Small spots on the thin lining inside your belly. The lining is called the peritoneum.", "The spots can be clear, red, black or white.", "This is the kind found most often in teens.", "Scans often miss it."],
        photos: [
          { cap: "On the lining of the belly", imgs: ["surg-peritoneum-1", "surg-peritoneum-2", "surg-peritoneum-3", "surg-peritoneum-4"] },
          { cap: "On the outside of the uterus", imgs: ["surg-uterus-1", "surg-uterus-2", "surg-uterus-3", "surg-uterus-4"] }
        ] },
      { name: "On the ovary", med: "Ovarian endometriosis (endometrioma)",
        lines: ["An endometrioma is a cyst in the ovary filled with old, dark blood.", "People also call it a chocolate cyst because of the color.", "An ultrasound often shows it."],
        photos: [ { cap: "Endo on the ovary", imgs: ["surg-ovary-1", "surg-ovary-2", "surg-ovary-3", "surg-ovary-4"] } ] },
      { name: "Deep endo", med: "Deep endometriosis",
        lines: ["It grows into the tissue under the surface.", "It can be behind the uterus, or on the bowel, the bladder or the vagina."],
        photos: [ { cap: "Deep endo", imgs: ["surg-deep-1", "surg-deep-2", "surg-deep-3", "surg-deep-4"] } ] },
      { name: "Outside the pelvis", med: "Extrapelvic endometriosis",
        lines: ["It can grow far from the uterus, like on the diaphragm, in the chest or in the belly wall.", "Symptoms show up in that place and often get worse around your period."],
        pic: { img: "endo/typical-diaphragm", ratio: "1085/520", alt: "Drawing of typical lungs with the diaphragm, a wide dome of muscle, under them. Labels name the right lung, the alveoli and the diaphragm.", cap: "A typical diaphragm. It is the muscle under your lungs that helps you breathe." },
        note: "These are real photos from inside the body during surgery. You do not have to look. In the first photo, the endo is the small dark spots. In the second, it is inside the yellow circle.",
        photos: [{ dir: "explore", ratio: "370/240", cap: "On the diaphragm", imgs: ["diaphragm-cam-1", "diaphragm-cam-2"], alts: ["Surgery photo of small dark spots of endo on the right side of the diaphragm, above the liver.", "Surgery photo of the left side of the diaphragm. A yellow circle marks a spot of endo."] }] }
    ],
    adhesions: {
      heading: "Adhesions", img: "adhesions",
      alt: "Drawing of the belly from the front with pale bands between loops of bowel, and spots of endometriosis near the uterus and ovaries.",
      lines: ["Adhesions are bands that join parts that should move freely.", "Endo can cause them even if you have never had surgery.", "They can cause pain."]
    },
    where: {
      heading: "Where it can be in teens", img: "side",
      alt: "Side view drawing of the pelvis with labels for the ovary, uterus, bladder, vagina, rectum, and the pouches in front of and behind the uterus.",
      intro: "In one study, 90 teens with endo had keyhole surgery. Doctors found it:",
      list: [
        { place: "On the ligaments behind the uterus", n: "84 in 100" },
        { place: "In the pouch between the uterus and the rectum", n: "67 in 100" },
        { place: "Next to the ovaries", n: "39 in 100" },
        { place: "In the fold between the bladder and the uterus", n: "27 in 100" }
      ],
      note: "On the picture, these are the rectouterine pouch, the ovary and the vesicouterine pouch. The ligaments are not drawn. This picture shows a typical body with no endo."
    },
    know: {
      heading: "Good to know",
      lines: [
        "In the same study, clear spots were the most common, and they were the ones linked to pain. They are easy to miss.",
        "The amount of endo does not tell you how much pain someone has.",
        "A scan can look normal even when you have endo."
      ]
    },
    // What doctors can do. The lines are from the ESHRE 2022 teen recommendations, Sachedina and Todd 2020, and, for risks,
    // the NHS and the US drug labels (see sources.endoPics). No doses. "cards" are the treatment cards (see "ways" above painPage).
    treat: {
      heading: "What doctors can do",
      lines: [
        "Endo is a long-term condition. There is no cure yet, but treatment can ease the pain.",
        "Treatment can start based on your symptoms. You do not need surgery first.",
        "Support for your feelings and for school is part of treatment too."
      ],
      cards: [
        { name: "Pain medicines", med: "Ibuprofen, naproxen", side: "pain:",
          how: "They lower prostaglandins, which make the uterus squeeze and hurt.",
          help: "They help some people, but studies have not shown yet how well they work for endo. Doctors often use them together with hormone medicines.",
          watch: "They can upset your stomach or make it bleed. The Period pain page has the safety rules." },
        { name: "Hormone medicines", med: "The pill, patch, ring, progestin-only pill, shot or hormonal IUD", side: "bc:",
          how: "Endo needs estrogen to grow. Most of these medicines quiet the ovaries, so your periods get lighter or stop and the endo is less active.",
          help: "They are the main treatment, and the one doctors start with in teens. In studies, they eased the pain for about 2 in 3 women.",
          watch: ["Bleeding between periods is common at first.", "If your mood drops, tell someone and call the doctor.", "Kinds with estrogen can, in rare cases, cause a blood clot. Tell the doctor first if you have had one, if you smoke, or if you get migraines that change your sight. Other kinds have no estrogen.", "Get help right away for a swollen, painful leg, chest pain or trouble breathing.", "The shot can make bones thinner, so ask about that before you choose it."],
          day: "It can take 2 to 3 months to work. Go back if it has not helped by then, or sooner if you feel worse. Pain can come back after you stop. In studies, that happened to about 3 in 10 women within a year." },
        { name: "Stronger hormone medicines", med: "GnRH medicines",
          how: "They bring estrogen down very low.",
          help: ["They are for when the first hormone medicines do not help.", "The European guideline says doctors can consider them for teens whose endo has been seen during surgery, after a talk with a specialist about the risks. Some experts say to wait until at least 16, because teens are still building bone."],
          watch: ["They can cause hot flashes, headaches, low mood and mood swings. With the shots, pain can get worse for a short time at first.", "They can also make bones thinner, and some of that bone may not come back. That is why teens use them for up to a year, with extra hormone to protect their bones.", "If your mood drops, tell someone and call the doctor right away. If you feel hopeless or think about hurting yourself, call or text 988 in the US.", "They are not birth control, and they could harm a growing baby. Ask what to use if you could get pregnant."],
          day: "One common kind is a shot every month or every 3 months." },
        { name: "Keyhole surgery", med: "Laparoscopy", side: "tests:",
          how: "You are asleep. A surgeon looks inside your belly through small cuts and takes out the endo that can be seen.",
          help: ["It is for pain that medicine does not help, and it should be done by a surgeon who knows endo well.", "In one small study, 8 in 10 women felt better 6 months after it, compared with 3 in 10 who had only a look inside."],
          watch: ["Serious problems are rare. They include damage to an organ like the bladder or to a blood vessel, blood clots, and a bad reaction to the medicine that puts you to sleep.", "Endo on the ovary, and surgery for it, can lower the number of eggs you have. Ask about this before an operation on your ovary, even if you are not thinking about children yet.", "Pain can come back after surgery, more often without hormone medicine afterwards."],
          day: "It can take up to 6 to 8 weeks to recover from the operation. Ask how much school and sport you will miss." },
        { name: "Exercise, physical therapy and talking therapy", med: "Next to medicine, not in place of it",
          how: "They can relax tight muscles, lower stress and help you cope with pain.",
          help: "They help some people feel better. Doctors do not know yet how much they lower endo pain itself." }
      ],
      more: "More on these:"
    },
    wait: { heading: "If you wait", lines: ["Endo does not always get worse. In a small study, some women had a look inside but no treatment. About 6 months later, the endo had grown in almost half of them, stayed the same in a third, and got better in the rest.", "Doctors do not know yet if early treatment stops endo from growing.", "They do know that pain can cost you school, sleep and sport, so you do not have to wait to ask for help."] },
    life: { heading: "School, sport and friends", lines: ["Pick one adult at school you can go to, like the nurse or a teacher you trust.", "Make a plan for bad days: where you can lie down, and who will send you the homework.", "Tell close friends what endo is, so they understand when you have to cancel.", "Keep moving in ways you like, and try to sleep 8 to 9 hours. Both can help with pain."] },
    todo: {
      heading: "What you can do",
      items: [
        "Keep track of your pain, so you can tell if a treatment helps.",
        "If a treatment is not helping, or the side effects bother you, go back. There are other options.",
        "Ask: \"What are my choices, and what side effects should I watch for?\"",
        "Do not stop a medicine on your own. Ask your doctor first."
      ]
    },
    credit: "Typical, organ, lung and side view drawings: Blausen.com staff (2014), Medical gallery of Blausen Medical, CC BY 3.0, cropped or with labels added by Arnold Reinhold. Diaphragm photos: Naem A et al. (2023), J Clin Med, CC BY 4.0, cropped. Adhesion drawing: Macpherson B et al. (2026), Human Reproduction Update, made in BioRender by E. Greaves, CC BY 4.0, cropped. Surgery photos: Leibetseder A et al. (2022), Multimedia Tools and Applications, CC BY 4.0, cropped.",
    creditLinks: [
      { label: "Blausen 1", url: "https://commons.wikimedia.org/wiki/File:Blausen_0349_Endometriosis.png" },
      { label: "Blausen 2", url: "https://commons.wikimedia.org/wiki/File:Blausen_0400_FemaleReproSystem_02b.png" },
      { label: "Blausen 3", url: "https://commons.wikimedia.org/wiki/File:Blausen_0399_FemaleReproSystem_01.png" },
      { label: "Blausen 4", url: "https://commons.wikimedia.org/wiki/File:Blausen_0770_RespiratorySystem_02.png" },
      { label: "Naem 2023", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10607902/" },
      { label: "Macpherson 2026", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13731758/" },
      { label: "Leibetseder 2022", url: "https://link.springer.com/article/10.1007/s11042-021-11730-1" },
      { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
      { label: "CC BY 3.0", url: "https://creativecommons.org/licenses/by/3.0/" }
    ]
  },

  // Patient quotes from published studies (checked word for word on 6 Dec 2026).
  story: {
    heading: "Told it was normal",
    intro: "Many people with endometriosis were told for years that their pain was normal. Here is what some of them said.",
    quotes: [
      { q: "Even at school, my periods were so heavy and so painful. But the school nurse said they were fine. So then, I thought it was normal too.", who: "Woman with endometriosis", ref: "Karavadra et al. 2025", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12232144/" },
      { q: "I genuinely thought heavy periods were normal because everyone else around you makes you feel that. You don’t even think to see a doctor when you are told your symptoms are just normal", who: "Woman with endometriosis", ref: "Karavadra et al. 2025", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12232144/" },
      { q: "You go to the doctor when you're younger and they just say oh, you know pain is normal with periods….", who: "Person with endometriosis", ref: "Pickup et al. 2025", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11914864/" },
      { q: "Take me seriously or educate yourself, but don’t dismiss it.", who: "Woman with endometriosis", ref: "Brauer et al. 2025", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12083814/" }
    ]
  },

  why: {
    heading: "Why does it take so long?",
    younger: [
      "Lots of people think bad period pain is normal, so girls are told to just deal with it.",
      "That can mean waiting years to find out what is wrong."
    ],
    older: [
      "On average it takes between 4 and 12 years to be diagnosed with endometriosis.",
      "A big reason is that period pain gets brushed off as normal, by other people and sometimes by us.",
      "In a US study of 305 teens with endo, more than half had missed school or activities because of period pain. Only about 4 in 100 had a diagnosis before they saw a gynecologist who treats teens.",
      "Knowing the signs early is how that wait gets shorter."
    ],
    source: "WHO endometriosis fact sheet, 2025, and Bergus et al. 2025"
  },

  cards: {
    heading: "In their own words",
    intro: "Each card starts with real quotes from people with endometriosis or period problems. Then it explains what it means and what you can do.",
    note: "The quotes come from published research studies, and on the two uteruses card from hospital patient stories. Names are not given. Some quotes were translated into English by the researchers.",
    older: [
      { src: "bathroom", title: "Bathroom pain", quotes: [
          { q: "the more full my bladder was the more painful it was on emptying and for a while afterwards.", who: "Woman with endometriosis", ref: "Drabble et al. 2021", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8339952/", pre: true },
          { q: "I then got investigated for all sorts, IBS, cysts etc by the GP…I thought I was going mad", who: "Woman with endometriosis", ref: "Karavadra et al. 2025", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12232144/" }
        ], means: "Endo causes inflammation, and it can grow on or near your bladder and bowel, so the pain can look like something else.", todo: "If you keep getting treated for a UTI or stomach issue and it keeps coming back, or your tests come back clear, ask your doctor about endometriosis." },
      { src: "deep", title: "Not just the uterus", quotes: [
          { q: "No one can say whether the lesion in my bowel will shrink or whether I will need surgery. That uncertainty tires me more than the pain.", who: "Woman with endometriosis", ref: "Aktaş Demir and Ölmez Yalazı 2026", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13764372/" },
          { q: "I can feel my ovaries and it feels as if someone’s got a pair of pliers that you would separate electric wires with.", who: "Woman with endometriosis", ref: "Drabble et al. 2021", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8339952/" }
        ], means: "Sometimes it grows deep into the tissue around it. Doctors call this deep endometriosis.", todo: "If your pain is in your back, your bottom, or when you go to the bathroom, say exactly where it hurts. That information helps your doctor." },
      { src: "adhesions", title: "Adhesions", quotes: [
          { q: "my left ovary, that's where the majority of my pain is… I know that one is completely stuck to everything around it…", who: "Person with endometriosis", ref: "Pickup et al. 2025", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11914864/", pre: true },
          { q: "I have pretty consistent lower back pain on my right‐hand side, my surgeon thinks that that's because of my ovary being stuck.", who: "Person with endometriosis", ref: "Pickup et al. 2025", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11914864/" }
        ], means: "These are called adhesions. Inflamed tissue can join organs that should move freely, and that can cause pain.", todo: "Pain that is there even when you are not on your period is worth telling a doctor about." },
      { src: "pelvicfloor", title: "Pelvic floor", quotes: [
          { q: "Now that I’ve started seeing a physiotherapist, I’ve realised that chronic pain affects the whole body enormously.", who: "Person with endometriosis pain", ref: "Larsson et al. 2026", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13195239/" },
          { q: "I booked an appointment with a physiotherapist, but I only went once, because I felt she didn’t understand endometriosis pain at all.", who: "Person with endometriosis pain", ref: "Larsson et al. 2026", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13195239/" }
        ], means: "These are your pelvic floor muscles. After a lot of pain they can get tight and have trouble relaxing.", todo: "A pelvic floor physical therapist is a specialist who can help with this. You can ask your doctor about seeing one." },
      { src: "joints", title: "Pain in other places", quotes: [
          { q: "My pain starts from the middle of my stomach, then it spreads around my abdomen and my lower back and legs.", who: "Woman with endometriosis", ref: "Namazi et al. 2021", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8046092/" },
          { q: "I developed this horrible back pain along my lower back that is now persistent with me and particularly during periods.", who: "Woman with endometriosis", ref: "Drabble et al. 2021", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8339952/" }
        ], means: "Pain can spread beyond the pelvis, for example to the lower back, hips or legs. Doctors are still studying this.", todo: "Write down everywhere it hurts and when, even if it seems unrelated to your period." },
      { src: "adeno", title: "Adenomyosis", quotes: [
          { q: "my pain definitely started when I was a teenager, around fifteen or so, because my mother had to pick me up from school regularly back then, since it always got so bad for me that I couldn’t sit, stand, or lie down, and I would always end up vomiting.", who: "Person with adenomyosis", ref: "Weiss et al. 2026", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13573374/", pre: true },
          { q: "it’s awful not knowing what’s wrong with you. So, when I finally got a proper diagnosis for the first time, it was like, okay, now at least I have something to go on", who: "Person with adenomyosis", ref: "Weiss et al. 2026", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13573374/", pre: true }
        ], means: "It is a condition related to endo, where the tissue grows into the muscle wall of the uterus. Some people have both.", todo: "If your periods are very heavy as well as painful, tell your doctor about both." },
      { src: "didelphys", born: "didelphys", title: "Two uteruses", quotes: [
          { q: "I remember sitting in my math class and feeling the pain intensifying.", who: "Teen born with two uteruses, one side blocked", ref: "Yale Medicine patient story", url: "https://www.yalemedicine.org/news/mullerian-anomalies-ohvira" },
          { q: "It wasn’t until I was a young adult that my doctor determined I had two uteruses", who: "Woman born with two uteruses", ref: "St. Vincent Children's Hospital patient story", url: "https://www.hshs.org/st-vincent-childrens/patient-stories/bethany-s-story" }
        ], means: "It is called uterus didelphys. Bleeding can come from both sides. In some people one side is blocked, which can cause bad pain soon after periods start.", todo: "If your periods do not seem to work the way they are explained in class, a doctor can check with a scan." },
      { src: "bleeding", title: "Bleeding that won't stop", quotes: [
          { q: "Sometimes I was bleeding for 6–7 weeks in a row and then I wasn’t for 3 months, and then I was again for a day. I could not make any sense of it", who: "Woman with heavy periods", ref: "Oderkerk et al. 2024", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11295660/" },
          { q: "It’s the bleeding, the constant bleeding that is the most frustrating part because I have to be stocked up with pads, have a spare of everything because I just don’t know when it’s going to happen", who: "Woman with endometriosis", ref: "Moradi et al. 2014", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4287196/" }
        ], means: "Bleeding that lasts much longer than a usual period, or does not stop, is not normal and can have different causes.", todo: "Don't wait for it to stop on its own; see a doctor about it. If you soak a pad or tampon every hour for more than 2 hours in a row, or feel dizzy or faint, get help right away." },
      { src: "shoulder", title: "Shoulder pain", quotes: [
          { q: "I've talked to people online, and they've had it grow up into their lungs and all sorts of things.", who: "Woman with endometriosis, age 28", ref: "Senyel et al. 2026", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13548267/", pre: true }
        ], means: "The diaphragm is the muscle under your lungs. Its nerve, the phrenic nerve, connects to your shoulder, so the pain shows up there, often around your period. It can take years to find, because many patients and doctors do not know about it.", todo: "If your shoulder or chest hurts around your period, tell your doctor it follows your cycle. If you have chest pain or trouble breathing, get help right away." },
      { src: "imaging", title: "Normal tests", quotes: [
          { q: "Just because I'd had ultrasounds and MRIs and everything, and everything always came back clear so I thought I was a hypochondriac. I was told I was a hypochondriac.", who: "Woman with endometriosis", ref: "Ilschner et al. 2022", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8984272/" },
          { q: "They thought originally that I might have had Crohn’s, so I’ve had 3 colonoscopies and 2 endoscopies.", who: "Woman with endometriosis", ref: "Lightbourne et al. 2024", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10905982/" }
        ], means: "A colonoscopy looks at the inside of the bowel, but endo usually grows on the outside. Ultrasounds and MRIs can also miss it, especially small spots.", todo: "If your tests are clear but you still have pain, the pain is still real. Ask whether a doctor who specializes in endometriosis should see you." },
      { src: "stigma", title: "It's OK to feel embarrassed", quotes: [
          { q: "I guess when I was younger there was a lot of shame attached to the pain because I felt like I should just be able to get on with it even though it was really sore.", who: "Person with period pain", ref: "Gray and Durand 2023", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10214564/" },
          { q: "I did not ask for leave. I felt embarrassed. It was a girls’ matter—how could I tell a male teacher?", who: "Student with period pain", ref: "Zhu et al. 2026", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13693398/" }
        ], means: "Lots of people feel embarrassed talking about periods and their body. Endo is also often missed, and doctors who are experts in it can be hard to find.", todo: "You can ask to see a woman doctor if that feels easier, bring someone with you, and ask for a second opinion or an endometriosis specialist if you feel brushed off." },
      { src: "fertility", title: "Fertility", quotes: [
          { q: "I was diagnosed through infertility, not through my pain. That felt very strange to me.", who: "Woman with endometriosis", ref: "Aktaş Demir and Ölmez Yalazı 2026", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13764372/" },
          { q: "If someone had explained earlier how this disease could affect my ovaries and that time mattered, perhaps I would have acted sooner.", who: "Woman with endometriosis", ref: "Aktaş Demir and Ölmez Yalazı 2026", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13764372/" }
        ], means: "Infertility means having trouble getting pregnant. Many people with endo do get pregnant, but endo can make it harder.", todo: "Finding out early means that one day, when it matters to you, you and your doctor can talk about your options in good time." },
      { src: "chronicpain", title: "Living with pain", quotes: [
          { q: "I cannot go out with my friends; I am always the person who cancels.", who: "Woman with endometriosis", ref: "Aktaş Demir and Ölmez Yalazı 2026", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13764372/" },
          { q: "I can’t do any of my activities at all on my period… I just stay in my bed.", who: "Person with period pain", ref: "Gray and Durand 2023", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10214564/" }
        ], means: "Chronic pain can make you tired, make it hard to sleep or focus, and make you feel anxious, sad or alone. You might miss school or time with friends. None of this means you are weak.", todo: "Tell your doctor how the pain affects your sleep, mood and school, not only where it hurts. A counselor can help too, and your school can make changes, like letting you rest or catch up on work." },
      { src: "mental", title: "Mental health", quotes: [
          { q: "Pain is a lonely thing", who: "Woman with endometriosis", ref: "Williams et al. 2026", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12794361/" },
          { q: "Having no one else that understands it is very, very isolating", who: "Person with endometriosis", ref: "Moore et al. 2023", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10571435/" }
        ], means: "People with endo are more likely to feel depressed or anxious. Pain, being brushed off, and not knowing what is wrong can all weigh on you. Your feelings are real, and they are part of your health.", todo: "Tell someone you trust and your doctor how you are feeling, and ask for a counselor or therapist. If you ever feel hopeless or think about hurting yourself, call or text 988 in the US to talk to someone right now." },
      { src: "treatment", title: "Treatment is personal", quotes: [
          { q: "they changed my pill and stopped irregular bleeding but…I am still dealing with pain", who: "University student with gynecological pain", ref: "Paddock-Hall 2025", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12229034/", pre: true },
          { q: "Once I bled for over ten days. I was terrified and stopped the medication for several days before daring to ask the doctor", who: "Patient taking dienogest for endometriosis", ref: "Duan et al. 2026", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12901324/" }
        ], means: "Hormone treatments work in different ways. The one that helps one person may not help someone else, and side effects differ too, so there is no single right answer.", todo: "If a treatment is not working, or your pain gets worse on it, tell your doctor. Do not stop a medicine on your own without asking. You can ask about other options until you find what works for your body." }
    ]
  },

  // Born with differences (malformations), ages 14 to 18.
  // Facts were checked against the papers in sources.born on 30 Nov 2026.
  // Pictures are cropped from openly licensed papers (see born.credit and
  // sources/SOURCES.md). img files live in site/img/born/ and are made by
  // tools/crop_born.py. "blockedImg" is a second picture showing trapped blood.
  born: {
    link: "Born with differences",
    heading: "Born with differences",
    intro: [
      "Not every uterus and vagina forms the same way.",
      "Doctors call these differences Müllerian anomalies, or malformations. About 5 or 6 in every 100 women have one.",
      "They happen before you are born."
    ],
    howHeading: "How they happen",
    how: [
      "Before birth, two small tubes grow. They are called the Müllerian ducts.",
      "The two tubes join to make one uterus, the cervix and part of the vagina.",
      "The wall between them goes away.",
      "If one of these steps does not finish, the shape comes out different."
    ],
    typical: { img: "normal", label: "Typical shape", alt: "Drawing of a typical uterus with one space inside, one cervix and one vagina." },
    key: "In the drawings, dark red is the space inside and pink is the muscle wall.",
    thisOne: "This one",
    listHeading: "See the types",
    listHint: "Tap one to see what it looks like and the ways it can vary.",
    labels: { med: "Doctors call it", diff: "What is different", notice: "What you might notice", treat: "How it is treated", todo: "What you can do", variations: "The variations", blocked: "When it is blocked", common: "How common" },
    varCount: { one: "1 kind", many: "kinds" },
    back: "All types",
    noImg: "No picture yet",
    scan: { heading: "On a real scan", img: "real-3d", alt: "Six 3D ultrasound pictures labeled normal, subseptate, septate, bicornuate, unicornuate and dysmorphic.", text: "These are 3D ultrasound pictures. The light part is the space inside the uterus." },
    check: {
      heading: "How doctors check",
      lines: [
        "Doctors often start with an ultrasound over your belly.",
        "An MRI shows the shape best. It takes pictures from outside your body.",
        "You can ask the doctor to explain each step first, and you can say stop."
      ]
    },
    tell: {
      heading: "Tell a doctor if...",
      items: [
        "You are 15 and have not had a period, or it has been 3 years since your breasts started to grow and you still have no period",
        "Your belly hurts every month but no period comes",
        "Your period pain was very bad from the start",
        "The pain is mostly on one side",
        "A tampon will not go in, or you still leak with one in",
        "You were born with one kidney"
      ],
      urgent: "If you cannot pee, or the pain is sudden and very bad, get help right away."
    },
    wait: { heading: "If a blockage is not treated", lines: ["Blood that cannot leave can lead to infection, scars, endo and trouble having children later.", "When it is found and treated early, most girls do well."] },
    iud: { heading: "If you are offered an IUD", lines: ["An IUD is not right for some shapes, so tell the doctor about yours first.", "Pills, the patch, the implant and the shot do not go in the uterus or the vagina. The ring sits in the vagina, so ask if it fits you."] },
    endo: "Blocked periods and endo often go together. In one study of 50 teens treated for a blockage, almost half also had endo.",
    mix: "Some people have a mix of more than one type, and a few do not fit any name.",
    credit: "Uterus drawings: Dixit R et al. (2025), Insights into Imaging, CC BY 4.0, cropped. Trapped blood drawings: Tanitame K et al. (2021), Japanese Journal of Radiology, CC BY 4.0, cropped. Scan pictures: Jayaprakasan K and Ojha K (2022), Journal of Clinical Medicine, CC BY 4.0.",
    creditLinks: [
      { label: "Dixit 2025", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11832971/" },
      { label: "Tanitame 2021", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8338850/" },
      { label: "Jayaprakasan 2022", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8911320/" },
      { label: "CC BY 4.0 license", url: "https://creativecommons.org/licenses/by/4.0/" }
    ],
    cardLink: "See the types of two uteruses",
    types: [
      { id: "didelphys", name: "Two uteruses", med: "Uterus didelphys", common: "1 to 5 in every 1,000 women",
        diff: ["The two tubes never joined, so there are two uteruses.", "Each one has its own cervix.", "There is often a wall down the middle of the vagina too."],
        notice: ["If nothing is blocked, you may not notice anything.", "With a wall in the vagina, you may leak even with a tampon in.", "If one side is blocked, you can have bad pain soon after your periods start, even though you still bleed."],
        treat: ["If nothing is blocked, most people need no treatment.", "If one side is blocked, an operation takes out the wall so blood can leave. It is usually done through the vagina."],
        todo: "Ask for a scan that looks at your uterus, vagina and kidneys. About 1 in 5 people with two uteruses are missing a kidney.",
        blockedImg: { img: "blocked-ohvira", alt: "Drawing of two uteruses with one side of the vagina blocked and full of blood, and the kidney on that side missing.", cap: "One side is blocked and fills with blood. The kidney on that side is missing. Doctors call this OHVIRA." },
        variations: [
          { img: "didelphys-1", cap: "Wall down the vagina" },
          { img: "didelphys-2", cap: "Small opening between the two sides" },
          { img: "didelphys-3", cap: "One side of the vagina blocked" },
          { img: "didelphys-4", cap: "One side blocked, with a tiny hole" },
          { img: "didelphys-5", cap: "One cervix not fully formed, one vagina" }
        ] },
      { id: "septate", name: "Wall inside the uterus", med: "Septate uterus", common: "About 2 in every 100 women. This is the most common type",
        diff: ["The two tubes joined, but the wall between them did not go away.", "From the outside the uterus looks typical."],
        notice: ["The problems doctors describe are mostly in pregnancy, so you may not notice anything as a teen.", "If one side is blocked, it can cause bad period pain."],
        treat: ["It does not always need treatment. That depends on your symptoms, and on pregnancy later in life.", "If it does, a surgeon can take the wall out through the vagina, with no cuts on your belly."],
        todo: "If a scan shows this, ask the doctor how far down the wall goes and if anything is blocked.",
        variations: [
          { img: "septate-1", cap: "Septate" },
          { img: "septate-2", cap: "Arcuate: a small dip, usually counted as normal" },
          { img: "septate-3", cap: "Robert's uterus: one side closed off" },
          { img: "septate-4", cap: "Full wall, two cervixes, wall in the vagina" },
          { img: "septate-5", cap: "Full wall through the cervix and vagina" },
          { img: "septate-6", cap: "Full wall, two cervixes, one side of the vagina blocked" }
        ] },
      { id: "bicornuate", name: "Heart-shaped uterus", med: "Bicornuate uterus", common: "1 to 6 in every 1,000 women",
        diff: ["The two tubes joined only part of the way.", "The top of the uterus has a dip, like a heart."],
        notice: ["Some people have pain on one side every month.", "Some people leak even with a tampon in.", "Some people do not notice anything."],
        treat: ["If it causes no trouble, doctors usually just keep an eye on it.", "If you have pain every month, ask if one side is blocked."],
        todo: "Tell the doctor which side hurts and if it follows your period.",
        variations: [
          { img: "bicornuate-1", cap: "One cervix" },
          { img: "bicornuate-2", cap: "Two cervixes" },
          { img: "bicornuate-3", cap: "Both sides blocked" },
          { img: "bicornuate-4", cap: "Opening between the two sides" },
          { img: "bicornuate-5", cap: "Heart-shaped with a wall inside" }
        ] },
      { id: "unicornuate", name: "One-sided uterus", med: "Unicornuate uterus", common: "About 3 in every 1,000 women",
        diff: ["One tube grew and the other did not, or only a small part of it did.", "The uterus is shaped a bit like a banana."],
        notice: ["Many people do not notice anything.", "If the small side has a lining but no way out, blood gets trapped and you can have pain on one side every month."],
        treat: ["Usually no treatment is needed.", "If the small side has a lining and hurts, an operation can take that side out.", "Ask about the small side even if it does not hurt. A pregnancy there would be dangerous."],
        todo: "Ask if the small side has a lining, and ask for your kidneys to be checked. About 4 in 10 people with this have a kidney difference.",
        variations: [
          { img: "unicornuate-1", cap: "One side only" },
          { img: "unicornuate-2", cap: "Small second side, no space inside" },
          { img: "unicornuate-3", cap: "Small second side with lining and no way out" },
          { img: "unicornuate-4", cap: "Small second side that connects near the cervix" },
          { img: "unicornuate-5", cap: "Second side with adenomyosis" }
        ] },
      { id: "dysmorphic", name: "T-shaped or small uterus", med: "Dysmorphic uterus", common: "",
        diff: ["There is one uterus, but the space inside is narrow or the body of the uterus is small.", "In these two drawings, white is the space inside."],
        notice: ["It is found on a scan."],
        treat: ["Doctors do not know yet how well an operation works. It has been studied in adults who had trouble with pregnancy.", "If your periods have not started by 15, see a doctor. They can check your hormones too."],
        todo: "If a doctor says you have this, ask them to show you on the scan.",
        variations: [
          { img: "dysmorphic-1", cap: "T-shaped: thick side walls" },
          { img: "dysmorphic-2", cap: "Infantilis: small body" }
        ] },
      { id: "agenesis", name: "Missing or very small uterus", med: "Müllerian agenesis, or MRKH", common: "About 1 in every 4,500 women",
        diff: ["The uterus and the upper vagina did not form, or only small parts did.", "The ovaries are separate, so breasts and body hair usually grow as expected."],
        notice: ["Your period does not come.", "If a small part has a lining, you can have pain every month."],
        treat: ["You never have to make your vagina longer. If you want to one day, you choose when.", "If you have pain every month, tell a doctor, because a small part may have a lining.", "Most people start with dilators. These are smooth tubes that slowly stretch the vagina. When people feel ready for it, they work for at least 9 in 10.", "Surgery is for when dilators have not worked.", "Talking with a counselor, or with others who have MRKH, helps too."],
        todo: "See a doctor who treats teens. They may also check your kidneys, heart, back and hearing. The MRKH guide under Trusted links is written for you.",
        variations: [
          { img: "agenesis-1", cap: "No uterus (dotted lines show where it would be)" },
          { img: "agenesis-2", cap: "Two small parts, no working lining" },
          { img: "agenesis-3", cap: "One small part with a working lining" }
        ] },
      { id: "cervix", name: "Missing or closed cervix", med: "Cervical agenesis", common: "Very rare",
        diff: ["The cervix is the opening at the bottom of the uterus.", "Here it is missing or closed, so blood cannot leave the uterus."],
        notice: ["Your period does not come.", "You have pain, because blood builds up inside."],
        treat: ["Hormone medicine can stop the bleeding and ease the pain while doctors make a plan. If the first one does not help, ask for another.", "The operation is hard to do, so it should be at a hospital that knows this well."],
        todo: "See a doctor soon. An MRI is the best way to see the cervix.",
        variations: [
          { img: "cervix-1", cap: "No cervix (dotted lines)" },
          { img: "cervix-2", cap: "Closed at the lower end" },
          { img: null, cap: "Cervical dysgenesis: the cervix is there but not fully formed" }
        ] },
      { id: "transverse", name: "Wall across the vagina", med: "Transverse vaginal septum, or distal vaginal agenesis", common: "1 in 30,000 to 1 in 84,000 women for a wall across",
        diff: ["A wall goes across the vagina, or the lower part did not form.", "Blood cannot get past it, unless there is a tiny hole."],
        notice: ["Your period does not come, but your belly hurts every month.", "You may feel sick, be constipated, or have trouble peeing.", "It can be mistaken for appendicitis or a bladder infection."],
        treat: ["An operation opens the way so blood can leave. It takes out the wall, or joins the upper part of the vagina to the opening.", "It is planned with care, at a hospital that knows this well. Hormone medicine can stop your periods and ease the pain until then. If the first one does not help, ask for another.", "Afterwards you may need a soft stent or a dilator for a while, so it stays open."],
        todo: "Tell the doctor that your period has not started and that the pain comes every month.",
        blockedImg: { img: "blocked-transverse", alt: "Drawing of a uterus and vagina with a wall across the vagina and red trapped blood above it.", cap: "Bright red is trapped period blood above the wall." },
        variations: [
          { img: "transverse-1", cap: "High wall" },
          { img: "transverse-2", cap: "Middle wall" },
          { img: "transverse-3", cap: "Middle wall with a tiny hole" },
          { img: "transverse-4", cap: "Low wall" },
          { img: "transverse-5", cap: "Lower vagina did not form" }
        ] },
      { id: "hymen", name: "Closed hymen", med: "Imperforate hymen", common: "1 in 1,000 to 1 in 2,000 girls",
        diff: ["The hymen is thin tissue at the opening of the vagina. It usually has an opening.", "Here it has none, so blood cannot come out."],
        notice: ["Your period does not come, but your belly hurts every month.", "Some girls have back pain or cannot pee."],
        treat: ["A small operation opens it, and girls usually do well afterwards.", "About 7 in 100 have a problem later, like scar tissue, so go to your check-ups."],
        todo: "A doctor can often find this with a quick look at the outside.",
        hero: { img: "blocked-hymen", alt: "Drawing of a uterus and vagina closed at the bottom, with the vagina full of red trapped blood.", cap: "This one. Bright red is trapped period blood" },
        variations: [ { img: "hymen-1", cap: "Imperforate hymen" } ] },
      { id: "longitudinal", name: "Wall down the vagina", med: "Longitudinal vaginal septum", common: "",
        diff: ["A wall runs down the vagina and makes two passages.", "It is often seen with two uteruses or a wall inside the uterus."],
        notice: ["Many people do not notice anything.", "A tampon may be hard to put in, or you may leak with one in.", "If one passage is blocked, you can have bad period pain."],
        treat: ["If it does not bother you, it may not need treatment.", "If it hurts, makes tampons hard to use or blocks one side, an operation can take it out."],
        todo: "If tampons never work for you, tell a doctor and ask if there could be a wall.",
        variations: [
          { img: "longitudinal-1", cap: "The whole way down" },
          { img: "longitudinal-2", cap: "Part of the way down" }
        ] }
    ]
  },

  // PMOS (called PCOS until May 2026), ages 14 to 18.
  // Facts checked against sources.pmos on 30 Nov 2026. No weight or
  // diet advice on purpose: disordered eating is common in teens with PMOS.
  // Pictures are in site/img/pmos/, made by tools/make_pmos.py.
  pmos: {
    link: "PMOS (PCOS)",
    heading: "PMOS (PCOS)",
    intro: [
      "PMOS stands for polyendocrine metabolic ovarian syndrome. It was called PCOS until May 2026, so you will still hear both names.",
      "It is a hormone condition. It affects about 1 in 8 women."
    ],
    name: {
      heading: "It is not about cysts",
      img: "ovary-close", alt: "Close-up drawing of an ovary cut open, with many small round follicles inside.",
      cap: "An ovary cut open. The round spaces are follicles.",
      lines: [
        "The old name made people think it was about cysts.",
        "The small round spaces are follicles. Follicles are where eggs grow, and every ovary has them.",
        "People with PMOS can have more small follicles than usual, and not everyone with PMOS does."
      ],
      full: { img: "ovary", alt: "Drawing of a uterus and two ovaries. One ovary is shown from the outside and one is cut open to show many small follicles.", cap: "Where the ovaries are. One is cut open to show the follicles." }
    },
    signs: {
      heading: "What you might notice",
      items: [
        "Periods that are far apart, hard to predict, or stop",
        "Thick, dark hair on your face, chest, belly or back",
        "Acne that is bad, or that does not get better with creams",
        "Feeling anxious or down, or worrying a lot about your body"
      ],
      note: "Some hair and some acne are part of growing up. Not everyone with PMOS has the same signs."
    },
    cycle: {
      heading: "What is usual for periods?",
      ask: "How long ago was your first period? Nothing you tap is saved.",
      choices: [
        { id: "none", label: "Not yet", lines: ["Tell a doctor if you are 15, or if it has been 3 years since your breasts started to grow.", "Also tell a doctor if you are 13 and your breasts have not started to grow."] },
        { id: "y1", label: "Less than 1 year", lines: ["Irregular periods are normal in the first year.", "Your body is still setting up its rhythm."] },
        { id: "y3", label: "1 to 3 years", lines: ["Usual: 21 to 45 days from the start of one period to the start of the next.", "Tell a doctor if yours are often shorter or longer than that, or if you ever go more than 90 days."] },
        { id: "y4", label: "More than 3 years", lines: ["Usual: 21 to 35 days from the start of one period to the start of the next, and at least 8 periods a year.", "Tell a doctor if yours are often shorter or longer than that, or if you ever go more than 90 days."] }
      ],
      note: "Other things can change your periods too, like stress, not eating enough, or a thyroid problem. Pregnancy can stop them."
    },
    hormones: {
      heading: "What is happening with hormones",
      steps: [
        "The pituitary is a small gland in the brain. It sends a stronger LH signal to the ovaries.",
        "The ovaries make more androgens. Everyone has androgens, and here there is more than usual.",
        "In many people the body also makes extra insulin. Extra insulin tells the ovaries to make even more androgens.",
        "Too much androgen can stop an egg from being released, so periods come late or not at all. It can also cause acne and extra hair."
      ],
      img: "hormones", alt: "Diagram with arrows between the pituitary, ovary, liver and pancreas, showing how androgens and insulin raise each other.",
      imgShow: "See the doctor's version of this picture",
      key: ["LH and FSH: signals from the pituitary", "Androgens: hormones like testosterone", "SHBG: a protein that holds on to hormones in the blood", "Hyperinsulinemia: high insulin", "Anovulation: no egg is released", "PCOM: many small follicles in the ovary"]
    },
    teens: {
      heading: "Why it is tricky in teens",
      lines: [
        "Irregular periods, acne and many follicles can all be part of growing up.",
        "So doctors look for two things together: periods that are irregular for your stage, and signs of high androgens. They also rule out other causes.",
        "Blood tests can help. An ultrasound is not recommended for finding PMOS until 8 years after your first period, because many teens without it have ovaries that look the same.",
        "A doctor may say you are \"at risk.\" That means you should be checked again later, because it is too early to be sure."
      ]
    },
    // Added 28 Dec 2026, from the US Office on Women's Health and the 2023 international guideline.
    know: {
      heading: "Good to know",
      lines: [
        "You can still get pregnant with PMOS, even if your periods are far apart, so it does not work as birth control.",
        "Many people with PMOS can have children one day. Some need a doctor's help."
      ]
    },
    treat: { heading: "What doctors can do", lines: ["There is no cure yet, but there are treatments for each sign. Say what bothers you most, and start there."],
      cards: [
        { name: "Combined pill, patch or ring", med: "Estrogen and progestin", side: "bc:",
          how: "It lowers androgens and gives you regular bleeding.",
          help: "It can ease acne, slow extra hair and protect the lining of your uterus. Hair changes slowly, so give it at least 6 months.",
          watch: ["It can, in rare cases, cause a blood clot. Tell the doctor first if you have had one, if you smoke, or if you get migraines that change your sight.", "Get help right away for a swollen, painful leg, chest pain or trouble breathing.", "If your mood drops, tell someone and call the doctor."] },
        { name: "Progestin only", med: "Pills or a hormonal IUD", side: "bc:",
          how: "It keeps the lining of the uterus thin.",
          help: "It protects the lining if your periods stay away for a long time. People who should not take estrogen can ask about it.",
          watch: ["It can cause acne in some people.", "If your mood drops, tell someone and call the doctor."] },
        { name: "Metformin", med: "A diabetes medicine",
          how: "It helps your body use insulin, which can lower androgens too.",
          help: "Periods may come more often after a few months. It does little for acne or extra hair.",
          watch: ["It can upset your stomach at first, so doctors start with a low dose.", "If you get sick and throw up or have diarrhea, call your doctor and stop taking it until you are well. Drinking a lot of alcohol with it is dangerous.", "It can make it easier to get pregnant, so ask about birth control if you need it.", "Over time it can lower your vitamin B12.", "The FDA has approved it for diabetes, not for PMOS. Doctors often use it for PMOS too, so ask why it fits you."] },
        { name: "Hair and skin care", med: "Shaving, waxing, creams, laser",
          how: "These remove hair or treat acne without changing your hormones. You do not have to remove hair if it does not bother you.",
          help: "Laser can lower the amount of hair on the face, and that can help how you feel. With PMOS it can take more sessions.",
          watch: ["Laser does not work well on blond, gray or white hair.", "Laser can burn or mark your skin if it is done badly. See a skin doctor, and ask how often they treat skin like yours."] },
        { name: "Medicines that block androgens", med: "Such as spironolactone",
          how: "They block the effect of androgens on your skin and hair.",
          help: "They can lower extra hair and acne. Hair can take 6 to 8 months to change.",
          watch: ["They can harm a growing baby, so doctors give them together with birth control.", "The FDA has not approved them for PMOS, so ask why they fit you."] },
        { name: "Food, movement and sleep", med: "For everyone with PMOS",
          how: "Eating well and moving help your body use insulin.",
          help: "They are good for you even if your weight does not change. Teens should aim for about 60 minutes of movement a day.",
          watch: "No single diet has been shown to work best, so you do not need a strict one. If food or weight takes up a lot of your thoughts, tell a doctor, a counselor or an adult you trust." }
      ] },
    wait: { heading: "If you wait", lines: ["If your periods stop on their own for a long time, the lining of the uterus can get too thick. Over many years this can raise the chance of cancer there. The chance is still low, and medicine can protect you. Tell a doctor if you go more than 3 months without a period.", "PMOS raises the chance of type 2 diabetes, so doctors check your blood sugar."] },
    life: { heading: "Your mood counts too", lines: ["Low mood and worry are more common with PMOS. Ask your doctor to check for them, because they can be treated.", "If you feel hopeless or think about hurting yourself, call or text 988 in the US."] },
    todo: {
      heading: "What you can do",
      items: [
        "Write down the first day of each period.",
        "Tell a doctor if you go more than 3 months without one, unless you take hormones that stop your periods. If you could be pregnant, do not wait. Take a test.",
        "Tell them if your mother or sister has it. It runs in families.",
        "Ask: \"Could this be PMOS? What else could it be?\"",
        "Say what bothers you most. There are treatments for periods, skin and hair, and they are different for each person.",
        "If worries about your body or food take up a lot of your day, tell a doctor, a counselor or an adult you trust."
      ]
    },
    credit: "Ovary drawings: Database Center for Life Science (DBCLS), Togo Picture Gallery, doi 10.7875/togopic.2025.084, CC BY 4.0, cropped. Hormone picture: Chan JL et al. (2026), Journal of Clinical Investigation, CC BY 4.0.",
    creditLinks: [
      { label: "DBCLS", url: "https://commons.wikimedia.org/wiki/File:202503_Polycystic_Ovary_Syndrome.svg" },
      { label: "Chan 2026", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13262721/" },
      { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" }
    ]
  },

  // Tests and procedures, ages 14 to 18. Facts
  // checked against sources.tests on 30 Nov 2026.
  tests: {
    link: "Tests and procedures",
    heading: "Tests and procedures",
    intro: [
      "There are many ways to look inside the body. Each one sees different things.",
      "No single test finds everything, and a normal result does not mean your pain is not real."
    ],
    pickHeading: "What is being checked?",
    pickAsk: "Tap one. Nothing you tap is saved.",
    pickLabels: { first: "Often first", next: "Sometimes next", miss: "Good to know" },
    conditions: [
      { id: "endo", label: "Endo", first: "Talking about your symptoms, then an ultrasound.", next: "MRI if deep endo is possible or the ultrasound is not clear. Laparoscopy if scans are normal or treatment has not worked.", miss: "Scans often miss surface endo. Some companies sell blood tests for endo, but they can be wrong." },
      { id: "adeno", label: "Adenomyosis", first: "Ultrasound.", next: "MRI.", miss: "It can be there along with endo." },
      { id: "fibroids", label: "Fibroids", first: "Ultrasound.", next: "MRI is the most accurate scan. Hysteroscopy for ones inside the uterus.", miss: "Fibroids are growths of muscle in the uterus." },
      { id: "pmos", label: "PMOS (PCOS)", first: "Your period dates, a look at skin and hair, and blood tests.", next: "More blood tests to rule out other causes.", miss: "Ultrasound is not recommended for finding PMOS until 8 years after your first period." },
      { id: "born", label: "Born with differences", first: "Ultrasound over your belly. For a closed hymen, a quick look at the outside.", next: "MRI, which shows the shape best. A scan of the kidneys.", miss: "3D ultrasound can help too." },
      { id: "cyst", label: "Ovarian cyst or twisted ovary", first: "Ultrasound over your belly.", next: "Laparoscopy if surgery is needed.", miss: "Get help right away for sudden, strong pain low in your belly that is not like your usual cramps, or is much worse. It can be on one side or all over, and you may throw up. Go even if it comes and goes. It can be a twisted ovary." },
      { id: "heavy", label: "Heavy bleeding", first: "A pregnancy test and a blood count to check for anemia.", next: "Blood tests for bleeding disorders. Ultrasound. Hysteroscopy for some people.", miss: "Bleeding disorders are one cause of heavy periods in teens." },
      { id: "bladder", label: "Bladder pain", first: "A urine test for infection.", next: "Ultrasound or MRI. Cystoscopy for some people.", miss: "Blood in pee with your period is a clue, but fewer than 1 in 5 people with bladder endo have it." },
      { id: "gut", label: "Gut and bowel symptoms", first: "Talking about your symptoms and when they happen.", next: "Ultrasound or MRI if bowel endo is possible. Colonoscopy to check for other problems, like if you have bleeding.", miss: "A colonoscopy can look normal with bowel endo, because endo usually grows on the outside." },
      { id: "chest", label: "Shoulder or chest pain with periods", first: "A chest X-ray or CT if a collapsed lung is possible.", next: "MRI of the chest and belly. Keyhole surgery to look.", miss: "Chest pain or trouble breathing is an emergency." }
    ],
    labels: { how: "How it works", feel: "What it is like", good: "Good for", miss: "Can miss or does not show", xray: "X-rays?", asleep: "Asleep?" },
    groups: [
      { heading: "Scans", intro: "Pictures taken from outside, or with a small probe.", items: [
        { name: "Ultrasound", how: "Sound waves make a live picture.", feel: "Gel and a probe on your belly. You may need a full bladder. It takes 10 to 45 minutes. An internal one uses a thin probe in the vagina, only if it is right for you and only if you agree.", xray: "No", asleep: "No", good: "Ovarian cysts, endometriomas, fibroids, adenomyosis, blocked periods, a twisted ovary.", miss: "Surface endo, and often deep endo if the person scanning is not trained to look for it." },
        { name: "MRI", img: "explore/mri-machine", alt: "Photo of a person going into an MRI machine with a technician beside it.", how: "A strong magnet and radio waves make detailed pictures.", feel: "You lie still in a tunnel for 15 minutes to 1 hour. It is loud, and you get ear protection. Tell them about any metal in your body, or if small spaces scare you.", xray: "No", asleep: "No", good: "Differences you are born with, deep endo, adenomyosis, fibroids, planning surgery.", miss: "Small spots of surface endo." },
        { name: "CT scan", how: "X-rays from many angles make a picture.", feel: "You lie still on a bed while a ring moves around you. It takes 10 to 20 minutes.", xray: "Yes", asleep: "No", good: "Emergencies, like appendicitis, kidney stones or a collapsed lung.", miss: "Most endo. It is not usually the scan used to look for it." },
        { name: "X-ray", how: "One quick flat picture.", feel: "You stand or lie still for a few seconds.", xray: "Yes", asleep: "No", good: "A collapsed lung.", miss: "Endo, cysts and fibroids." }
      ]},
      { heading: "Cameras inside", intro: "Endoscopy means looking inside with a thin tube and a camera. The name changes with where the camera goes.", items: [
        { name: "Laparoscopy", img: "explore/laparoscopy", alt: "Drawing of a thin camera going through the belly, which is filled with gas, to look at the uterus.", med: "Keyhole surgery in the belly", how: "The belly is filled with gas, and a camera goes in through a small cut near the belly button.", feel: "You are asleep. If it is only to look, it takes 30 to 60 minutes and recovery is usually up to 10 days. Your shoulder can hurt after.", xray: "No", asleep: "Yes", good: "Seeing and removing endo, adhesions, some cysts, and checking the appendix.", miss: "Deep endo can be hidden under the surface or under adhesions." },
        { name: "Hysteroscopy", img: "explore/hysteroscopy", alt: "Drawing of a thin camera going through the vagina and cervix into the uterus.", med: "Inside the uterus", how: "A thin camera goes through the vagina and cervix into the uterus.", feel: "It takes 10 to 15 minutes. It can hurt, so ask about pain relief before. You can ask to stop.", xray: "No", asleep: "Sometimes", good: "Heavy bleeding, polyps, fibroids inside the uterus.", miss: "Endo, because endo is outside the uterus." },
        { name: "Colonoscopy", img: "explore/colonoscopy", alt: "Drawing of a person lying on their side while a doctor guides a thin camera into the bowel.", med: "Inside the bowel, from below", how: "A thin camera goes in through the bottom.", feel: "You take medicine first to empty your bowel. It takes 30 to 45 minutes. You can ask for medicine to relax.", xray: "No", asleep: "Sometimes", good: "Bleeding, Crohn's disease, polyps.", miss: "Most bowel endo, because it usually grows on the outside." },
        { name: "Gastroscopy", med: "Upper endoscopy: food pipe and stomach", how: "A thin camera goes in through the mouth.", feel: "You can have a numbing spray or medicine to relax.", xray: "No", asleep: "Sometimes", good: "Stomach pain, trouble swallowing, throwing up blood.", miss: "Endo, and everything below the top of the gut." },
        { name: "Cystoscopy", med: "Inside the bladder", how: "A thin camera goes in through the opening you pee from.", feel: "Ask about numbing gel or being asleep.", xray: "No", asleep: "Sometimes", good: "Bladder endo that has reached the inside.", miss: "Endo on the outside of the bladder." },
        { name: "Colposcopy", med: "A closer look at the cervix", how: "A speculum gently opens the vagina, like in a Pap test. The doctor then looks at the cervix through a magnifier that stays outside the body. It takes 15 to 20 minutes.", feel: "Like a Pap test, and a bit longer.", xray: "No", asleep: "No", good: "Checking the cervix after an abnormal screening test.", miss: "Endo. It is not a test for period pain." }
      ]},
      { heading: "Other tests", intro: "", items: [
        { name: "Blood tests", how: "A small sample from your arm.", feel: "A quick pinch.", xray: "No", asleep: "No", good: "Anemia, bleeding disorders, hormones, thyroid.", miss: "Endo. Some companies sell a blood test for it, but it can be wrong. Doctors' groups in the US and Europe say not to use one to find endo." },
        { name: "Urine test", how: "You pee in a cup.", feel: "Nothing hurts.", xray: "No", asleep: "No", good: "Infection, pregnancy.", miss: "Endo." },
        { name: "Pelvic exam", how: "A doctor looks at and may feel inside the vagina.", feel: "You can say no, ask for a woman doctor, or bring someone. Many teens do not need one.", xray: "No", asleep: "No", good: "Sometimes finds tender spots or lumps.", miss: "A normal exam does not rule out endo." },
        { name: "Biopsy", how: "A tiny piece of tissue is looked at under a microscope.", feel: "Usually done during another procedure.", xray: "No", asleep: "Depends", good: "Saying for sure what a spot is.", miss: "Places that were not sampled." }
      ]}
    ],
    credit: "Laparoscopy drawing: Blausen.com staff (2014), CC BY 3.0. Hysteroscopy drawing: Blausen Medical, CC BY-SA 4.0. Colonoscopy drawing: Cancer Research UK, CC BY-SA 4.0. MRI photo: National Institute of Mental Health, public domain.",
    creditLinks: [
      { label: "Laparoscopy", url: "https://commons.wikimedia.org/wiki/File:Blausen_0602_Laparoscopy_02.png" },
      { label: "Hysteroscopy", url: "https://commons.wikimedia.org/wiki/File:Hysteroscopy.png" },
      { label: "Colonoscopy", url: "https://commons.wikimedia.org/wiki/File:Diagram_showing_a_colonoscopy_CRUK_060.svg" },
      { label: "MRI", url: "https://commons.wikimedia.org/wiki/File:MRI_machine_with_patient_(23423505123).jpg" }
    ],
    ask: { heading: "Questions you can ask", items: ["What are you looking for?", "What can this test miss?", "Who reads it, and do they know endo well?", "Will it hurt, and what can help?", "What happens if it is normal and I still have pain?"] }
  },

  // Gut, bowel and diaphragm, ages 14 to 18.
  gut: {
    link: "Gut, bowel and diaphragm",
    heading: "Gut, bowel and diaphragm",
    intro: ["Endo can affect your gut and your breathing muscle, not only your period."],
    pic: { img: "gut/typical-bowel", ratio: "960/666", alt: "Drawing of a typical bowel inside the belly. Labels name the ascending, transverse and descending colon, the appendix, the sigmoid and the rectum.", cap: "A typical bowel. When endo is on the bowel, it is most often on the last parts: the sigmoid and the rectum." },
    credit: "Typical bowel drawing: Cancer Research UK, Wikimedia Commons, CC BY-SA 4.0. Adhesion drawing: Macpherson B et al. (2026), Human Reproduction Update, made in BioRender by E. Greaves, CC BY 4.0, cropped.",
    creditLinks: [{ label: "Typical bowel", url: "https://commons.wikimedia.org/wiki/File:Diagram_showing_the_parts_of_the_large_bowel_CRUK_329.svg" }, { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" }, { label: "Macpherson 2026", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13731758/" }, { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" }],
    gi: {
      heading: "Gut symptoms",
      items: ["Belly pain", "Bloating and gas", "Constipation", "Diarrhea, or needing to rush to the bathroom", "Pain when you poop", "Feeling like you are not finished", "Feeling sick or throwing up", "Blood in your poop around your period"],
      lines: ["These can get worse around your period.", "You can have them even when there is no endo on your bowel. In one study, only feeling sick and throwing up were tied to endo on or near the bowel.", "Blood in your poop always needs a doctor."]
    },
    ibs: {
      heading: "Endo or IBS?",
      lines: ["IBS is irritable bowel syndrome. It has many of the same symptoms.", "People with endo are about 3 times more likely to have IBS, and you can have both.", "Clues that point to endo: it follows your period, your periods hurt a lot, or IBS treatment does not help."]
    },
    bowel: {
      heading: "Endo on the bowel",
      lines: ["It is most often on the rectum and the sigmoid colon, which are the last parts of the bowel.", "It can also be on the small bowel, the appendix or the cecum.", "It usually starts on the outside of the bowel, so a colonoscopy can look normal.", "Many people with bowel endo do not notice anything."]
    },
    appendix: {
      heading: "The appendix",
      lines: ["Endo can grow on the appendix and feel like appendicitis.", "Endo was found on the appendix in about 3 in 100 women treated for appendicitis."]
    },
    adhesions: {
      heading: "Bowel adhesions",
      lines: ["Adhesions are bands that can join loops of bowel to each other or to the uterus and ovaries.", "They can cause pain that lasts.", "Sometimes they block the bowel. That is rare."],
      urgent: "Get help right away if you have very bad belly pain, keep throwing up, and cannot poop or pass gas."
    },
    diaphragm: {
      heading: "Endo on the diaphragm",
      lines: ["The diaphragm is the muscle under your lungs that helps you breathe.", "Endo there is rare. It is mostly on the right side, and most people who have it also have endo in the pelvis.", "Its nerve, the phrenic nerve, connects to the shoulder, so pain can show up there."],
      ask: "In one study of 23 people with it, around their period they had:",
      list: [{ place: "Upper belly pain", n: "61 in 100" }, { place: "Chest pain", n: "44 in 100" }, { place: "Shoulder pain", n: "35 in 100" }],
      more: ["An MRI found it before surgery in only 2 of the 23, so a normal scan does not rule it out.", "Surgeons can look at the diaphragm during a laparoscopy, so you can ask if they will.", "Endo can also affect the lungs or the space around them. Sometimes a lung collapses around a period."],
      urgent: "Sudden chest pain or trouble breathing is an emergency. Call 911 in the US."
    },
    todo: {
      heading: "What you can do",
      items: ["Write down gut, chest and shoulder symptoms next to the dates of your period.", "Say: \"It follows my cycle.\"", "Tell both doctors if you see one for your gut and one for your periods, so they can talk to each other.", "Ask if your bowel, appendix and diaphragm will be checked if you have a laparoscopy."]
    }
  },

  // Look inside: the image explorer, both age groups.
  // Every picture comes from a peer-reviewed medical paper or a medical
  // publisher, all openly licensed (see src). Pictures are in site/img/, cut by
  // tools/make_explore.py. type "cam" (inside the body) shows only for 14 to 18.
  explore: {
    link: "Look inside",
    heading: "Look inside",
    intro: ["The same problem can look very different in different pictures.", "Pick something, then look at each kind of picture. Try to spot it before you tap."],
    younger: "Scans are hard to read. Doctors train for years to do it.",
    byFind: "By what it is", byType: "By kind of picture",
    ask: "Can you spot it?", show: "Show me", hide: "Hide",
    camNote: "This is a photo from inside the body. You do not have to look.", camShow: "Tap to see it",
    camLocked: "There are also photos from inside the body. Those are for ages 14 to 18.",
    credit: "Every picture here comes from a peer-reviewed medical paper or a medical publisher and is openly licensed. Some are cropped. Nobody can be recognized in them.",
    types: [
      { id: "draw", label: "Drawing", what: "Made by a medical illustrator." },
      { id: "us", label: "Ultrasound", what: "Sound waves. Fluid looks black, and solid parts look gray or white." },
      { id: "mri", label: "MRI", what: "A magnet. The same thing can be black or bright white, depending on the setting." },
      { id: "ct", label: "CT", what: "X-rays from many angles. Bone looks white and air looks black." },
      { id: "xray", label: "X-ray", what: "One flat picture. Bone looks white and air looks black." },
      { id: "micro", label: "Microscope", what: "A tiny slice of tissue, colored pink and purple so cells show up." },
      { id: "cam", label: "Camera inside", what: "A real photo from a thin camera." }
    ],
    src: {
      lampl: { c: "Lampl BS et al. 2025, Abdominal Radiology, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12454459/" },
      ped: { c: "Pedrassani M et al. 2023, Diagnostics, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10252330/" },
      khash: { c: "Khashchenko EP et al. 2023, J Clin Med, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9962715/" },
      takada: { c: "Takada L et al. 2024, Surgical Case Reports, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11187045/" },
      doro: { c: "Doroftei B et al. 2021, Diagnostics, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8002182/" },
      keith: { c: "Keith JJ et al. 2020, J Med Case Reports, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7251904/" },
      rana: { c: "Rana R et al. 2016, SpringerPlus, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4870527/" },
      char: { c: "Charatsi D et al. 2018, Advances in Medicine, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6180923/" },
      dev: { c: "Dev H et al. 2026, Br J Radiology, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13070643/" },
      chen: { c: "Chen J et al. 2025, Frontiers in Medicine, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12074918/" },
      naem: { c: "Naem A et al. 2023, J Clin Med, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10607902/" },
      rang: { c: "Rangunwala J et al. 2020, Cureus, CC BY 3.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7051114/" },
      hirata: { c: "Hirata T et al. 2020, Reprod Med Biol, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7542014/" },
      agos: { c: "Agostinho L et al. 2017, Insights into Imaging, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5707223/" },
      wilde: { c: "Wilde S, Scott-Barrett S 2009, Indian J Radiol Imaging, CC BY 2.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2766886/" },
      pmos: { c: "Di Michele S et al. 2025, Biomedicines, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11853298/" },
      morita: { c: "Morita N et al. 2019, Medicine, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6919386/" },
      smets: { c: "Smets AM et al. 2025, Pediatric Radiology, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11982095/" },
      frei: { c: "Freitas I et al. 2025, Eur J Radiology Open, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11978341/" },
      tani: { c: "Tanitame K et al. 2021, Japanese J Radiology, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8338850/" },
      jay: { c: "Jayaprakasan K, Ojha K 2022, J Clin Med, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8911320/" },
      dixit: { c: "Dixit R et al. 2025, Insights into Imaging, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11832971/" },
      leib: { c: "Leibetseder A et al. 2022, Multimed Tools Appl, CC BY 4.0", u: "https://link.springer.com/article/10.1007/s11042-021-11730-1" },
      mac: { c: "Macpherson B et al. 2026, Hum Reprod Update, made in BioRender, CC BY 4.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13731758/" },
      alimi: { c: "Alimi Y et al. 2018, Cureus, CC BY 3.0", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6257623/" },
      dbcls: { c: "DBCLS Togo Picture Gallery, CC BY 4.0", u: "https://commons.wikimedia.org/wiki/File:202503_Adenomyosis.svg" }
    },
    finds: [
      { id: "typical", name: "Typical", line: "What healthy parts look like, from a 13-year-old.", pics: [
        { img: "explore/typical-uterus", type: "us", src: "smets", tell: "A typical uterus, shaped like a pear on its side. The black arrowheads mark the wide top and the white ones mark the cervix. The black area above it is the bladder." },
        { img: "explore/typical-ovary", type: "us", src: "smets", tell: "A typical ovary. The small black circles are follicles, and having several is normal." } ] },
      { id: "endometrioma", name: "Endometrioma", line: "A cyst on the ovary with old blood inside. All four scans are the same 18-year-old.", pics: [
        { img: "explore/omma-us-belly", type: "us", src: "lampl", title: "Ultrasound over the belly", tell: "This one could not see the ovary at all. That is why a normal scan does not always mean nothing is there." },
        { img: "explore/omma-us", type: "us", src: "lampl", title: "Ultrasound from inside", tell: "Now the cyst shows as a round, even gray circle. Doctors call the gray look ground glass." },
        { img: "explore/omma-mri-t2", type: "mri", src: "lampl", title: "MRI, setting 1", tell: "The white arrow points to the cyst, which looks gray here." },
        { img: "explore/omma-mri-t1", type: "mri", src: "lampl", title: "MRI, setting 2", tell: "Same cyst, different setting. Old blood shines bright white." },
        { img: "endo/surg-ovary-4", type: "cam", src: "leib", tell: "A different person. An ovary seen during surgery, with a dark spot of endo." } ] },
      { id: "girl", name: "Before a first period", line: "Very rare. A 6-year-old girl had an endometrioma before any period.", pics: [
        { img: "explore/girl-us", type: "us", src: "takada", tell: "Several black, fluid-filled spaces next to each other. The dotted lines measure them." },
        { img: "explore/girl-mri", type: "mri", src: "takada", tell: "The same spaces look bright white inside the red circle." },
        { img: "explore/girl-ct", type: "ct", src: "takada", tell: "The same cyst, inside the red circle. CT showed hard white bits in it too." },
        { img: "explore/girl-micro", type: "micro", src: "takada", tell: "A slice of the cyst wall. The white holes are the spaces inside the cyst." } ] },
      { id: "surface", name: "Surface endo", line: "Tiny spots on the lining of the belly. Easy to miss.", pics: [
        { img: "explore/surface-us-1", type: "us", src: "ped", title: "Spot 1, ultrasound", tell: "The arrow points to a tiny bump. The black area is fluid." },
        { img: "explore/surface-cam-1", type: "cam", src: "ped", title: "Spot 1, camera", tell: "The same bump in the red circle. It is clear, so it is very hard to see." },
        { img: "explore/surface-us-2", type: "us", src: "ped", title: "Spot 2, ultrasound", tell: "The yellow circle shows a group of spots." },
        { img: "explore/surface-cam-2", type: "cam", src: "ped", title: "Spot 2, camera", tell: "The same group in the red circle, with small red and brown spots." },
        { img: "explore/surface-mri", type: "mri", src: "khash", tell: "From a study of teens. The arrow points to one dark spot about 3 millimeters wide." } ] },
      { id: "deep", name: "Deep endo", line: "Endo that grows into the tissue. Both MRI pictures are the same 15-year-old.", pics: [
        { img: "explore/deep-mri-typical", type: "mri", src: "lampl", title: "Left side, typical", tell: "The arrows point to a ligament behind the uterus. On this side it is thin and smooth." },
        { img: "explore/deep-mri", type: "mri", src: "lampl", title: "Right side", tell: "The arrow points to the same ligament on the right side. It is thick and uneven from endo." },
        { img: "endo/surg-deep-2", type: "cam", src: "leib", tell: "A different person. Dark spots of deep endo seen during surgery." } ] },
      { id: "bowel", name: "Bowel endo", line: "Endo on the last part of the bowel. Pictures are from different people.", pics: [
        { img: "explore/bowel-us", type: "us", src: "doro", tell: "The + marks a dark lump of endo. The arrow points to its thin end, which doctors call a comet tail." },
        { img: "explore/bowel-mri", type: "mri", src: "keith", tell: "The red arrow points to endo on the bowel behind the uterus." },
        { img: "explore/bowel-ct", type: "ct", src: "rana", tell: "Endo blocked this bowel, so it filled up and got wide. This is rare and is an emergency." },
        { img: "explore/bowel-micro", type: "micro", src: "rana", tell: "The round purple island in the middle is endo inside the bowel wall." },
        { img: "explore/bowel-colonoscopy", type: "cam", src: "keith", tell: "Here the endo had reached the inside, so the lining looks red where the arrows point. Most bowel endo stays on the outside, and a colonoscopy looks normal." },
        { img: "explore/bowel-cam", type: "cam", src: "char", tell: "Seen during surgery. The yellow circle marks endo between the uterus and the bowel." } ] },
      { id: "adhesions", name: "Adhesions", line: "Bands that stick parts together.", pics: [
        { img: "endo/adhesions", type: "draw", src: "mac", tell: "The pale bands between the loops of bowel are adhesions." },
        { img: "explore/adhesion-cam", type: "cam", src: "char", tell: "Thick bands join the small bowel to the uterus." } ] },
      { id: "bladder", name: "Bladder endo", line: "Endo in the bladder wall. The MRI, camera and microscope are the same person.", pics: [
        { img: "explore/bladder-us", type: "us", src: "dev", tell: "A different person. The gray lump sticking into the black bladder is endo." },
        { img: "explore/bladder-mri", type: "mri", src: "chen", tell: "The bright area is pee in the bladder. The dark lump on its edge is endo." },
        { img: "explore/bladder-micro", type: "micro", src: "chen", tell: "The big open space with a purple rim is an endo gland inside the bladder wall." },
        { img: "explore/bladder-cam", type: "cam", src: "chen", tell: "Blue and gray lumps seen from inside the bladder." } ] },
      { id: "diaphragm", name: "Diaphragm and chest", line: "Endo on the breathing muscle or around the lungs.", pics: [
        { img: "explore/chest-drawing", type: "draw", src: "hirata", tell: "One idea of how it gets there: fluid in the belly moves up the right side to the diaphragm. The yellow burst marks the spot." },
        { img: "explore/diaphragm-mri", type: "mri", src: "naem", tell: "A slice through the liver. The small white dot in the red circle is endo on the diaphragm." },
        { img: "explore/chest-xray", type: "xray", src: "rang", tell: "A 29-year-old with endo in the chest. The whole white side is fluid around the lung. The dark side is a lung full of air." },
        { img: "explore/diaphragm-cam-1", type: "cam", src: "naem", tell: "Dark, puckered spots of endo on the right side of the diaphragm, above the liver." },
        { img: "explore/diaphragm-cam-2", type: "cam", src: "naem", tell: "The yellow circle marks a spot on the left side, which is less common." } ] },
      { id: "adeno", name: "Adenomyosis", line: "Lining that grows into the muscle of the uterus.", pics: [
        { img: "explore/adeno-drawing", type: "draw", src: "dbcls", tell: "The dark spots are lining inside the muscle wall." },
        { img: "explore/adeno-us", type: "us", src: "doro", tell: "The uterus is big and the muscle looks streaky, with dark stripes like a fan." },
        { img: "explore/adeno-mri", type: "mri", src: "agos", tell: "The arrow marks the thick, dark inner layer of the uterus. It has tiny bright dots in it." } ] },
      { id: "fibroids", name: "Fibroids", line: "Growths of muscle in the uterus. The first two pictures are the same 13-year-old, which is extremely rare. The others are adults.", pics: [
        { img: "uterus/fibroid-teen-us", type: "us", src: "morita", title: "Age 13, ultrasound", tell: "The two + marks show the edges of one large fibroid, almost 10 centimeters wide." },
        { img: "uterus/fibroid-teen-mri", type: "mri", src: "morita", title: "Age 13, MRI", tell: "From the side. The big round gray shape is the fibroid." },
        { img: "explore/fibroid-us", type: "us", src: "wilde", tell: "One large fibroid fills most of the picture. It is 10 centimeters wide." },
        { img: "explore/fibroid-mri", type: "mri", src: "wilde", tell: "Fibroids look dark here. The arrows and arrowhead point to several." },
        { img: "explore/fibroid-ct", type: "ct", src: "wilde", tell: "The arrows point to fibroids with hard white edges, 18 months after treatment." } ] },
      { id: "pmos", name: "PMOS ovary", line: "An adult ovary with many follicles. This is not how PMOS is found in teens.", pics: [
        { img: "explore/typical-ovary", type: "us", src: "smets", title: "Typical, age 13", tell: "A typical teen ovary. Each small black circle is a follicle, and it has several." },
        { img: "explore/pmos-us", type: "us", src: "pmos", title: "PMOS, adult", tell: "Many small black circles. Each one is a follicle. A typical teen ovary has several too, which is one reason ultrasound is not used to find PMOS in teens." } ] },
      { id: "torsion", name: "Twisted ovary", line: "An emergency. All three pictures are the same 13-year-old.", pics: [
        { img: "explore/torsion-typical", type: "us", src: "frei", title: "Side that is not twisted", tell: "Her ovary on the side that is not twisted. It is a typical size." },
        { img: "explore/torsion-us", type: "us", src: "frei", title: "Twisted side", tell: "The star marks her twisted ovary. It is swollen, and its follicles are gone." },
        { img: "explore/torsion-ct", type: "ct", src: "frei", tell: "The star marks the swollen ovary, out of its usual place." } ] },
      { id: "blocked", name: "Blocked period", line: "A closed hymen. Both scans are the same 13-year-old.", pics: [
        { img: "born/blocked-hymen", type: "draw", src: "tani", tell: "Red is trapped period blood in the vagina." },
        { img: "explore/blocked-us", type: "us", src: "tani", tell: "The big arrows mark the uterus. The small arrows mark the vagina, which is wide and full of blood." },
        { img: "explore/blocked-mri", type: "mri", src: "tani", tell: "From the side. The large white and gray shape is the vagina full of blood." } ] },
      { id: "born", name: "Born with differences", line: "Different shapes of the uterus.", pics: [
        { img: "born/real-3d", type: "us", src: "jay", title: "3D ultrasound", tell: "Six shapes, with names on each one. The light part is the space inside." },
        { img: "explore/didelphys-mri", type: "mri", src: "dixit", title: "Two uteruses", tell: "Each side has its own uterus, seen as two gray ovals below the bladder." },
        { img: "explore/hsg-bicornuate", type: "xray", src: "jay", title: "Dye X-ray, heart-shaped", tell: "White dye fills the inside. The two sides spread wide apart." },
        { img: "explore/hsg-septate", type: "xray", src: "jay", title: "Dye X-ray, wall inside", tell: "The two sides are close together, like a narrow V." } ] }
    ]
  },

  // Early and late periods, both age groups.
  // Facts checked against sources.periods on 30 Nov 2026. No weight or diet advice.
  periods: {
    link: "Early and late periods",
    heading: "Early and late periods",
    intro: ["Bodies start at different times.", "The middle age for a first period is between 12 and 13. Earlier or later can still be healthy."],
    timeHeading: "Ages to know",
    time: [
      { age: "Before 8", text: "Breasts growing this early needs a check.", flag: true },
      { age: "Before 9½", text: "A period this early needs a check.", flag: true },
      { age: "12 to 13", text: "The middle age for a first period." },
      { age: "13", text: "No breast growth yet needs a check.", flag: true },
      { age: "15", text: "No period yet needs a check, or 3 years after breasts start to grow, whichever comes first.", flag: true }
    ],
    pickHeading: "Which one is you?",
    pickAsk: "Tap one. Nothing you tap is saved.",
    picks: [
      { id: "early", label: "It started early", lines: ["If it came before 9½, ask an adult to take you to a doctor.", "In most girls doctors find no cause."] },
      { id: "late", label: "It has not started", lines: ["Under 15 is usually fine if your breasts have started to grow.", "See a doctor if you are 13 and your breasts have not started to grow.", "See a doctor if you are 15, or if it has been 3 years since your breasts started to grow.", "See a doctor sooner if your belly hurts every month."] },
      { id: "stop", label: "It started, then stopped", lines: ["In the first year, gaps are common.", "Tell a doctor if you go more than 3 months without one."] }
    ],
    early: {
      heading: "When it comes early",
      younger: ["Doctors call it early puberty, or precocious puberty.", "In most girls with it, doctors find no cause.", "It can make you grow fast at first and stop growing sooner.", "There is medicine that can pause it. Not everyone needs it.", "It can feel lonely to be the first one. You did not cause it."],
      older: ["Doctors call it precocious puberty. It means breasts before 8 or a period before 9½.", "In most girls doctors find no cause. Sometimes it comes from an ovarian cyst, hormones from outside the body, or something in the brain, so doctors check.", "Bones can finish growing sooner, so some girls end up shorter.", "There is medicine that can pause it. Not everyone needs it."],
      kindsHeading: "Kinds",
      kinds: ["Central: the brain's signals start early. This is the more common kind.", "Peripheral: hormones come from somewhere else, like an ovary.", "Incomplete: only breasts or only body hair start early."],
      testsHeading: "What a doctor may do",
      tests: ["Look at how you are growing", "An X-ray of your hand to see how your bones are growing", "Blood tests", "Sometimes an ultrasound over the belly or an MRI of the head"]
    },
    late: {
      heading: "When it comes late",
      younger: ["Sometimes being late runs in the family.", "Stress, a lot of sport, or not eating enough can hold periods back.", "Sometimes there is a blockage, so the blood cannot come out. A clue is belly pain every month with no period."],
      older: ["Running late can be a family pattern.", "Stress, a lot of exercise, or not eating enough is a common reason. In one specialist clinic it was behind about half of late first periods.", "A hormone condition, like PMOS or a thyroid problem.", "A difference you were born with, like no uterus or a blockage. Belly pain every month with no period is a clue.", "Ovaries that stop working early. This is rare, about 1 in 10,000 by age 20.", "Doctors check for pregnancy too."]
    },
    stop: {
      heading: "When it stops",
      younger: ["Gaps are common in the first year.", "Stress, a lot of sport, or not eating enough can stop periods.", "If there are more than 3 months between periods, tell an adult and see a doctor."],
      older: ["In the same specialist clinic, stress, a lot of exercise, or not eating enough was behind about 7 in 10 stopped periods.", "It can happen even if you look healthy. You do not have to have an eating disorder.", "If it goes on for long, it can weaken your bones.", "PMOS and pregnancy are other common reasons."]
    },
    kind: "If food, exercise or your body take up a lot of your thoughts, tell a doctor, a counselor or an adult you trust.",
    todo: {
      heading: "What you can do",
      items: ["Write down the first day of each period.", "Ask when periods started for your mother or sisters.", "Tell a doctor about big changes in stress, sport or eating.", "Ask: \"Is this still in the usual range for me?\""]
    }
  },

  // Fibroids, ages 14 to 18.
  fibroids: {
    link: "Fibroids",
    heading: "Fibroids",
    intro: ["Fibroids are growths of muscle in the uterus. They are not cancer.", "They are very rare in teens, and common in adult women. You may know someone who has them."],
    drawing: { img: "uterus/fibroid-drawing", alt: "Drawing of a uterus cut open with several round fibroids in different places: in the wall, bulging inside, and on the outer edge.", cap: "Fibroids can grow in different places, and there can be more than one." },
    kindsHeading: "Where they grow",
    kinds: [
      { name: "Bulging inward", med: "Submucosal", img: "uterus/fibroid-in", tell: "The arrow points to a dark, round fibroid pushing into the space inside the uterus." },
      { name: "Inside the space", med: "Pedunculated, on a stalk", img: "uterus/fibroid-inside", tell: "The arrows point to three fibroids in the space inside the uterus. There are many others around them." },
      { name: "In the wall, and bulging outward", med: "Intramural and subserosal", img: "uterus/fibroid-wall", tell: "The arrowhead marks one in the wall. The black arrow marks a small one on the outer side. The white arrow marks one bulging inward." }
    ],
    kindsNote: "These are MRI pictures of adult women.",
    commonHeading: "How common",
    commonAsk: "In a US study of 996 women aged 25 to 45, fibroids were found in:",
    common: [{ place: "All women", n: "20 in 100" }, { place: "Black women", n: "36 in 100" }, { place: "Chinese women", n: "22 in 100" }, { place: "Hispanic women", n: "13 in 100" }, { place: "White women", n: "11 in 100" }],
    commonNote: "If fibroids run in your family, tell your doctor.",
    signs: { heading: "What you might notice", items: ["Heavy or long periods", "Feeling very tired, from losing blood (anemia)", "Pain or pressure in the belly or back", "Needing to pee often", "Constipation"], note: "Most people with fibroids notice nothing. About 3 in 10 have symptoms." },
    why: { heading: "Why they grow", lines: ["Estrogen and progesterone both make fibroids grow. Some hormone medicines can still make the bleeding lighter.", "Doctors are still learning why some people get them."] },
    teen: { heading: "A teen with a fibroid", lines: ["A 13-year-old felt bloated. An ultrasound and an MRI found one large fibroid.", "Doctors took it out with keyhole surgery. Cases like this are extremely rare."],
      pics: [{ img: "uterus/fibroid-teen-us", label: "Ultrasound", alt: "Ultrasound of a large gray fibroid, about 10 centimeters wide." }, { img: "uterus/fibroid-teen-mri", label: "MRI", alt: "MRI from the side showing a very large round fibroid that fills the lower belly." }] },
    treat: { heading: "What doctors can do", lines: ["Many fibroids only need to be watched.", "The choice depends on size, place, symptoms and what the person wants.", "Fibroids are very rare in teens, so most of this comes from studies of adults."],
      cards: [
        { name: "Watching", med: "No treatment for now",
          how: "The doctor checks from time to time if the fibroid is growing.",
          help: "Small fibroids that cause no trouble often need no treatment.",
          watch: ["Go back if you bleed more, hurt more, or your belly gets bigger.", "Get help right away for sudden, very bad pain."] },
        { name: "Pain medicines", med: "Ibuprofen, naproxen", side: "pain:",
          how: "They lower prostaglandins, which make the uterus squeeze and hurt.",
          help: "They can ease the cramps.",
          watch: "They can upset your stomach or make it bleed. If your periods are very heavy, check with a doctor first. The Period pain page has the safety rules." },
        { name: "Tranexamic acid", med: "For heavy bleeding, no hormones in it",
          how: "It keeps clots from breaking down too fast, so you bleed less.",
          help: "In studies of heavy periods, it cut the bleeding by about 40 percent. It does not shrink fibroids.",
          watch: ["It is not for people who have had blood clots or have a higher risk of them, and the US label says not to take it with the combined pill, patch or ring.", "Stop it and get help right away if your sight changes, if a leg swells and hurts, or if you have chest pain."],
          day: "You take it only during your period, for up to 5 days." },
        { name: "Hormone medicines", med: "Combined pill, progestin pills or a hormonal IUD", side: "bc:",
          how: "They thin the lining of the uterus, so there is less to bleed.",
          help: "They make periods lighter. In one study, women with a hormonal IUD bled about 90 percent less after 3 months. These medicines do not shrink fibroids much.",
          watch: ["Bleeding between periods is common at first. An IUD may not fit if a fibroid changes the shape of the space inside the uterus.", "If your mood drops, tell someone and call the doctor.", "Kinds with estrogen can, in rare cases, cause a blood clot. Tell the doctor first if you have had one, if you smoke, or if you get migraines that change your sight. Other kinds have no estrogen.", "Get help right away for a swollen, painful leg, chest pain or trouble breathing."] },
        { name: "Medicines that shrink fibroids", med: "GnRH medicines",
          how: "They stop your periods and bring estrogen down very low.",
          help: "They can shrink fibroids, often to make an operation easier. The fibroids usually grow back after you stop.",
          watch: ["They can cause hot flashes and thin your bones, so they are not used for long.", "If your mood drops, tell someone and call the doctor right away. If you feel hopeless or think about hurting yourself, call or text 988 in the US.", "They are not birth control."] },
        { name: "Taking out the fibroids", med: "Myomectomy",
          how: "A surgeon takes out the fibroids and leaves the uterus.",
          help: "It is the operation doctors choose for teens, because you keep your uterus and may still have children one day.",
          watch: "Bleeding, infection, and scars inside that may affect pregnancy later. New fibroids can grow." },
        { name: "Other procedures", med: "Mostly for adults",
          how: ["Embolization blocks the blood flow to a fibroid, so it shrinks.", "Hysterectomy takes out the whole uterus. It is for when other treatments have not worked."],
          watch: ["Doctors are not sure how embolization affects pregnancy later.", "You cannot get pregnant after a hysterectomy."] }
      ] },
    wait: { heading: "If you wait", lines: ["Small fibroids often cause no trouble, and many never need treatment.", "If they make your periods heavy, losing that much blood can cause anemia, which makes you tired."] },
    todo: { heading: "What you can do", items: ["Tell a doctor if you need a new pad or tampon more often than every 2 hours, pass clots the size of a quarter or bigger, or bleed for more than 7 days.", "If you soak one every hour for more than 2 hours in a row, or feel dizzy or faint, get help right away.", "Ask if you should be checked for anemia.", "Ask: \"Could it be fibroids, adenomyosis, or both?\""] },
    credit: "Typical uterus: Blausen.com staff (2014), Medical gallery of Blausen Medical, CC BY 3.0, cropped. Fibroid drawing: Blausen Medical, CC BY-SA 4.0, cropped. MRI of the kinds: Donnez J and Dolmans MM (2016), Human Reproduction Update, CC BY 4.0, cropped. Teen scans: Morita N et al. (2019), Medicine, CC BY 4.0, cropped.",
    creditLinks: [
      { label: "Typical uterus", url: "https://commons.wikimedia.org/wiki/File:Blausen_0399_FemaleReproSystem_01.png" },
      { label: "Blausen", url: "https://commons.wikimedia.org/wiki/File:Uterine_Fibroids.png" },
      { label: "Donnez 2016", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5853598/" },
      { label: "Morita 2019", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6919386/" }
    ]
  },

  // Adenomyosis, ages 14 to 18.
  adeno: {
    link: "Adenomyosis",
    heading: "Adenomyosis",
    intro: ["Adenomyosis is when the lining of the uterus grows into the muscle wall.", "Doctors used to think only older women had it. Scans now show it in some teens too."],
    drawing: { img: "explore/adeno-drawing", alt: "Drawing of a uterus cut open with dark spots of lining inside the muscle wall.", cap: "The dark spots are lining inside the muscle." },
    kindsHeading: "Kinds seen in teens",
    kinds: [
      { name: "Diffuse", img: "uterus/adeno-diffuse", tell: "Spread out along the inner wall." },
      { name: "Focal", img: "uterus/adeno-focal", tell: "In one spot." },
      { name: "Cystic", img: "uterus/adeno-cystic", tell: "A small cyst in the wall. It can hurt a lot even when it is small." }
    ],
    signs: { heading: "What you might notice", items: ["Very painful periods", "Heavy periods", "Pain in the pelvis at other times"], note: "About a third of people with it notice nothing." },
    teens: { heading: "In teens", lines: ["In a study of 267 teens with severe period pain, 47 had signs of it. That is about 18 in 100.", "Those were teens who already had bad pain, so it is less common in teens overall.", "About half of people with adenomyosis also have endo."] },
    diff: { heading: "Adenomyosis or a fibroid?", lines: ["A fibroid is a lump with a clear edge.", "Adenomyosis is mixed into the wall, so its edges are hard to see."],
      pics: [{ img: "explore/adeno-mri", label: "Adenomyosis: no clear edge", alt: "MRI from the side of a uterus with a thick, dark wall with blurry edges." }, { img: "uterus/fibroid-in", label: "Fibroid: clear edge", alt: "MRI from the side of a uterus with one dark, round fibroid with a clear edge." }] },
    tests: { heading: "How doctors look for it", lines: ["Ultrasound comes first.", "MRI helps when the ultrasound is not clear, or when endo or a difference you were born with might be there too."] },
    treat: { heading: "What doctors can do", lines: ["What helps is different for each person.", "Most of what doctors know comes from adults, so they start with the gentler treatments in teens.", "Doctors try to avoid surgery on the uterus in teens."],
      cards: [
        { name: "Pain medicines", med: "Ibuprofen, naproxen", side: "pain:",
          how: "They lower prostaglandins, which make the uterus squeeze and hurt.",
          help: "They are often the first step for cramps.",
          watch: "They can upset your stomach or make it bleed. If your periods are very heavy, check with a doctor first. The Period pain page has the safety rules." },
        { name: "Hormone medicines", med: "Combined pill, patch or ring, progestin-only kinds, or a hormonal IUD", side: "bc:",
          how: "They thin the lining of the uterus, so periods get lighter and less painful.",
          help: "They are the usual treatment for teens with adenomyosis.",
          watch: ["Bleeding between periods is common at first.", "If your mood drops, tell someone and call the doctor.", "Kinds with estrogen can, in rare cases, cause a blood clot. Tell the doctor first if you have had one, if you smoke, or if you get migraines that change your sight. Other kinds have no estrogen.", "Get help right away for a swollen, painful leg, chest pain or trouble breathing."],
          day: "It can take 2 to 3 months to work. Go back if it has not helped by then, or sooner if you feel worse." },
        { name: "Tranexamic acid", med: "For heavy bleeding, no hormones in it",
          how: "It keeps clots from breaking down too fast, so you bleed less.",
          help: "It makes heavy periods lighter.",
          watch: ["It is not for people who have had blood clots or have a higher risk of them, and the US label says not to take it with the combined pill, patch or ring.", "Stop it and get help right away if your sight changes, if a leg swells and hurts, or if you have chest pain."],
          day: "You take it only during your period, for up to 5 days." },
        { name: "Stronger hormone medicines", med: "GnRH medicines", side: "endo:",
          how: "They bring estrogen down very low.",
          help: "They are only for teens who did not get better with the other medicines.",
          watch: ["They can make bones thinner, so doctors add a little hormone to protect them.", "If your mood drops, tell someone and call the doctor right away. If you feel hopeless or think about hurting yourself, call or text 988 in the US.", "They are not birth control. The page What endo looks like explains the other risks."] },
        { name: "Taking out one painful spot", med: "Surgery for a cyst or an adenomyoma",
          how: "A surgeon takes out the spot and leaves the uterus.",
          help: "This is rare in teens. It is for one clear spot that still hurts after medicine.",
          watch: "The pain and the spots can come back. Scars inside may affect pregnancy later." }
      ] },
    wait: { heading: "If you wait", lines: ["Doctors do not know yet how adenomyosis changes over time in teens. In adults it tends to get worse, so go back if yours does.", "Heavy periods can use up your iron and lead to anemia, which makes you tired."] },
    todo: { heading: "What you can do", items: ["Tell a doctor about both the pain and the bleeding.", "Tell them if you need a new pad or tampon more often than every 2 hours, pass clots the size of a quarter or bigger, or bleed for more than 7 days.", "If you soak one every hour for more than 2 hours in a row, or feel dizzy or faint, get help right away.", "Ask: \"Could this be adenomyosis as well as endo?\"", "Ask to be checked for anemia if your periods are heavy."] },
    credit: "Typical uterus: Blausen.com staff (2014), Medical gallery of Blausen Medical, CC BY 3.0, cropped. Drawing: DBCLS Togo Picture Gallery, CC BY 4.0. Kinds: Yang S et al. (2026), Int J Med Sci, made in BioRender, CC BY 4.0, cropped. MRI: Agostinho L et al. (2017), Insights into Imaging, CC BY 4.0, and Donnez J and Dolmans MM (2016), Human Reproduction Update, CC BY 4.0.",
    creditLinks: [
      { label: "Typical uterus", url: "https://commons.wikimedia.org/wiki/File:Blausen_0399_FemaleReproSystem_01.png" },
      { label: "DBCLS", url: "https://commons.wikimedia.org/wiki/File:202503_Adenomyosis.svg" },
      { label: "Yang 2026", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13685038/" },
      { label: "Agostinho 2017", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5707223/" },
      { label: "Donnez 2016", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5853598/" }
    ]
  },

  // Period pain, both age groups. Facts were
  // checked against sources.painPage on 30 Nov 2026. No doses on purpose.
  // "flag" on a pick: "cause" = can mean another cause, "life" = it gets in the way.
  // Treatment cards. Every treatment has the same lines in the same order, so they are easy to compare. Added 28 Dec 2026 to
  // fill the gaps the DISCERN check found: how each treatment works, how well, what can go wrong, and what happens if you wait.
  // A line is left out when no good source says it. No doses. The sources are in each page's own list.
  ways: { hint: "Tap a treatment to see how it works and what to watch for.", how: "How it works", help: "How it can help", watch: "What to watch for", day: "Day to day" },

  painPage: {
    link: "Period pain",
    heading: "Period pain",
    intro: ["Some cramping is common.", "Pain that keeps you from school, sleep or things you enjoy should be checked."],
    commonHeading: "How common",
    common: [{ place: "Teens with some period pain", n: "70 to 93 in 100" }, { place: "Teens who miss school because of it", n: "20 to 40 in 100" }],
    commonNote: "A lot of people have it, and doctors are told not to brush it off as normal.",
    kindsHeading: "Two kinds",
    kinds: [
      { name: "Pain from the period itself", med: "Primary dysmenorrhea", lines: ["There is no other cause.", "It often starts 6 to 12 months after your first period.", "It comes just before or with the bleeding, and is worst in the first day or two."] },
      { name: "Pain with another cause", med: "Secondary dysmenorrhea", lines: ["Something else is behind it, like endo or a blockage.", "It often shows up a year or more after your first period, and gets worse.", "It can come in the middle of your cycle, or on any day.", "Bleeding may be heavy, or come at odd times."] }
    ],
    kindsNote: "Some causes hurt from the very first period. If it is bad, you do not have to wait.",
    say: {
      heading: "Put your pain into words",
      ask: "Tap all that fit. It writes a few lines you can show a doctor. Nothing you tap is saved.",
      groups: [
        { id: "feels", label: "It feels", start: "My pain feels", opts: [{ t: "cramping" }, { t: "sharp" }, { t: "burning" }, { t: "pulling" }, { t: "aching" }, { t: "like pressure" }] },
        { id: "when", label: "It comes", start: "It comes", opts: [{ t: "just before my period" }, { t: "in the first 2 days" }, { t: "all through my period" }, { t: "in the middle of my cycle", flag: "cause" }, { t: "on other days too", flag: "cause" }] },
        { id: "does", label: "It makes me", start: "It makes me", opts: [{ t: "miss school", flag: "life" }, { t: "stop sports or plans", flag: "life" }, { t: "wake up at night", flag: "life" }, { t: "feel sick or throw up", flag: "life" }] },
        { id: "meds", label: "Pain medicine", start: "Pain medicine", one: true, opts: [{ t: "helps a lot" }, { t: "helps a little", flag: "cause" }, { t: "does not help", flag: "cause" }, { t: "is something I have not tried" }] },
        { id: "time", label: "Over time", start: "Over time it is", one: true, opts: [{ t: "about the same" }, { t: "getting worse", flag: "cause" }, { t: "getting better" }] }
      ],
      and: "and",
      empty: "Your lines will show up here.",
      life: "This gets in the way of your life, so it is worth a doctor's visit.",
      cause: "Pain like this can have another cause. Ask a doctor to look for one."
    },
    why: {
      heading: "Why it hurts",
      younger: ["Your body makes chemicals called prostaglandins. They tell the uterus to squeeze.", "Squeezing pushes the lining out. Strong squeezing hurts.", "The same chemicals can give you a headache or upset your stomach."],
      older: ["The lining makes chemicals called prostaglandins. They make the uterus squeeze.", "They also narrow the blood vessels, so for a moment the muscle gets less blood.", "They can also cause headaches, nausea, bloating, throwing up and diarrhea."]
    },
    nerves: {
      heading: "Why other places hurt too",
      img: "pain/nerves",
      alt: "Drawing of a colon, a bladder and a uterus with ovaries. Colored lines, which are nerves, run from each one and meet at the same small hubs.",
      cap: "The colored lines are nerves. They meet at the same hubs.",
      younger: ["Your uterus, bladder and bowel (colon) share nerve routes.", "So pain from one can feel like it comes from another.", "Your pain is real, even when it moves around."],
      older: ["Your uterus, bladder and bowel (colon) share nerve routes.", "So pain from one can feel like it comes from another. This may be one reason many people with endo also have bladder or gut trouble.", "After a long time, nerves can get extra sensitive. Pain can then stay even after endo has been removed."]
    },
    helps: {
      heading: "What can help",
      younger: ["Heat on your belly or back.", "Moving your body, if you can.", "Pain medicine. Ask an adult first, and never take it on your own.", "Telling someone, so you can rest when you need to."],
      older: ["There is more than one way to ease cramps. If one does not help enough, another one may."],
      cards: [
        { name: "Heat", med: "A heating pad, hot water bottle or heat patch",
          how: "Warmth brings more blood to the area, which can relax the cramps.",
          help: "In two trials it worked about as well as ibuprofen. It can start to help the same day.",
          watch: "Wrap a heating pad or hot water bottle in a towel, so it does not burn you. Do not fall asleep on it.",
          day: "A warm bath or shower can help too. Stick-on heat patches fit under your clothes at school." },
        { name: "Pain medicines", med: "Ibuprofen, naproxen. Doctors call them NSAIDs",
          how: "Your body makes prostaglandins, which make the uterus squeeze. These medicines lower them.",
          help: "In studies, about half of the women who took one got good relief, compared with about 2 in 10 who took a dummy pill. No kind has been shown to work better than the others.",
          watch: "They can upset your stomach or make it bleed. First read \"Taking ibuprofen safely\" on this page.",
          day: "They work best when you start 1 to 2 days before a period you can predict, or at the first sign of pain. Most people need them for only the first 1 or 2 days of a period." },
        { name: "Hormone medicines", med: "The pill, patch, ring, shot, implant or hormonal IUD", side: "bc:",
          how: "They keep the lining of the uterus thin. A thin lining makes fewer prostaglandins, so there is less cramping and less blood.",
          help: "In studies, about 4 to 6 in 10 women had less pain on the combined pill, compared with about 3 in 10 without it.",
          watch: ["Bleeding between periods is common at first. Some people get headaches or feel sick.", "If your mood drops, tell someone and call the doctor.", "Kinds with estrogen can, in rare cases, cause a blood clot. Tell the doctor first if you have had one, if you smoke, or if you get migraines that change your sight. Other kinds have no estrogen.", "Get help right away for a swollen, painful leg, chest pain or trouble breathing."],
          day: "It can take 2 to 3 months to work. Go back if it has not helped by then, or sooner if you feel worse." },
        { name: "Moving your body", med: "Walking, swimming, dancing, yoga",
          how: "Exercise helps your body make natural chemicals that block pain.",
          help: "In small studies, people who moved for 45 to 60 minutes, 3 times a week, all month long, had less pain. Gentle kinds like yoga helped too.",
          watch: "Do what feels OK. You do not have to exercise through bad pain." },
        { name: "TENS", med: "Small pulses through pads on your skin",
          how: "The pulses may stop pain messages from reaching your brain.",
          help: "It may ease cramps. The studies are small, and it does not work for everyone. Acupuncture is still being studied too.",
          watch: "Do not use it if you have a pacemaker or epilepsy, or if you could be pregnant. Do not use it while you sleep or in the bath." }
      ]
    },
    // Added 28 Dec 2026, from the US labels for ibuprofen and acetaminophen. No doses.
    safe: {
      heading: "Taking ibuprofen safely",
      lines: [
        "Follow the label. Taking it with food can be easier on your stomach.",
        "Do not take it if a pain medicine has ever given you a rash, hives, swelling or trouble breathing.",
        "Check with a doctor first if your periods are very heavy, or if you have asthma, high blood pressure, a bleeding problem, or heart, liver, kidney or stomach problems.",
        "Check first too if you could be pregnant or take other medicines.",
        "Do not take aspirin if you are under 16, or if you have the flu or chickenpox, unless a doctor tells you to. In rare cases it can make teens very sick.",
        "Do not take two medicines of this kind together, like ibuprofen and naproxen. That makes bleeding in the stomach more likely.",
        "If you cannot take it, ask a doctor or pharmacist about acetaminophen (paracetamol). Never take more than the label says, because too much can badly hurt your liver. Some period medicines already have it in them, so check the label."
      ],
      urgent: "Stop taking ibuprofen and get help right away if you get a rash, a swollen face or trouble breathing, if your poop is black or bloody, if you throw up blood, or if you feel faint."
    },
    better: {
      heading: "If it does not get better",
      younger: ["Go back to the doctor.", "If treatment has not helped after 3 months, they should try something else or look for another cause.", "You can say: \"It still hurts. What else could it be?\""],
      older: ["If treatment has not helped after 3 months, go back to your doctor. They should try something else or look for another cause.", "In teens, the cause they find most is endo.", "You usually do not need an exam inside your body to start treatment for cramps.", "You can say: \"I have tried this for 3 months and it still hurts. What else could it be?\"", "You can also ask to see a gynecologist who treats teens. The UK guideline for doctors says under-18s who may have endo should be sent to one, or to an endo center."]
    },
    wait: { heading: "If you wait", lines: ["Bad pain that comes back month after month may make your nerves more sensitive to pain. Doctors are still studying this.", "If something like endo is the cause, waiting means it takes longer to find."] },
    life: { heading: "School, sport and friends", lines: ["Period pain makes many teens miss school. In a large review of studies in young women, 4 in 10 also found it harder to focus in class.", "A treatment is working when you can go to school, sleep and do the things you enjoy.", "Ask the school nurse where you can lie down, and what the rules are for taking pain medicine at school."] },
    causes: {
      heading: "Where else it can come from",
      list: [
        { side: "endo:", line: "The cause found most in teens" },
        { side: "adeno:", line: "When periods are heavy as well as painful" },
        { side: "born:", line: "A blockage, or a uterus that formed differently" },
        { side: "gut:", line: "When it hurts to poop, or your shoulder hurts" },
        { side: "explore:", line: "Cysts and a twisted ovary are in here" },
        { side: "fibroids:", line: "Very rare in teens" },
      { side: "sti:", line: "A pelvic infection (PID) can cause pelvic pain" }
      ]
    },
    urgent: "Get help right away for sudden, very bad pain, pain with a fever, or if you faint. Also go for sudden, strong pain low in your belly that is not like your usual cramps, or is much worse. It can be on one side or all over, and you may throw up. Go even if the pain comes and goes. It can be a twisted ovary.",
    todo: {
      heading: "What you can do",
      items: ["Keep a calendar: the day, how bad it is from 0 to 10, and what it stopped you doing.", "Write down what you took and if it helped.", "Tell them where it hurts, not only that it hurts.", "Ask: \"When should I come back if this does not work?\""]
    },
    credit: "Drawing: Maddern J et al. (2020), Frontiers in Cellular Neuroscience, CC BY 4.0. Cropped, with the spine and nerve names left out.",
    creditLinks: [{ label: "Maddern 2020", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7573391/" }]
  },

  // Hormones, ages 14 to 18. Facts were checked
  // against sources.hormones on 30 Nov 2026.
  hormones: {
    link: "Hormones",
    heading: "Hormones",
    intro: ["Hormones are messages that travel in your blood.", "\"It's hormonal\" can mean many things, because different problems come from different hormones."],
    mainHeading: "Who does what",
    main: [
      { name: "Estrogen", line: "Builds up the lining of the uterus and helps keep bones strong." },
      { name: "Progesterone", line: "Rises after an egg is released and gets the lining ready. When it falls, a period starts." },
      { name: "LH and FSH", line: "Signals from the brain to the ovaries. They help an egg grow and be released." },
      { name: "Androgens", line: "Hormones like testosterone. Everyone has some." },
      { name: "Insulin", line: "Controls the sugar in your blood. Extra insulin can make the ovaries make more androgens." },
      { name: "Thyroid hormone", line: "Sets how fast your body works." },
      { name: "Prolactin", line: "Helps the body make milk. Too much can stop periods." }
    ],
    month: {
      heading: "One cycle, step by step",
      steps: ["Your period comes. Estrogen and progesterone are low.", "Estrogen rises. An egg grows and the lining gets thicker.", "LH jumps, and the ovary lets the egg go.", "Progesterone rises and gets the lining ready.", "If there is no pregnancy, both fall, and the next period comes."],
      img: "hormones/cycle",
      alt: "Line chart of one 28-day cycle. Estrogen rises to a peak near day 14, dips, and rises again. LH and FSH peak near day 15. Progesterone is low, then rises after day 14 and falls at the end.",
      cap: "A textbook 28-day cycle.",
      keys: ["Follicular: the days before an egg is released", "Ovulation: the egg is released", "Luteal: the days after"]
    },
    vary: {
      heading: "Healthy cycles can look different",
      lines: ["Solid lines are estrogen. Dashed lines are progesterone."],
      pics: [
        { img: "hormones/lengths", ratio: "540/850", alt: "Three line charts: a shorter cycle of about 3 weeks, a 28-day cycle, and a longer cycle of about 5 weeks. In each one, estrogen peaks first and progesterone rises later.", cap: "Three healthy lengths, from about 3 to 5 weeks." },
        { img: "hormones/levels", ratio: "534/382", alt: "Line chart of three cycles with the same shape but lower, middle and higher levels of estrogen and progesterone.", cap: "Three healthy cycles with lower, middle and higher levels." }
      ],
      note: "These are adult cycles. In the first years after a first period, cycles can be even less regular."
    },
    dom: {
      heading: "What people mean by \"estrogen dominance\"",
      lines: ["You may see these words online. They mean there is too much estrogen, or not enough progesterone to balance it.", "Some doctors use the words too. Others say \"unopposed estrogen.\"", "The words do not say why it is happening, so the next question is what is causing it.", "One blood test may not show it if you have periods, because estrogen goes up and down all month.", "Endo, adenomyosis and fibroids react to estrogen. In endo, the spots themselves can keep estrogen active, and they may not listen well to progesterone. Doctors call that progesterone resistance.", "Many other hormone problems have nothing to do with too much estrogen. In some, estrogen is too low.", "Ask a doctor before you buy a hormone test, cream or supplement."]
    },
    pickHeading: "Which hormone is it?",
    pickAsk: "Tap one to compare.",
    labels: { what: "Hormones", est: "Estrogen's part", notice: "What you might notice", check: "How doctors check" },
    picks: [
      { id: "endo", label: "Endo", side: "endo:", what: "Estrogen and progesterone.", est: "Endo needs estrogen to grow. The spots may not listen well to progesterone.", notice: "Pain with your period or at other times, and gut or bladder pain.", check: "Your story, a scan, and sometimes keyhole surgery. A hormone blood test cannot show it." },
      { id: "adeno", label: "Adenomyosis", side: "adeno:", what: "Estrogen and progesterone.", est: "The tissue has a lot of estrogen activity and listens less to progesterone.", notice: "Heavy, painful periods.", check: "Ultrasound first, and MRI if it is not clear." },
      { id: "fibroids", label: "Fibroids", side: "fibroids:", what: "Estrogen and progesterone.", est: "Both make fibroids grow. They are very rare in teens.", notice: "Heavy or long periods, or pressure in the belly.", check: "Ultrasound first." },
      { id: "pmos", label: "PMOS (PCOS)", side: "pmos:", what: "Androgens, insulin and LH.", est: "Too much estrogen is not the main problem. When no egg is released, progesterone stays low.", notice: "Periods that are far apart, acne, or extra hair.", check: "Your periods, signs of androgens, and a blood test. In teens, ultrasound is not used to find it." },
      { id: "energy", label: "Not enough energy", side: "periods:", what: "The brain sends weaker LH and FSH signals.", est: "Estrogen is low, which can weaken bones.", notice: "Periods stop or do not start. Stress, a lot of sport or not eating enough can be behind it. You can look healthy.", check: "Your story and blood tests." },
      { id: "thyroid", label: "Thyroid", what: "Thyroid hormone.", est: "The problem starts in the thyroid, a gland in your neck.", notice: "Changes in your period. In one study of adult women, 33 in 100 with a clearly underactive thyroid had heavy periods, compared with 6 in 100 without thyroid disease.", check: "A blood test." },
      { id: "prolactin", label: "High prolactin", what: "Prolactin.", est: "The problem starts in the pituitary, a small gland in the brain.", notice: "Irregular or missing periods, headaches, or milk from your nipples.", check: "A blood test, and sometimes a scan of the head." },
      { id: "poi", label: "Ovaries that stop early", what: "Estrogen and FSH.", est: "Estrogen is low, and FSH from the brain is high.", notice: "Periods change or stop for 4 months or more. It is rare in teens.", check: "An FSH blood test. Doctors sometimes repeat it a month later to be sure." },
      { id: "pmdd", label: "PMDD", what: "The rise and fall of hormones before a period.", est: "It is found by tracking mood, not by an estrogen test.", notice: "Feeling very low, anxious or angry before a period, and better within the first week after it starts. It affects about 2 to 3 in 100 people. If you feel hopeless, call or text 988 in the US.", check: "Writing down your mood every day for two cycles." }
    ],
    readMore: "Read more",
    todo: {
      heading: "What you can do",
      items: ["Write down your symptoms next to the dates of your period.", "Ask: \"Which hormone do you think it is, and how can we check?\"", "Ask: \"Does it matter which day of my cycle the blood test is on?\"", "Tell them about every medicine, cream and supplement you use."]
    },
    credit: "Charts: D'Souza AC et al. (2023), Journal of Applied Physiology, CC BY 4.0. Cropped, with our own labels.",
    creditLinks: [{ label: "D'Souza 2023", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10979803/" }]
  },

  // Birth control, ages 14 to 18. Facts were
  // checked against sources.bc on 30 Nov 2026. No doses and no "take this one."
  // "cdc" holds the CDC 2024 category for each kind, in the order of "kindNames":
  // 1 no limits, 2 usually OK, 3 usually not, 4 do not use, 0 not rated.
  // To hide this page (some schools limit contraception content), set "off" to true.
  bc: {
    off: false,
    link: "Birth control",
    heading: "Birth control",
    intro: ["Birth control can prevent pregnancy. Doctors also use it for pain, heavy bleeding, acne and more, so people who are not having sex use it too.", "The kinds are very different. One kind can help a problem that another kind makes worse.", "No kind works for everyone. This page helps you ask, and a doctor helps you choose."],
    famHeading: "Three groups",
    fam: [
      { name: "Estrogen and progestin", line: "The combined pill, the patch and the ring." },
      { name: "Progestin only", line: "The progestin-only pill, the implant, the shot and the hormonal IUD. Progestin acts like progesterone." },
      { name: "No hormones", line: "The copper IUD and condoms." }
    ],
    pickHeading: "What is going on for you?",
    pickAsk: "Tap one. Nothing you tap is saved.",
    groups: [{ id: "help", label: "I want help with" }, { id: "safe", label: "I have, or might have" }],
    labels: { can: "What can help", limit: "Good to know", careful: "Be careful with", ask: "Ask" },
    cdcLabel: "CDC safety rating",
    kindNames: ["Copper IUD", "Hormonal IUD", "Implant", "Shot", "Progestin-only pill", "Combined pill, patch or ring"],
    rates: ["Not rated", "No limits", "Usually OK", "Usually not", "Do not use"],
    cdcNote: "The rating is about how safe each kind is with this. It does not say how well it treats it.",
    cdcNone: "The CDC list has no rating for this one.",
    picks: [
      { id: "cramps", group: "help", side: "pain:", label: "Painful periods", can: "All the kinds with hormones can ease cramps.", careful: "The copper IUD can make cramps and bleeding worse.", limit: "Pain medicine is usually tried first.", ask: "\"If this does not help in 3 months, could it be endo?\"", cdc: [2,1,1,1,1,1] },
      { id: "endo", group: "help", side: "endo:", label: "Endo", can: "Combined kinds, progestin pills and the hormonal IUD are the first hormone treatments doctors use for teens. The shot is used too, but it can make bones thinner.", limit: "They do not help everyone. Depending on the study, 11 to 33 in 100 people got no relief, and progesterone resistance is one reason. They calm endo and do not remove it, so pain can come back after stopping.", careful: "The copper IUD can make cramps and bleeding worse.", ask: "\"If this one does not help, what would we try next, and when?\"", cdc: [2,1,1,1,1,1] },
      { id: "heavy", group: "help", label: "Heavy bleeding", can: "Combined kinds, the hormonal IUD and the shot can make bleeding lighter. So can tranexamic acid, a medicine with no hormones in it that you take only during your period.", limit: "Bleeding at odd times is common at first with the kinds that have only progestin.", careful: "The copper IUD can make bleeding heavier. Tranexamic acid is not for people who have had blood clots, and the US label says not to take it with the combined pill, patch or ring.", ask: "\"Should I be checked for low iron or a bleeding problem first?\"", cdc: [2,[1,2],2,2,2,1] },
      { id: "pmos", group: "help", side: "pmos:", label: "PMOS, acne or extra hair", can: "Combined kinds lower androgens. They are a first choice for acne and extra hair, and make bleeding regular.", careful: "Progestin-only kinds can cause acne in some people.", ask: "\"If I should not take estrogen, how do we protect the lining of my uterus?\"" },
      { id: "adeno", group: "help", side: "adeno:", label: "Adenomyosis", can: "Combined kinds and progestins are commonly used.", limit: "Most of what doctors know about this comes from adults.", ask: "\"How will we know if it is working?\"" },
      { id: "fibroids", group: "help", side: "fibroids:", label: "Fibroids", can: "Combined pills, progestin pills and the hormonal IUD can make bleeding lighter.", limit: "Combined pills do not shrink fibroids much. Fibroids are very rare in teens.", careful: "If a fibroid changes the shape of the space inside the uterus, an IUD may not fit.", ask: "\"Does my fibroid change the shape inside my uterus?\"", cdc: [2,2,1,1,1,1] },
      { id: "mood", group: "help", label: "Mood before periods", can: "Combined pills with a progestin called drospirenone can help PMDD. The US label says their risk of blood clots may be higher than with some other pills, and that they are not for people with kidney or adrenal problems.", limit: "Studies on birth control and mood do not agree. In one large study from Denmark, depression was more common in teens who used it, and other studies did not find that.", careful: "If your mood drops after you start, tell someone and call the doctor. If you feel hopeless, call or text 988 in the US.", ask: "\"Can I write down my mood before and after I start?\"", cdc: [1,1,1,1,1,1], cdcFor: "depression" },
      { id: "teen", group: "safe", label: "I am under 18", limit: "Age alone is not a reason against any kind.", cdc: [2,2,1,2,1,1] },
      { id: "aura", group: "safe", label: "Migraine with aura", limit: "Aura means changes in sight, feeling or speech around a headache, like zigzag lines or blind spots. Migraine with aura and combined pills are both linked to a higher risk of stroke. The CDC rates the patch and ring the same way as the pills.", ask: "\"Are my headaches migraine with aura?\"", cdc: [1,1,1,1,1,4] },
      { id: "migraine", group: "safe", label: "Migraine, no aura", limit: "Tell the doctor about every kind of headache you get, and if it changes.", cdc: [1,1,1,1,1,2] },
      { id: "famclot", group: "safe", label: "Blood clots in my family", limit: "This means a parent, brother or sister.", ask: "\"Should I be tested for a clotting condition?\"", cdc: [1,1,1,1,1,2] },
      { id: "clot", group: "safe", label: "A clotting condition", limit: "The medical word is thrombophilia. Factor V Leiden is one kind.", cdc: [1,2,2,3,2,4] },
      { id: "bp", group: "safe", label: "High blood pressure", limit: "This rating is for blood pressure that is under control. When it is high, the limits are stricter.", cdc: [1,1,1,2,1,3] },
      { id: "smoke", group: "safe", label: "I smoke", limit: "This rating is for people under 35.", cdc: [1,1,1,1,1,2] },
      { id: "iron", group: "safe", label: "Low iron (anemia)", limit: "Heavy periods are a common reason for low iron.", cdc: [2,1,1,1,1,1] },
      { id: "sickle", group: "safe", label: "Sickle cell disease", limit: "The shot is rated between usually OK and usually not, and it depends on the person.", cdc: [2,1,1,[2,3],1,4] },
      { id: "seizure", group: "safe", label: "Some seizure medicines", limit: "Medicines like carbamazepine and topiramate can make some birth control work less well.", ask: "\"Does my medicine change how this works?\"", cdc: [1,1,2,1,3,3] },
      { id: "lamo", group: "safe", label: "Lamotrigine", limit: "Combined pills can lower the amount of lamotrigine in your body. This rating is for people who take lamotrigine as their only seizure medicine.", ask: "\"Does this change my seizure medicine?\"", cdc: [1,1,1,1,1,3] },
      { id: "shape", group: "safe", label: "A uterus that formed differently", side: "born:", limit: "Some shapes have no space where an IUD can fit. The rating is for those shapes. Pills, the patch, the ring, the implant and the shot do not go in the uterus.", ask: "\"Do I need an MRI before an IUD?\"", cdc: [4,4,0,0,0,0] }
    ],
    kindsHeading: "The kinds, one by one",
    kindsHint: "Tap one to open it.",
    rows: { has: "What is in it", how: "How it works", day: "Day to day", help: "Can help", harm: "Can cause", not: "Usually not for you if", serious: "Serious, to know about", preg: "Pregnancies in a year" },
    pregNote: "Pregnancies are for every 100 people who use it for a year, the way people really use it. With no birth control, it is about 85 in 100. A new kind may not protect you right away, so ask if you need condoms for the first 7 days.",
    kinds: [
      { name: "Combined pill, patch or ring", med: "Estrogen and progestin", img: "bc/pills", alt: "Drawing of an open round pill pack with numbered days.", cap: "One kind of pill pack. Packs look different.", has: "Estrogen and progestin.", how: "It stops your ovaries from letting out an egg. It also keeps the lining of the uterus thin, so periods are lighter and hurt less.", day: "A pill at the same time every day, a patch you change once a week, or a ring that stays in the vagina for 3 weeks. Most people then have a week off and bleed. You can ask about skipping that week.", help: "Cramps, endo pain, heavy bleeding, irregular bleeding, acne, extra hair and PMS.", harm: "Bleeding between periods is common in the first few months. Some people get nausea, headaches, sore breasts or mood changes. If your mood drops, tell someone and call the doctor.", not: ["You have had a blood clot or a meningioma", "You get migraine with aura", "For the patch: your BMI is 30 or more", "For pills with drospirenone: you have kidney or adrenal problems"], serious: ["Blood clots. In a year, about 1 in 10,000 teens gets one without it, and 3 to 4 in 10,000 with it.", "The clot risk is higher with some kinds. In a large UK study, pills with desogestrel added about twice as many clots as pills with levonorgestrel. It may also be higher with drospirenone pills and with the patch.", "Stroke. This is rare. In a large Danish study it happened to about 2 in 10,000 women a year who used no hormones, and about 4 in 10,000 who took combined pills. High blood pressure and smoking raise the risk.", "Meningioma, a tumor in the lining around the brain. It is usually not cancer. The ring and pills with desogestrel add a very small risk after more than a year of use, about 1 more case for every 67,300 women. Europe and the UK added this warning in 2026, so a US leaflet may not have it yet.", "Do not stop on your own. Ask your doctor first."], preg: "About 7 in 100" },
      { name: "Progestin-only pill", med: "Progestin only", has: "Progestin.", how: "It makes the mucus in the cervix hard for sperm to get through. Some kinds also stop your ovaries from letting out an egg.", day: "A pill at the same time every day, with no week off. Some kinds only work if you take them within 3 hours of your usual time.", help: "Cramps and endo pain. It can be used by people who should not take estrogen.", harm: "Bleeding that is lighter, irregular or stops. Some people get acne or mood changes. If your mood drops, tell someone and call the doctor.", serious: ["Stroke is rare, but a large Danish study in 2025 found a small added risk with this kind too.", "For pills with a progestin called desogestrel, there is a very small added risk of meningioma after more than a year of use. This is a tumor in the lining around the brain. It is usually not cancer.", "It is about 1 more case for every 67,300 women who use them. People who have had a meningioma should not use them.", "Progestin-only pills sold in the US use other progestins.", "If yours has desogestrel in it, do not stop on your own. Ask your doctor first."], preg: "About 7 in 100" },
      { name: "Implant", med: "Progestin only", has: "A small rod under the skin of your arm that lets out progestin.", how: "It stops your ovaries from letting out an egg.", day: "A doctor puts it in and takes it out. It lasts up to 5 years.", help: "Cramps and endo pain.", harm: "Bleeding at odd times, acne, and low mood in some people. If your mood drops, tell someone and call the doctor.", serious: ["If you cannot feel the rod under your skin, call the doctor right away and use condoms until they check. In rare cases it has moved, even to the lungs.", "Stroke is rare, but a large Danish study in 2025 found a small added risk with this kind too.", "There is a very small added risk of meningioma after more than a year of use. This is a tumor in the lining around the brain. It is usually not cancer.", "It is about 1 more case for every 67,300 women who use it. People who have had a meningioma should not use it.", "Drug agencies in Europe and the UK added this warning in 2026, so a US leaflet may not have it yet.", "If you use the implant, talk to your doctor before you have it taken out."], preg: "Fewer than 1 in 100" },
      { name: "Shot", med: "Progestin only. Depo, DMPA", has: "Progestin, as a shot about every 3 months.", how: "It stops your ovaries from letting out an egg.", day: "You need the next shot about every 3 months. Set a reminder, because a late one may not keep you from getting pregnant.", help: "Cramps, endo pain and heavy bleeding. Periods often stop: up to 68 in 100 people had none after 2 years.", harm: "Bleeding at odd times, weight gain in some teens, and low mood in some people. If your mood drops, tell someone and call the doctor. It can take longer to get pregnant after stopping, but you can also get pregnant soon after a late or missed shot.", serious: ["Bones can get thinner, more so the longer you use it. The US label warns about use for more than 2 years.", "In one small study of girls aged 12 to 18, bone came back after stopping in those who used it for 2 years or less. In those who used it longer, hip bone had still not fully come back years later.", "A UK study found more broken bones in women who used the shot, but could not say if the shot was the reason.", "A tumor called meningioma, which is usually not cancer, was also found more often in women who used it, most of all after 2 years or more. It is about 1 more case for every 3,300 women who use it. People who have had a meningioma should not use it.", "You can choose to stop. Talk to the doctor before you skip a shot, so you have another plan for pain or for pregnancy."], preg: "About 4 in 100" },
      { name: "Hormonal IUD", med: "Progestin only. LNG-IUD", img: "bc/iud", alt: "Drawing of a uterus cut open with a small T-shaped IUD inside. Its strings hang down through the cervix into the vagina.", cap: "Where an IUD sits. Each brand looks a little different.", has: "A small T-shaped piece a doctor puts in the uterus. It lets out progestin.", how: "It thickens the mucus in the cervix, so sperm cannot get through. It also thins the lining of the uterus, so periods are lighter.", day: "A doctor puts it in. It lasts 3 to 8 years, depending on the kind.", help: "Cramps, endo pain and heavy bleeding.", harm: "Bleeding at odd times at first, belly pain, acne, headaches, sore breasts and mood changes. If your mood drops, tell someone and call the doctor. Ask about pain relief before it is put in.", serious: ["It can come out, sometimes without you noticing. Then it no longer prevents pregnancy. In a large US study this happened to about 19 in 100 teens and 9 in 100 older women within 3 years.", "It can go through the wall of the uterus, most often while it is being put in. This happens to about 1 in 1,000 women. Taking it out may need surgery.", "An infection (PID) can happen, most often in the first month. Call the doctor right away if you have very bad pain or a fever in the first days.", "Pregnancy with an IUD is very unlikely. If it happens, it may be outside the uterus, and that is an emergency. Call right away if you could be pregnant.", "Also call if you have belly pain, pain during sex, unusual discharge or very heavy bleeding. If you cannot feel the strings, use condoms until a doctor checks."], preg: "Fewer than 1 in 100" },
      { name: "Copper IUD", med: "No hormones", img: "bc/iud", alt: "Drawing of a uterus cut open with a small T-shaped IUD inside. Its strings hang down through the cervix into the vagina.", cap: "Where an IUD sits. Each brand looks a little different.", has: "A small T-shaped piece with copper that a doctor puts in the uterus.", how: "Copper stops sperm from reaching the egg.", day: "A doctor puts it in. It lasts up to 10 years.", help: "It prevents pregnancy without hormones. It does not treat period problems.", harm: "Heavier bleeding and stronger cramps. Ask about pain relief before it is put in.", serious: ["It can come out, sometimes without you noticing. Then it no longer prevents pregnancy. In a large US study this happened to about 19 in 100 teens and 9 in 100 older women within 3 years.", "It can go through the wall of the uterus, most often while it is being put in. In studies this happened to about 2 in 1,000 women. Taking it out may need surgery.", "An infection (PID) can happen after it is put in. Call the doctor right away if you have very bad pain or a fever in the first days.", "Pregnancy with an IUD is very unlikely. If it happens, it may be outside the uterus, and that is an emergency. Call right away if you could be pregnant.", "Also call if you have belly pain, pain during sex, unusual discharge or very heavy bleeding. If you cannot feel the strings, use condoms until a doctor checks."], preg: "Fewer than 1 in 100" },
      { name: "Condoms", med: "No hormones", has: "A thin cover used during sex.", how: "It blocks sperm and lowers the chance of an STI. Some STIs, like herpes, can spread from skin it does not cover.", day: "Use a new one every time.", help: "They help prevent HIV and other infections. None of the other kinds here do.", harm: "They do not treat pain or bleeding.", preg: "About 13 in 100" }
    ],
    ec: "There is also emergency birth control. It works best as soon as possible, and can be used up to 3 to 5 days after sex, depending on the kind. In the US, one kind is sold at pharmacies without a prescription. A pharmacist can explain it.",
    clot: { heading: "When to get help right away", lines: ["Pain and swelling in one leg", "Chest pain or trouble breathing", "A sudden, very bad headache", "Sudden trouble seeing or speaking, a drooping face, or weakness or numbness on one side. These can be signs of a stroke", "Very bad belly pain, or belly pain with a fever, if you have an IUD", "Feeling hopeless, or thinking about hurting yourself. In the US you can also call or text 988"], urgent: "Call 911 in the US, or your local emergency number. Tell them which birth control you use." },
    myths: {
      heading: "Things people say",
      list: [
        { say: "\"You are too young.\"", fact: "Age alone is not a reason against any kind." },
        { say: "\"You need an exam inside your body first.\"", fact: "Not for most kinds. An IUD needs one, because it goes in the uterus." },
        { say: "\"It always makes you gain weight.\"", fact: "Studies of combined kinds have not found a clear link. The shot can, for some teens." },
        { say: "\"Skipping periods on the pill is dangerous.\"", fact: "Using combined kinds without a break has been found to be safe." },
        { say: "\"If it did not work, nothing will.\"", fact: "If one kind did not help or made you feel worse, others can be different." }
      ]
    },
    privacy: { heading: "Privacy", lines: ["Rules about privacy and parents are different in each state and country.", "You can ask before you start: \"What do you have to tell my parents?\""] },
    todo: {
      heading: "What to ask",
      items: ["\"What do I want this to do: pain, bleeding, skin, or preventing pregnancy?\"", "\"Does this kind have estrogen in it?\"", "\"What should feel different, and by when?\"", "\"What is the plan if it does not help, or I feel worse?\"", "Tell them about migraines, blood clots you or your family have had, blood pressure, smoking, and every medicine you take."]
    },
    credit: "IUD: Blausen Medical (2014), WikiJournal of Medicine, CC BY 3.0. Pill pack: Blausen Medical, CC BY-SA 4.0, cropped.",
    creditLinks: [
      { label: "IUD drawing", url: "https://commons.wikimedia.org/wiki/File:Blausen_0585_IUD.png" },
      { label: "Pill pack drawing", url: "https://commons.wikimedia.org/wiki/File:Birth_Control_Pills.png" }
    ]
  },

  // Toxic shock syndrome, added 21 Dec 2026.
  // Sources: sources.tss (FDA, NHS, Atchade 2024, Schlievert 2020).
  tss: {
    link: "Toxic shock syndrome",
    heading: "Toxic shock syndrome (TSS)",
    intro: ["TSS is rare, but it is an emergency.", "It is caused by a poison (toxin) that some bacteria make. It can happen with tampons or menstrual cups."],
    pic: { img: "tss/tampon-cup", ratio: "1/1", size: "one", alt: "Two tampons with their strings, and a clear menstrual cup, on a red background.", cap: "Tampons and a menstrual cup. TSS can happen with either." },
    credit: "Photo: Jamin Mahmood of Vulvani, Wikimedia Commons, CC BY-SA 4.0.",
    creditLinks: [{ label: "Photo", url: "https://commons.wikimedia.org/wiki/File:Tampon_and_cup_4.jpg" }, { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" }],
    who: {
      heading: "Who gets it",
      lines: [
        "Period-related TSS mostly happens to healthy teens and young women.",
        "A tampon can help these bacteria grow and make the toxin.",
        "It has also happened with menstrual cups.",
        "It is much rarer than in the 1980s, after tampons were changed. But it still happens."
      ]
    },
    safe: {
      heading: "Using tampons and cups safely",
      lines: [
        "Use the lowest absorbency you need.",
        "If one tampon can stay in for 8 hours without leaking, it may be too absorbent. Try a lighter one.",
        "Change each tampon every 4 to 6 hours. Never leave one in for more than 8 hours.",
        "8 hours is the US limit. France's health safety agency says 6 at most, because the risk goes up the longer one stays in.",
        "At night, use a pad instead.",
        "Do not leave a cup in longer than its instructions say. The French agency says 6 hours at most for cups too.",
        "Wash your hands, and follow the instructions that come with tampons and cups."
      ]
    },
    signs: {
      heading: "Signs of TSS",
      lines: [
        "A sudden high fever, usually 102°F (about 39°C) or more",
        "Throwing up or diarrhea",
        "Feeling dizzy, fainting, or feeling like you will faint when you stand up",
        "A rash that looks like a sunburn",
        "Muscle aches, or feeling confused"
      ],
      urgent: "If you get these signs during your period or soon after, take out the tampon or cup and get medical help right away. Tell them you were using one. Do not drive yourself."
    },
    after: {
      heading: "If it happens",
      lines: [
        "Doctors treat it in the hospital.",
        "With quick care, most people with period-related TSS get better.",
        "If you have had TSS before, your chance of getting it again is higher. Ask your doctor what is safe to use for your periods."
      ]
    },
    todo: {
      heading: "What you can do",
      items: [
        "Keep track of when you put a tampon in.",
        "Read the leaflet in the tampon box. It has the TSS warning.",
        "Learn the signs, and tell an adult if you suddenly feel very sick during your period."
      ]
    }
  },

  // Vulva pain (vulvodynia), added 21 Dec 2026.
  // Sources: sources.vulva. The birth control part gives both sides on purpose:
  // some studies found a link with the combined pill and a large one did not.
  vulva: {
    link: "Vulva pain",
    heading: "Vulva pain (vulvodynia)",
    intro: [
      "The vulva is the outside part: the lips and the opening of the vagina.",
      "Vulvodynia is pain there that lasts 3 months or more, when doctors cannot find another cause, like an infection or a skin problem."
    ],
    pic: { img: "vulva/diagram", ratio: "900/467", alt: "Drawing of the vulva from the front, with labels: clitoris, outer lips, inner lips, opening from the bladder, vagina, perineum and anus.", cap: "The vulva. The pain can be all over this area, or only at the opening of the vagina." },
    credit: "Drawing: Cancer Research UK, Wikimedia Commons, CC BY-SA 4.0.",
    creditLinks: [{ label: "Drawing", url: "https://commons.wikimedia.org/wiki/File:Diagram_showing_the_anatomy_of_the_vulva_CRUK_285.svg" }, { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" }],
    feel: {
      heading: "What it can feel like",
      lines: [
        "Burning, stinging, itching, or feeling raw",
        "It can hurt all the time, or only when something touches the vulva.",
        "A tampon, tight pants, sitting for a long time, or sex can set it off.",
        "For some, it starts the first time they try a tampon.",
        "It is often mistaken for an infection that keeps coming back, even when the tests are negative."
      ]
    },
    common: {
      heading: "How common",
      lines: [
        "About 7 in 100 women in the US have it.",
        "It can start at any age, including the teen years.",
        "Many doctors do not know it well, so it can take a while to get a name for it."
      ]
    },
    cause: {
      heading: "What causes it",
      lines: [
        "Doctors do not know the exact cause yet.",
        "It has been linked to past infections, allergies, and problems with the pelvic floor muscles.",
        "The pain seems to come from nerves that have become extra sensitive."
      ]
    },
    hormones: {
      heading: "Hormones and birth control",
      lines: [
        "Changes in hormones may play a part. For some people, the pain started with a hormone change, like starting birth control pills, having a baby, or menopause.",
        "Most studies looked at combined pills, which have estrogen and progestin. Less is known about other kinds.",
        "One idea: combined pills lower the testosterone your body can use, and glands at the opening of the vagina rely on it.",
        "One study from 2002 found vulva pain was more common in people who took the pill, more so if they started before age 16. The risk looked higher with pills lower in estrogen and stronger in progestin.",
        "But a study that followed more than 900 women found no link.",
        "So doctors are still studying this. No pill has been proven to be the \"wrong\" one.",
        "In a small study of 50 women whose pain began on the combined pill, stopping it and using a hormone cream on the area lowered the pain. More research is needed."
      ],
      ask: "If your vulva pain started after you began a combined pill, patch or ring, tell your doctor. Do not stop it on your own, especially if you use it for endo or to prevent pregnancy. Ask what other options there are."
    },
    helps: {
      heading: "What can help",
      lines: ["What works is different for each person. It can take a few tries and a few months.", "Ordinary pain pills like ibuprofen have not been shown to help."],
      cards: [
        { name: "Gentle care", med: "Things you can start today",
          how: "It takes away things that can make sore skin worse.",
          help: "Loose cotton underwear, just water or mild soap, no perfumed products on the vulva, and pads instead of tampons during your period.",
          day: "Loose pants and breaks from sitting can make school days easier." },
        { name: "Physical therapy", med: "For the pelvic floor muscles",
          how: "A therapist helps tight muscles around the vagina relax.",
          help: "In one trial of women with pain at the opening of the vagina, about 8 in 10 felt much better after it, compared with about 4 in 10 who used a numbing cream.",
          watch: "The therapist may ask to check the muscles inside. You can say no, and you can stop at any time." },
        { name: "Talking therapy", med: "Cognitive behavioral therapy, or CBT",
          how: "It teaches you ways to handle pain and worry. It does not mean the pain is in your head.",
          help: "It lowered pain in studies." },
        { name: "Numbing cream", med: "Lidocaine",
          how: "It numbs the skin for a while.",
          help: "It helps some people. In one trial it did no better than a cream with no medicine in it.",
          watch: "Use it the way your doctor shows you." },
        { name: "Medicines for nerve pain", med: "Such as amitriptyline or gabapentin",
          how: "They quiet nerves that send too many pain messages.",
          help: "They help some people, but there are few good studies. In one trial, gabapentin pills did no better than dummy pills.",
          watch: ["They can make you sleepy or dizzy.", "The US labels warn that both can bring on thoughts of suicide. If your mood drops, tell someone and call the doctor right away. If you feel hopeless or think about hurting yourself, call or text 988 in the US.", "Do not stop them suddenly. Ask your doctor how."] },
        { name: "Surgery", med: "Only when nothing else has helped",
          how: "A surgeon takes out a small piece of the painful skin.",
          help: "It is only for pain in one place, at the opening of the vagina. In studies it helped 60 to 90 in 100 women.",
          watch: "Healing takes time, and it does not help everyone. Ask about the risks before you decide." }
      ]
    },
    wait: { heading: "If you wait", lines: ["It often gets better. In a study of 239 women who had it, about half got better and stayed better. About 4 in 10 got better and then it came back. About 1 in 10 had it during the whole study.", "You do not have to wait and see. You can ask for treatment now."] },
    todo: {
      heading: "What you can do",
      items: [
        "You do not have to put up with pain in your vulva. Tell a doctor.",
        "Say where it hurts, what it feels like, and what sets it off.",
        "Say when it started, and whether it began after a new medicine, like birth control.",
        "Ask: \"Could this be vulvodynia?\" If your doctor is not sure, ask to see someone who knows it well."
      ]
    }
  },

  // A gentle note shown before any page that talks about sex (sexpain:, sti:).
  // The page opens only after a tap, and stays open until the tool restarts.
  // The safety lines show before the tap too. Numbers checked 21 Dec 2026 on
  // CDC (RAINN), childhelphotline.org and loveisrespect.org.
  sexNote: {
    heading: "This page talks about sex",
    lines: [
      "It is here so you have good information when you need it, now or later.",
      "If you are younger, or just not ready, it is fine to skip it, or to read it with an adult you trust."
    ],
    open: "Show me the page",
    back: "Back to topics",
    safeHeading: "If someone is hurting you",
    // Grouped, so someone who is upset can find the part they need.
    safe: [
      { lines: [
          "If someone touches you in a way you do not want, or pressures you, it is not your fault. You can always say no, and you can always stop.",
          "Tell an adult you trust, like a parent, school nurse or counselor."
        ] },
      { name: "If something sexual happened", lines: [
          "If someone did something sexual to you that you did not want, or while you were asleep or drunk, it is not your fault. Go to a hospital emergency room as soon as you can. They can treat you, and give you medicine to help prevent HIV, other infections and pregnancy.",
          "The medicine for HIV has to start within 3 days. Pills to prevent pregnancy work best right away, and some work for up to 5 days. If more time has passed, it is still worth going.",
          "If you can, go before you wash or change your clothes. If you already did, still go.",
          "If you are under 18 in the US, the staff may have to report it, to help keep you safe. The rules are different in each state. You can ask what they have to share."
        ] },
      { name: "Who to call", lines: [
          "In the US: Childhelp, call 800-422-4453 or text GO to the same number.",
          "In the US: the National Sexual Assault Hotline (RAINN), call 800-656-4673. They can help you find a hospital with staff trained for this. You do not have to give your name. If you are under 18 and tell them your name and where you are, they have to report it.",
          "In the US: love is respect, for worries about a boyfriend or girlfriend. Call 866-331-9474 or text LOVEIS to 22522.",
          "In an emergency, call 911 in the US, or your local emergency number."
        ] }
    ]
  },

  // Pain during sex, added 21 Dec 2026.
  // Sources: sources.sexpain. Shown only after the sexNote tap.
  sexpain: {
    link: "Pain during sex",
    heading: "Pain during sex",
    intro: [
      "Pain during or after sex is common, and it is not something you just have to live with.",
      "It often has a cause that can be treated."
    ],
    pic: { img: "endo/side", ratio: "1600/1227", alt: "Side view drawing of the pelvis with labels, including the uterus, cervix, vagina, bladder, rectum and ovary.", cap: "A side view. Pain at the opening is near the outside. Deep pain is felt further in." },
    credit: "Drawing: Blausen.com staff (2014), Medical gallery of Blausen Medical, CC BY 3.0, with labels added by Arnold Reinhold.",
    creditLinks: [{ label: "Drawing", url: "https://commons.wikimedia.org/wiki/File:Blausen_0400_FemaleReproSystem_02b.png" }, { label: "CC BY 3.0", url: "https://creativecommons.org/licenses/by/3.0/" }],
    common: {
      heading: "How common",
      lines: [
        "In a study of high school girls who had had sex, 1 in 5 had regular pain during sex for 6 months or more.",
        "In young women aged 18 to 25 who had had sex, 79 in 100 with endo had pain during or after sex. So did 40 in 100 without endo."
      ]
    },
    where: {
      heading: "Where it hurts can give a clue",
      lines: [
        "Pain at the opening of the vagina was the most common kind in high school girls. It can come from vulvodynia, or from muscles that tighten on their own (vaginismus).",
        "Bad pain the first time you try a tampon can be a clue. In that study, girls who had it were 4 times as likely to have long-lasting pain with sex.",
        "Deep pain, felt inside, can come from endo or from a pelvic infection called PID."
      ]
    },
    tight: {
      heading: "When muscles tighten (vaginismus)",
      lines: [
        "The vagina tightens up on its own when something goes in, like a tampon.",
        "Things linked to it include worry or fear about sex, a painful or frightening experience before (including abuse), and a painful condition like thrush (a yeast infection).",
        "It can be treated. Options include relaxation, pelvic floor exercises, talking therapy, and small tampon-shaped trainers used a little at a time. A trained therapist usually shows you how to start, and then you practice at home."
      ]
    },
    endo: {
      heading: "Pain with sex and endo",
      lines: [
        "Deep pain with sex is one of the signs doctors look for in endo, in teens too.",
        "Teens with endo may not have this sign, so not having it does not rule endo out.",
        "Hormone treatment for endo can lower pain with sex.",
        "Pain with sex can affect how you feel and your relationships. That is worth telling a doctor too."
      ]
    },
    treat: { heading: "How it is treated", lines: ["It depends on the cause, so finding the cause comes first."],
      list: [
        { name: "An infection", line: "Medicine can clear up most of them. Your partner may need treatment too." },
        { name: "Endo", line: "Treating the endo can help. Hormone medicines are the usual first step." },
        { name: "Vulva pain", line: "Gentle care, physical therapy and other treatments. The Vulva pain page explains them." },
        { name: "Tight muscles", line: "Therapy and exercises. In a review of studies, about 8 in 10 people got better." },
        { name: "Dryness", line: "A water-based lubricant can help. Oil and petroleum jelly can make a condom break." }
      ] },
    wait: { heading: "If you wait", lines: ["Some causes, like an infection, can do harm if they are not treated.", "You do not have to put up with the pain to see if it goes away."] },
    todo: {
      heading: "What you can do",
      items: [
        "Stop if it hurts. You never owe anyone sex.",
        "Tell a doctor where it hurts (at the opening or deep inside), when it started, and whether tampons hurt too.",
        "If you have had sex, ask whether you should be checked for an infection.",
        "You can ask before you start: \"What do you have to tell my parents?\""
      ]
    }
  },

  // STIs and PID, added 21 Dec 2026.
  // Sources: sources.sti. Shown only after the sexNote tap.
  sti: {
    link: "STIs and PID",
    heading: "STIs and pelvic infection (PID)",
    intro: [
      "STIs are infections passed on during sex: vaginal, anal or oral.",
      "Some STIs are most common in teens and young adults. Chlamydia, one of the most common, can be cured with the right medicine."
    ],
    pic: { img: "sti/chlamydia", ratio: "800/527", alt: "Microscope photo of a layer of cells. Three of them hold a dark, round clump of chlamydia bacteria.", cap: "Chlamydia under a microscope, 200 times bigger. The dark spots are clumps of the bacteria inside cells." },
    credit: "Microscope photo: CDC Public Health Image Library #3802, Dr. E. Arum and Dr. N. Jacobs, public domain.",
    creditLinks: [{ label: "Photo", url: "https://commons.wikimedia.org/wiki/File:Chlamydia_trachomatis.tif" }],
    signs: {
      heading: "Signs to look for",
      lines: [
        "Often there are no signs at all. That is why testing matters.",
        "Discharge from the vagina that is unusual for you, or smells bad",
        "Burning when you pee",
        "Bleeding between periods, or after sex",
        "Pain low in your belly, or deep pain during sex",
        "A fever"
      ]
    },
    test: {
      heading: "Getting tested",
      lines: [
        "If you are having sex and are under 25, get tested for chlamydia and gonorrhea every year.",
        "In the US, every state lets teens agree to STI testing and treatment on their own.",
        "Some states let doctors tell parents, and insurance letters can show a visit. Ask the clinic how they keep it private.",
        "Ask a doctor or school nurse where you can get tested."
      ]
    },
    protect: {
      heading: "Lowering the risk",
      lines: [
        "Use a condom the right way every time you have sex.",
        "Fewer partners means less risk. So does a partner who has been tested.",
        "If you have not had the HPV vaccine, you can get it up to age 26.",
        "Not having vaginal, anal or oral sex is the only way to avoid STIs completely."
      ]
    },
    // Added 28 Dec 2026. PEP: CDC. Emergency birth control: ACOG.
    treat: { heading: "How STIs are treated",
      list: [
        { name: "Chlamydia and gonorrhea", line: "Antibiotics can cure them. Finish all of the medicine, even if you feel better." },
        { name: "After treatment for chlamydia or gonorrhea", line: "Your partner needs treatment too. After a one-dose medicine, wait 7 days before you have sex. With pills, wait until you have both finished them and any signs are gone. Get tested again about 3 months later, because it is easy to catch it again." },
        { name: "Herpes and HIV", line: "Medicine cannot cure them, but it can keep them under control." },
        { name: "HPV", line: "Your body usually clears it within a year or two. The vaccine helps prevent it." }
      ] },
    wait: { heading: "If an STI is not treated", lines: ["Chlamydia can spread and turn into PID. That happens to about 10 to 15 in 100 women who do not get treated.", "You can pass an STI on without knowing you have it."] },
    fast: {
      heading: "If a condom broke or was not used",
      lines: [
        "Talk to a doctor, clinic, urgent care or emergency room right away, the same day if you can.",
        "Ask about PEP, a medicine that can prevent HIV. It has to start within 3 days.",
        "If you could get pregnant, ask about emergency birth control. It works best as soon as possible, and can be used up to 3 to 5 days after sex, depending on the kind.",
        "Ask when you should be tested for STIs."
      ]
    },
    pid: {
      heading: "PID: when infection spreads",
      lines: [
        "PID is an infection of the uterus, fallopian tubes and ovaries.",
        "It usually starts from an STI like chlamydia or gonorrhea that was not treated. Sometimes other bacteria cause it.",
        "The signs can be mild, or there may be none.",
        "Without treatment it can cause long-term pelvic pain, trouble getting pregnant, and pregnancy in the wrong place (ectopic pregnancy).",
        "About 1 in 8 women who have had PID have trouble getting pregnant.",
        "It is treated with antibiotics, often for 2 weeks. Finish all of the medicine, even if you feel better.",
        "You should start to feel better within 3 days. If you do not, or if you keep throwing up the medicine, go back right away. Some people need care in a hospital.",
        "The medicine can cure the infection, but it cannot undo damage that is already there, so it helps to start early.",
        "Recent partners need testing and treatment too. No sex until you have both finished treatment."
      ],
      urgent: "Get help right away if pain low in your belly is very bad or getting worse, or you have a high fever, or you feel faint."
    },
    todo: {
      heading: "What you can do",
      items: [
        "If you think you or a partner could have an STI, see a doctor soon.",
        "If you are having sex, plan a test every year.",
        "STIs are common. Getting one is a health problem, not something to be ashamed of."
      ]
    }
  },

  // Myths and scams, added 22 Dec 2026.
  // Sources: sources.myths. The true sentence is the heading and the myth sits
  // under it, so a reader who skims remembers what is true. "say" is our short
  // version of what sellers claim, not a quote. The page names no company on
  // purpose. The source list names one, because the warning letter is the source.
  // Myths about sex are asked on sexpain: and sti:, behind the sexNote.
  // The card quotes are copied word for word from the old ad in the picture.
  myths: {
    link: "Myths and scams",
    heading: "Myths and health scams",
    intro: [
      "Some things people say about periods and women's bodies are not true. Some are used to sell you things.",
      "This page shows what is true, what to watch out for, and how to check."
    ],
    pic: { img: "myths/old-ad", ratio: "894/1460", size: "one", alt: "Old printed ad card for Lydia E. Pinkham's Vegetable Compound. It says it is a positive cure, and lists ovary trouble, bloating, headaches, depression and indigestion.", cap: "An ad card from the late 1800s. It says one product cures ovary trouble, headaches and depression. Tap to see it bigger." },
    mythsHeading: "Myths, and what is true",
    mythLabel: "Myth:",
    groups: [
      { heading: "Periods", items: [
        { fact: "Bad period pain should be checked.", myth: "It is normal, so you have to put up with it.", why: "Some cramping is common. Pain that keeps you from school, sleep or things you enjoy is a reason to see a doctor." },
        { fact: "A tampon cannot get lost inside you.", myth: "It can go up into your belly.", why: "It stays in your vagina. If you cannot get it out, a doctor or nurse can." },
        { fact: "You can do sports on your period.", myth: "It is not safe to exercise.", why: "It is safe. Some people who exercise often have less painful cramps. If pain makes you miss sports, tell a doctor." }
      ]},
      { heading: "Endo", items: [
        { fact: "Teens can have endo.", myth: "You are too young to have it.", why: "It can affect people from their very first period." },
        { fact: "Pregnancy does not cure endo.", myth: "Have a baby and it will go away.", why: "A review of the studies found no good evidence that pregnancy shrinks endo. There is no cure yet, but treatment can ease the pain." },
        { fact: "Taking out the uterus does not cure endo.", myth: "A hysterectomy ends it for good.", why: "Endo grows outside the uterus. Some people still have symptoms after this surgery." }
      ]},
      { heading: "Having children later", items: [
        { fact: "You can have PMOS and still have children.", myth: "With PMOS (PCOS) you can never get pregnant.", why: "It can be harder for some, because an egg may not come out each month. Pregnancy is often possible, on its own or with a doctor's help." },
        { fact: "Birth control does not stop you having children later.", myth: "It makes you infertile.", why: "In a review of 22 studies, about 83 in 100 women who stopped it to have a baby were pregnant within a year. After the shot, it can take longer." },
        { fact: "The HPV vaccine does not stop you having children.", myth: "It makes you infertile.", why: "The CDC and FDA have found no proof of that. The vaccine helps prevent cancer of the cervix." }
      ]}
    ],
    more: "More on these:",
    spot: {
      heading: "How to spot a scam",
      intro: "The more of these you see, the more careful you should be.",
      items: [
        "It says one product fixes many different problems.",
        "It promises a cure or fast results.",
        "It says \"miracle,\" \"secret\" or \"guaranteed.\"",
        "It says \"all natural,\" as if that means safe. Natural things can hurt you too.",
        "It tells stories like \"this cured me\" and names no study.",
        "It says doctors or drug companies are hiding the truth.",
        "It rushes you, with words like \"act now.\""
      ],
      tryHeading: "Try it on the old ad",
      tryIntro: "The card at the top of this page says:",
      quotes: [
        "\"It will cure entirely the worst forms of Female Complaints, all Ovarian troubles\"",
        "\"It cures Bloating, Headaches, Nervous Prostration, General Debility, Sleeplessness, Depression and Indigestion.\"",
        "Pain and backache are \"always permanently cured by its use.\""
      ],
      tryAsk: "Which signs can you find?",
      tryShow: "Show the signs",
      answers: [
        "One product for many different problems, from bloating to depression.",
        "A promise of a cure: \"always permanently cured.\"",
        "It names no study."
      ]
    },
    products: {
      heading: "Things to watch out for",
      intro: [
        "These products and treatments are sold to girls and women, often online. Tap one to read more.",
        "The label tells you if it can hurt you, or if there is no proof that it works."
      ],
      labels: { say: "What sellers say", known: "What is known", instead: "What to do instead" },
      items: [
        { name: "Vaginal steaming", tag: "Can hurt you", flag: "hurt", say: "It balances your hormones and takes away pain.", lines: ["There is no scientific evidence that it works. The steam does not reach your uterus.", "It can burn you, and it can lead to an infection.", "People have done it for centuries, so someone in your family may suggest it. You can say you want to ask a doctor first."], instead: "For cramps, try a heating pad on your belly." },
        { name: "Jade eggs, yoni eggs and detox pearls", tag: "Can hurt you", flag: "hurt", say: "They cleanse you and balance your hormones.", lines: ["These go inside the vagina. There is no good science behind them.", "They can scratch you, get stuck or cause an infection. In rare cases they can cause toxic shock syndrome (TSS).", "In 2018 a US company paid $145,000 to settle a case in California. Officials said its claims about jade eggs, like balancing hormones, had no good science behind them."], instead: "Leave the inside alone. The vagina cleans itself.", side: "tss:" },
        { name: "Douches and scented sprays, powders and washes", tag: "Can hurt you", flag: "hurt", say: "They keep you fresh and clean.", lines: ["Douching means washing inside the vagina. It is linked to infections.", "Scented products may raise your chance of an infection too.", "A mild smell is normal, and it changes through the day."], instead: "Wash the outside with warm water. If it smells bad, itches or burns, see a doctor or nurse." },
        { name: "Supplements that say they cure endo or PMOS", tag: "No proof it works", flag: "proof", say: "They treat it naturally and balance your hormones.", lines: ["There is no cure for endo or PMOS yet, so a promise to cure them is a warning sign.", "Reviews of the studies have not found good proof that supplements help endo pain. For cramps, a few might help a little, but the studies were weak.", "In the US, the FDA does not approve supplements before they are sold. Some can clash with medicine you take.", "In 2021 the FDA warned a company whose website had a page on treating endo \"naturally.\""], instead: "Show the bottle to a doctor or pharmacist first. If a doctor told you to take one, like iron, keep taking it." },
        { name: "Detox teas and cleanses", tag: "Can hurt you", flag: "hurt", say: "They flush toxins out of your body.", lines: ["Good research has not shown that they do this.", "Some have laxatives in them. These can cause diarrhea and leave you dehydrated.", "The US government has acted against some companies because their products had hidden ingredients."], instead: "If you are bloated or tired a lot, tell a doctor. There can be a reason for it." },
        { name: "Castor oil packs", tag: "No proof it works", flag: "proof", say: "They ease cramps and detox your body.", lines: ["There is no proof that the oil does this.", "It can give you a rash. Drinking it can cause bad cramps and diarrhea."], instead: "If the warmth feels good, use a heating pad. Heat has been tested for cramps, and it helps." },
        { name: "Hormone tests sold online", tag: "Ask a doctor first", flag: "ask", say: "They find out what is wrong with your hormones.", lines: ["No hormone test can show endo.", "Estrogen goes up and down all month, so one result can be hard to read.", "In a study of 982 posts about medical tests, two of them hormone tests, only about 1 in 7 talked about harms."], instead: "Ask a doctor which test you need, if any, and which day to take it.", side: "hormones:" },
        { name: "Cosmetic surgery on the vulva", tag: "Can hurt you", flag: "hurt", say: "It makes you look normal.", lines: ["Vulvas come in many shapes, sizes and colors. There is no one normal look.", "There is little good research showing that this surgery helps.", "It can cause pain, bleeding, infection, scars and changes in feeling."], instead: "If your vulva hurts or itches, or a tampon is hard to put in, see a doctor.", side: "vulva:" }
      ]
    },
    who: {
      heading: "Check who is telling you",
      lines: [
        "Find out who runs the site or the account. If you cannot tell, do not trust it yet.",
        "Ask if they sell what they talk about, or get paid to talk about it.",
        "One study looked at 982 Instagram and TikTok posts about medical tests. About 2 in 3 had money behind them, like an ad, a discount code or a free test.",
        "Stories can be made up, and reviews can be fake. A true story is still about one person.",
        "Look for the same fact on a site that sells nothing, like MedlinePlus, the NHS or the CDC."
      ]
    },
    used: {
      heading: "If you already bought or tried one",
      lines: [
        "It is not your fault. These ads are made to sound like help.",
        "Stop using it if it hurts, burns or itches.",
        "Tell a doctor or nurse what it was. Bring the box, or a photo of it.",
        "In the US, an adult can help you report it. Report false ads at ReportFraud.ftc.gov. Report a bad reaction to the FDA at 800-332-1088."
      ],
      urgent: "Get medical help right away if something is stuck inside your vagina. Do the same for a high fever, very bad pain, or feeling like you will faint."
    },
    todo: {
      heading: "What you can do",
      items: [
        "Wait a day before you buy anything.",
        "Ask a doctor, nurse or pharmacist: \"Is there proof that this works, and is it safe for me?\"",
        "If someone you love suggests it, you can say: \"Thank you. I want to ask a doctor first.\"",
        "Do not stop a medicine from your doctor to try something you saw online.",
        "For cramps, heat and pain medicines like ibuprofen have been tested and can help."
      ]
    },
    sexMore: "There are more myths about sex in the practice cards on these two pages. The pages open after a short note.",
    credit: "Old ad: trade card for Lydia E. Pinkham's Vegetable Compound, about 1870 to 1900. Boston Public Library, public domain, cropped.",
    creditLinks: [
      { label: "Old ad", url: "https://commons.wikimedia.org/wiki/File:Lydia_E._Pinkhams_cures_and_claims.jpg" }
    ]
  },

  // The Topics page lists every picture page. Add a line here for each new one.
  topics: {
    link: "Topics",
    heading: "Topics",
    intro: "Pick one to read. You can come back any time.",
    back: "All topics",
    links: "Trusted links on this",
    noImg: "No picture yet",
    items: [
      { side: "body:", img: "endo/typical", line: "The parts, the month in drawings, and shapes you can be born with", ages: "all" },
      { side: "periods:", img: "explore/typical-uterus", line: "What is usual, and when to get checked", ages: "all" },
      { side: "hormones:", img: "hormones/cycle", line: "Who does what, and what \"estrogen dominance\" means" },
      { side: "pain:", img: "pain/nerves", line: "Why it hurts, what helps, and when to ask for more", ages: "all" },
      { side: "myths:", img: "myths/old-ad-top", line: "What is true, what to watch out for, and how to spot a scam", ages: "all" },
      { side: "explore:", img: "explore/omma-us", line: "Ultrasound, MRI, CT, X-ray and more. Can you spot it?", ages: "all" },
      { side: "endo:", img: "endo/organs", line: "The four kinds, where it can be, and what doctors can do" },
      { side: "born:", img: "born/didelphys-1", line: "Ways a uterus or vagina can form differently" },
      { side: "gut:", img: "endo/adhesions", line: "Gut symptoms, bowel adhesions, diaphragm endo" },
      { side: "pmos:", img: "pmos/ovary", line: "Irregular periods, acne and extra hair" },
      { side: "adeno:", img: "explore/adeno-drawing", line: "Lining that grows into the muscle wall" },
      { side: "fibroids:", img: "uterus/fibroid-drawing", line: "Growths of muscle in the uterus" },
      { side: "bc:", img: "bc/pills", line: "What each kind can help, what it can cause, and what to ask" },
      { side: "tests:", img: "explore/laparoscopy", line: "Scans, cameras and blood tests, and what each one is for" },
      { side: "tss:", img: "tss/tampon-cup", line: "Tampons, cups, and the signs to know" },
      { side: "vulva:", img: "vulva/diagram", line: "Burning or stinging outside, and the birth control question" },
      { side: "sexpain:", img: "endo/side", line: "Why it can hurt, and what helps. Opens after a short note" },
      { side: "sti:", img: "sti/chlamydia", line: "Infections passed on during sex, and pelvic infection. Opens after a short note" }
    ]
  },

  symptomCard: {
    heading: "Your symptom card",
    intro: "Show this to a parent, school nurse or doctor. Print it or take a screenshot. Nothing is saved.",
    say: "My period pain is affecting my life and I would like to find out why.",
    sayPmos: "I have noticed changes in my periods, skin or hair and I would like to find out why.",
    daysLabel: "How many days does the pain last each period?",
    painLabel: "How bad is it on the worst day? (0 = none, 10 = worst ever)",
    printLabel: "Print my card",
    noneYet: "You did not tap anything yet. You can go back and add things, or write them here by hand."
  },

  whoToTell: {
    heading: "Who to tell",
    people: [
      { who: "A parent or carer", how: "Pick a calm moment and show them your card." },
      { who: "Your school nurse", how: "They are trained to help with this and can talk to your family with you." },
      { who: "A doctor", how: "Bring your card and read the line at the top out loud. Some gynecologists specialize in teens, and you can ask to see one." },
      { who: "Another adult you trust", how: "An aunt, older sister, coach or teacher can help you get to a doctor." }
    ],
    comfortHeading: "If this feels awkward",
    comfort: [
      "Feeling embarrassed is normal. Doctors talk about periods every day.",
      "You can ask to see a woman doctor if that feels more comfortable.",
      "You can bring a parent, sister or friend into the appointment.",
      "If you feel brushed off, you can ask for a second opinion or a doctor who specializes in endometriosis."
    ],
    starterLabel: "Not sure how to start? Try:",
    starter: "\"Can I talk to you about something? My periods hurt a lot, and I read that it isn't always normal. Can you help me see a doctor?\"",
    starterPmos: "\"Can I talk to you about something? My periods, skin or hair have changed, and I read that it can be worth checking. Can you help me see a doctor?\"",
  },

  urgent: {
    heading: "Get help right away if...",
    items: [
      "Sudden, very bad pain in your belly or pelvis",
      "Sudden, strong pain low in your belly that is not like your usual cramps, or is much worse. It can be on one side or all over, and you may throw up. Go even if the pain comes and goes",
      "Bad belly pain or bleeding, and your period is late or you could be pregnant",
      "Pain with a fever",
      "You faint or feel like you might",
      "Chest pain or trouble breathing",
      "Soaking through a pad or tampon every hour for more than 2 hours in a row, or heavy bleeding that makes you dizzy, faint or short of breath",
      "A sudden high fever, throwing up, dizziness, or a rash like a sunburn while using a tampon or cup, or soon after your period. Take it out first",
      "Sudden weakness on one side, trouble speaking, or a sudden, very bad headache",
      "Someone did something sexual to you that you did not want. Go as soon as you can. Some medicine has to start within 3 days, and going later still helps",
      "You feel hopeless or think about hurting yourself (call or text 988 in the US)"
    ],
    action: "Tell an adult straight away and go to urgent care or the emergency room. In the US, call 911 in an emergency. Outside the US, call your local emergency number."
  },

  // Trusted links, grouped by topic. Every link was opened and checked on its
  // official site on 24 Nov 2026, and all 36 again on 28 Dec 2026. "for" is one of: teens, adults, everyone.
  // "pageDate" is the date the page itself shows (for the advisor; not displayed).
  // Re-check every link before launch and every 6 months after.
  resources: {
    heading: "Learn more",
    intro: "Trusted places to read more. Pick a topic.",
    forLabels: { teens: "For teens", adults: "For parents and teachers", everyone: "For everyone", doctors: "For doctors" },
    open: "Open",
    note: [
      "These are other websites. They can teach you, but only a doctor can tell what is going on in your body.",
      "Other websites have their own privacy rules."
    ],
    checked: "Links checked 28 Dec 2026.",
    topics: [
      { id: "endo", label: "Endometriosis", items: [
        { name: "Endometriosis guides", org: "Center for Young Women's Health, Boston Children's Hospital", url: "https://youngwomenshealth.org/endometriosis-all-guides/", for: "teens", line: "Guides for teens, from what endo is to coping with pain.", pageDate: "General Information guide updated 23 Nov 2022" },
        { name: "Endometriosis fact sheet", org: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/endometriosis", for: "adults", line: "The key facts about endo around the world.", pageDate: "15 Oct 2025" },
        { name: "Endometriosis FAQ", org: "American College of Obstetricians and Gynecologists (ACOG)", url: "https://www.acog.org/womens-health/faqs/endometriosis", for: "adults", line: "Plain answers about endo from US women's health doctors.", pageDate: "Updated Aug 2026, reviewed Jun 2026" },
        { name: "ENPOWR", org: "Endometriosis Foundation of America", url: "https://www.endofound.org/enpowr", for: "adults", line: "A free endo education program for middle schools, high schools and colleges.", pageDate: "Checked 24 Nov 2026 (no page date)" },
        { name: "Endométriose", org: "Inserm, France's national institute for health research", url: "https://www.inserm.fr/dossier/endometriose/", for: "everyone", line: "In French. What endo is, its signs, and how it is found and treated.", pageDate: "Updated 1 Jul 2024, checked 26 Dec 2026" },
        { name: "Prise en charge de l'endométriose", org: "Haute Autorité de Santé (HAS), France's health authority", url: "https://www.has-sante.fr/jcms/c_2819733/fr/prise-en-charge-de-l-endometriose", for: "doctors", line: "In French. The guideline for doctors in France, from 2018. Its part on scans was updated in 2025.", pageDate: "Updated 6 Dec 2018, checked 26 Dec 2026" }
      ]},
      { id: "pain", label: "Painful periods", items: [
        { name: "Painful periods", org: "Center for Young Women's Health, Boston Children's Hospital", url: "https://youngwomenshealth.org/guides/painful-periods/", for: "teens", line: "What period pain is common, and when to see a doctor.", pageDate: "Updated 15 Sep 2025" },
        { name: "Your first period", org: "ACOG", url: "https://www.acog.org/womens-health/faqs/your-first-period", for: "teens", line: "What to expect when periods start, and when to get help.", pageDate: "Reviewed Nov 2025" },
        { name: "Painful periods (dysmenorrhea)", org: "ACOG", url: "https://www.acog.org/womens-health/faqs/dysmenorrhea-painful-periods", for: "adults", line: "Why periods can hurt, and how painful periods are treated.", pageDate: "Reviewed Jan 2022" }
      ]},
      { id: "heavy", label: "Heavy periods and fibroids", items: [
        { name: "Heavy and abnormal periods", org: "ACOG", url: "https://www.acog.org/womens-health/faqs/heavy-and-abnormal-periods", for: "teens", line: "How to tell if your period is too heavy or lasts too long.", pageDate: "Reviewed Apr 2026" },
        { name: "Heavy menstrual bleeding", org: "ACOG", url: "https://www.acog.org/womens-health/faqs/heavy-menstrual-bleeding", for: "adults", line: "Causes of heavy bleeding, including bleeding disorders, and how it is treated.", pageDate: "Reviewed May 2026" },
        { name: "Uterine fibroids", org: "ACOG", url: "https://www.acog.org/womens-health/faqs/uterine-fibroids", for: "adults", line: "What fibroids are, the symptoms they cause, and how they are treated.", pageDate: "Reviewed Dec 2025" }
      ]},
      { id: "pmos", label: "PMOS (PCOS)", items: [
        { name: "PMOS for teens", org: "Nemours KidsHealth", url: "https://kidshealth.org/en/teens/pcos.html", for: "teens", line: "A teen guide to PMOS, which used to be called PCOS.", pageDate: "Reviewed Apr 2021, renamed to PMOS in 2026" },
        { name: "PMOS", org: "NHS (UK National Health Service)", url: "https://www.nhs.uk/conditions/polyendocrine-metabolic-ovarian-syndrome-pmos/", for: "everyone", line: "The signs of PMOS and how it is treated.", pageDate: "Reviewed 30 Jun 2026" },
        { name: "Why PCOS got a new name", org: "Endocrine Society", url: "https://www.endocrine.org/news-and-advocacy/news-room/2026/pcos-name-change", for: "adults", line: "The news that PCOS was renamed PMOS in May 2026.", pageDate: "12 May 2026" }
      ]},
      { id: "bc", label: "Birth control", items: [
        { name: "Birth control: what to know", org: "Nemours KidsHealth", url: "https://www.nemours.org/kidshealth/teens/articles/contraception.html", for: "teens", line: "A teen guide to the different kinds, with links to read more.", pageDate: "Reviewed Apr 2024" },
        { name: "Birth control pills", org: "Center for Young Women's Health, Boston Children's Hospital", url: "https://youngwomenshealth.org/guides/birth-control-pills/", for: "teens", line: "How the pill works, side effects, warning signs, and what else it is used for.", pageDate: "Updated 11 Aug 2022" },
        { name: "Contraception", org: "NHS (UK)", url: "https://www.nhs.uk/contraception/", for: "everyone", line: "The different kinds, how to choose one, and emergency birth control.", pageDate: "Checked 28 Dec 2026" }
      ] },
      { id: "pap", label: "Pap tests and HPV", items: [
        { name: "Your first gynecologic visit", org: "ACOG", url: "https://www.acog.org/womens-health/faqs/your-first-gynecologic-visit", for: "teens", line: "What happens at a first visit to a women's health doctor, usually at 13 to 15.", pageDate: "Reviewed Nov 2025" },
        { name: "HPV vaccine", org: "Center for Young Women's Health, Boston Children's Hospital", url: "https://youngwomenshealth.org/guides/hpv-vaccine/", for: "everyone", line: "How the HPV vaccine helps prevent cervical cancer.", pageDate: "Updated 18 Apr 2024" },
        { name: "Cervical cancer screening", org: "ACOG", url: "https://www.acog.org/womens-health/faqs/cervical-cancer-screening", for: "adults", line: "Pap tests and HPV tests, which start at age 21.", pageDate: "Updated Aug 2026, reviewed Jul 2025" }
      ]},
      { id: "born", label: "Born with differences", side: true, items: [
        { name: "Müllerian anomalies", org: "Children's Hospital Colorado", url: "https://www.childrenscolorado.org/conditions-and-advice/conditions-and-symptoms/conditions/mullerian-anomalies/", for: "everyone", line: "How the uterus and vagina can form differently, including having two uteruses.", pageDate: "Checked 24 Nov 2026 (no page date)" },
        { name: "A teen's story: a double uterus", org: "Yale Medicine", url: "https://www.yalemedicine.org/news/mullerian-anomalies-ohvira", for: "teens", line: "A true story of a teen with a double uterus and very painful periods.", pageDate: "Checked 24 Nov 2026" },
        { name: "MRKH", org: "Center for Young Women's Health, Boston Children's Hospital", url: "https://youngwomenshealth.org/guides/mrkh/", for: "teens", line: "For girls born without a uterus, or with a very small one.", pageDate: "Checked 24 Nov 2026" }
      ]},
      // These two topics were opened and checked on 21 Dec 2026.
      { id: "tss", label: "Toxic shock syndrome", items: [
        { name: "The facts on tampons and tampon safety", org: "US Food and Drug Administration (FDA)", url: "https://www.fda.gov/consumers/consumer-updates/facts-tampons-and-how-use-them-safely", for: "everyone", line: "How to use tampons safely, and the signs of TSS.", pageDate: "Content current as of 15 Sep 2026" },
        { name: "Toxic shock syndrome", org: "NHS (UK)", url: "https://www.nhs.uk/conditions/toxic-shock-syndrome/", for: "everyone", line: "The signs of TSS and what to do.", pageDate: "Reviewed 6 Jun 2023, next review was due Jun 2026" }
      ]},
      { id: "vulva", label: "Vulva pain", items: [
        { name: "Vulvodynia (vulval pain)", org: "NHS (UK)", url: "https://www.nhs.uk/conditions/vulvodynia/", for: "everyone", line: "What it feels like, what may cause it, and what can help.", pageDate: "Reviewed 16 Jan 2024" }
      ]},
      // Opened and checked on 22 Dec 2026.
      { id: "myths", label: "Myths and health scams", items: [
        { name: "Health fraud scams", org: "US Food and Drug Administration (FDA)", url: "https://www.fda.gov/consumers/health-fraud-scams", for: "everyone", line: "How health scams work, and products the FDA has warned about.", pageDate: "22 Jul 2026" },
        { name: "Common health scams", org: "US Federal Trade Commission (FTC)", url: "https://consumer.ftc.gov/articles/common-health-scams", for: "everyone", line: "How to spot a false health claim, and where to report one.", pageDate: "Nov 2024" },
        { name: "Evaluating health information", org: "MedlinePlus, US National Library of Medicine", url: "https://medlineplus.gov/evaluatinghealthinformation.html", for: "everyone", line: "How to tell if a health website can be trusted.", pageDate: "26 Feb 2024" },
        { name: "Douching", org: "Office on Women's Health (US)", url: "https://womenshealth.gov/a-z-topics/douching", for: "everyone", line: "Why doctors say not to, and how to stay clean.", pageDate: "8 Dec 2026" }
      ]},
      { id: "sex", label: "Sex, pain and infections", items: [
        { name: "About chlamydia", org: "Centers for Disease Control and Prevention (CDC)", url: "https://www.cdc.gov/chlamydia/about/index.html", for: "everyone", line: "Signs, testing and treatment for a common STI.", pageDate: "31 Jan 2025" },
        { name: "About pelvic inflammatory disease", org: "CDC", url: "https://www.cdc.gov/pid/about/index.html", for: "everyone", line: "What PID is, its signs, and how to lower the risk.", pageDate: "13 Dec 2023" },
        { name: "Vaginismus", org: "NHS (UK)", url: "https://www.nhs.uk/conditions/vaginismus/", for: "everyone", line: "When the vagina tightens on its own, and how it is treated.", pageDate: "Reviewed 13 May 2024" },
        { name: "love is respect", org: "love is respect (US)", url: "https://www.loveisrespect.org/", for: "teens", line: "Help for young people worried about a relationship. Call, text or chat.", pageDate: "Checked 21 Dec 2026" },
        { name: "Childhelp National Child Abuse Hotline", org: "Childhelp (US)", url: "https://www.childhelphotline.org/", for: "everyone", line: "For anyone worried about or affected by child abuse. Call, text or chat.", pageDate: "Checked 21 Dec 2026" }
      ]}
    ]
  },

  // Real stories only. Each one comes from an adult (18+) interview with signed
  // consent, and the teller approved the final words. See TESTIMONIES.md.
  // Never put a sample or made-up story here. Leave the list empty until then.
  // Story shape:
  //   { id: "v001", consentRef: "C-001", name: "Chosen name or 'Anonymous'",
  //     region: "Broad region, optional", role: "Optional, e.g. 'Graduate student'",
  //     started: 12, diagnosed: 24, ages: "all" or "older",
  //     lines: ["Their words.", "One idea per line.", "5 to 8 lines."] }
  //   consentRef points to the private consent log, which never goes in this repo.
  //   ages: "all" shows the story to 11 to 13 too; "older" shows it to 14 to 18 only.
  voices: {
    heading: "Voices",
    intro: "Women from all over the world who live with endometriosis: students at Harvard and other universities, women in different countries, and women living in crisis zones.",
    placeholder: "Testimonies will appear here once people have shared them with their consent. No real stories have been added yet.",
    howLabel: "How each story will look:",
    layout: { name: "Name, chosen name, or Anonymous", region: "Region (optional)", lines: "Their words, in a few short lines.", started: "Symptoms started at [age]", diagnosed: "Diagnosed at [age]" },
    startedLabel: "Symptoms started at",
    diagnosedLabel: "Diagnosed at",
    consentLine: "Shared with their written consent.",
    notAdvice: "Each story is one person's experience, not medical advice. What helped one person may not help another.",
    howShared: "Stories come from adults who chose to be interviewed. You cannot send a story through this site.",
    stories: []
  },

  // Practice rounds, five cards for each topic, added 28 Dec 2026. They took the place of "Check what you learned".
  // Every fact here is also on the site, most of them on that topic's own page, where its sources are listed. Change both
  // together. A few are not in a page's text, and their sources are in that page's list: a towel around a heating pad on
  // pain (NHS), why a tampon will not go in on born (Boston Children's), when to call after keyhole surgery on tests (NHS,
  // Laparoscopy), the exam and the tampon card on sexpain, washing after sex on sti, and hidden medicines on myths (FDA).
  // Every "fine" card says when to tell a doctor (tell), and every "check" card says when to go right away (go).
  // kind: "sort" (is: fine, check or now), "fact" (is: Fact or Myth) or "story" (a made-up person; best: the right choice, counted from 0).
  // soft: a short note for one wrong pick. note: the same for a story's choices. line: words to use with a doctor.
  learn: {
    link: "Practice",
    title: "Practice:",
    panel: { heading: "Try 5 quick cards", lines: ["Can you tell what is fine and what needs a check? Every card tells you why.", "Nothing you tap is saved."], start: "Start" },
    tags: { sort: "Fine, check, or now?", story: "Made-up story", fact: "Myth or fact?" },
    sort: [{ id: "fine", label: "Usually fine" }, { id: "check", label: "Get it checked", sub: "Make a doctor's appointment" }, { id: "now", label: "Get help right away", sub: "Emergency room or urgent care" }],
    fact: [{ id: "Myth", label: "Myth" }, { id: "Fact", label: "Fact" }],
    heads: { fine: "This is usually fine.", check: "This is worth getting checked.", now: "Get help right away.", Fact: "It is a fact.", Myth: "It is a myth." },
    soft: { "fine:now": "You do not need an emergency room for this one.", "check:now": "You can make an appointment for this one.", "now:check": "Do not wait for an appointment with this one." },
    tell: "Tell a doctor if", go: "Get help right away if",
    yes: ["Yes.", "That is right.", "You got it."],
    ok: "It is always OK to ask.",
    no: "Not quite.",
    picked: "You picked this",
    of: "of",
    finish: "See how it went",
    redo: "One more look",
    redoDone: "That is all of them.",
    done: "You finished",
    knew: "You knew",
    knewAll: "You knew all",
    firstTry: "on the first try.",
    keep: "To remember",
    over: "Go over the",
    missed: "you missed",
    over1: "Go over the one you missed",
    nextTopic: "Next:",
    again: "Start again",
    back: "Back to",
    topics: {
      body: { cards: [
        { kind: "fact", say: "Pee and period blood come out of the same opening.", is: "Myth", why: ["Period blood leaves through the vagina. Pee has its own small opening."] },
        { kind: "sort", say: "Your periods started 2 years ago. This time, 40 days went by before the next one.", is: "fine", why: ["From 1 to 3 years after your first period, 21 to 45 days is usual."], tell: "you go more than 3 months without a period." },
        { kind: "story", story: ["Jada is 14. It hurts low in her belly every month, and she does not know the right words."], say: "What could help Jada at the doctor?", best: 1, head: "Jada can point to the place on a drawing.",
          opts: [{ t: "Wait until she knows every word", note: "She does not need perfect words to get help." }, { t: "Point to the place on a drawing" }, { t: "Say it is nothing", note: "Pain that bothers her is worth talking about." }],
          why: ["She can show a doctor one of the drawings on this site and point to where it hurts."], line: ["Jada can say", "\"It hurts here, and it comes every month.\""] },
        { kind: "fact", say: "Cramps come from the uterus squeezing to push the lining out.", is: "Fact", why: ["The uterus is a hollow muscle, about as big as your fist."] },
        { kind: "sort", say: "Every month, cramps keep you out of school and sports.", is: "check", why: ["Some cramping is common. Pain that keeps you from school, sleep or things you enjoy should be checked."], go: "the pain is sudden and very bad, or you have a fever or feel faint." }
      ], keep: ["Day 1 is the first day of your period.", "In the first years, 21 to 45 days from one period to the next is usual.", "Pain that keeps you from doing things should be checked."] },

      periods: { cards: [
        { kind: "sort", say: "You got your first period 8 months ago. Sometimes 5 weeks go by before the next one, and sometimes 7.", is: "fine", why: ["In the first year, gaps are common."], tell: "you go more than 3 months without one." },
        { kind: "fact", say: "Stress or a lot of sport can stop your periods, even if you look healthy.", is: "Fact", why: ["You do not have to have an eating disorder. Tell a doctor if they stop for more than 3 months."] },
        { kind: "sort", say: "You are 15 and have never had a period.", is: "check", why: ["No period by 15 is a reason to see a doctor. So is no period 3 years after your breasts started to grow."], go: "you cannot pee, or you get sudden, very bad belly pain." },
        { kind: "story", story: ["Lena is 16. She trains every day, and her periods stopped 4 months ago."], say: "What should Lena do?", best: 2, head: "Lena should tell a doctor.",
          opts: [{ t: "Enjoy the break", note: "A long time without periods can weaken her bones." }, { t: "Wait a year and see", note: "More than 3 months without a period is long enough to tell a doctor." }, { t: "Tell a doctor about the training and the missed periods" }],
          why: ["Stress, a lot of exercise or not eating enough is a common reason periods stop. A doctor can look for the cause, and will check for pregnancy too."], line: ["Lena can say", "\"My periods stopped 4 months ago, and I train every day.\""] },
        { kind: "sort", say: "You are 13 with no period yet. Your breasts started to grow last year, and nothing hurts.", is: "fine", why: ["The middle age for a first period is between 12 and 13, and later can still be healthy."], tell: "you turn 15 with no period, your belly hurts every month, or it has been 3 years since your breasts started to grow." }
      ], keep: ["Gaps are common in the first year.", "See a doctor if you are 15 with no period, or if you go more than 3 months without one.", "Stress, a lot of sport, not eating enough or pregnancy can stop periods. If you could be pregnant, do not wait. Take a test."] },

      hormones: { cards: [
        { kind: "sort", say: "Your cycle was 26 days last time and 31 days this time.", is: "fine", why: ["In adults, healthy cycles are about 3 to 5 weeks long. In your first years they can change even more."], tell: "you go more than 3 months without a period." },
        { kind: "fact", say: "A hormone blood test can show if you have endo.", is: "Myth", why: ["No hormone test can show it. Doctors use your story, a scan, and sometimes keyhole surgery."] },
        { kind: "story", story: ["Chloe is 16. An ad says her cramps come from \"estrogen dominance\" and sells a cream to fix it."], say: "What should Chloe do?", best: 1, head: "Chloe should ask a doctor first.",
          opts: [{ t: "Buy the cream and see", note: "Ask a doctor before you buy a hormone test, cream or supplement." }, { t: "Ask a doctor what is causing her cramps" }, { t: "Order a hormone test online", note: "One blood test may not show it, because estrogen goes up and down all month." }],
          why: ["The words \"estrogen dominance\" do not say why something is happening. Different problems come from different hormones."], line: ["Chloe can say", "\"What is causing my cramps, and how can we check?\""] },
        { kind: "sort", say: "Before every period you feel very low and angry. It gets better a few days after your period starts.", is: "check", why: ["It can be PMDD. Write down your mood every day until you see the doctor."], go: "you feel hopeless. In the US, call or text 988." },
        { kind: "fact", say: "\"It's hormonal\" can mean many different things.", is: "Fact", why: ["Different problems come from different hormones, so ask which one and how it can be checked."] }
      ], keep: ["Ask which hormone it could be, and how to check it.", "No hormone test can show endo.", "Tell a doctor if you feel very low before each period. If you feel hopeless, call or text 988 in the US."] },

      pain: { cards: [
        { kind: "sort", say: "You have cramps on the first day of your period. A heating pad helps, and you can still do your normal day.", is: "fine", head: "Cramps like these are usually fine.", why: ["Some cramping is common. It is often worst in the first day or two."], tell: "it gets worse, or keeps you from school, sleep or things you enjoy." },
        { kind: "sort", say: "Your cramps make you miss school almost every month.", is: "check", why: ["Pain that keeps you from school, sleep or things you enjoy should be checked.", "It happens to a lot of teens, and doctors should not brush it off."], go: "the pain is sudden and very bad, or you have a fever or feel faint." },
        { kind: "fact", say: "Heat can work about as well as ibuprofen for cramps.", is: "Fact", why: ["In two trials, heat worked about as well as ibuprofen. Wrap a heating pad or hot water bottle in a towel, and put it on your belly."] },
        { kind: "story", story: ["Sam is 16. Her doctor said to try heat and ibuprofen.", "After 3 months, her cramps still keep her in bed."], say: "What should Sam do next?", best: 1, head: "Sam should go back to the doctor.",
          opts: [{ t: "Take more ibuprofen than the label says", note: "Taking more than the label says is not safe. It can make her stomach bleed." }, { t: "Go back to the doctor and say it still hurts" }, { t: "Wait until next year and see", note: "Three months is long enough to wait." }],
          why: ["If treatment has not helped after 3 months, the doctor should try something else or look for another cause."], line: ["Sam can say", "\"I have tried this for 3 months and it still hurts. What else could it be?\""] },
        { kind: "sort", say: "A sudden, strong pain starts low in your belly, and you throw up. It does not feel like your usual cramps.", is: "now", why: ["It can be a twisted ovary, and that needs care fast. Tell an adult and go to an emergency room, even if the pain comes and goes."] }
      ], keep: ["Some cramping is common.", "Pain that keeps you from doing things should be checked.", "Sudden, strong pain that is not like your usual cramps needs help right away."] },

      endo: { cards: [
        { kind: "fact", say: "You can have endo even when your scan looks normal.", is: "Fact", why: ["Scans often miss the small spots on the surface."] },
        { kind: "sort", say: "You often get bad belly pain between periods too.", is: "check", why: ["Pain like this can have another cause, like endo.", "Write down when it comes and what it stopped you doing, and show a doctor."], go: "the pain is sudden and very bad, or you have a fever or feel faint." },
        { kind: "story", story: ["Maya is 16. Her scan was normal, but she still has bad pain every month."], say: "What should Maya do?", best: 0, head: "Maya should go back and say it still hurts.",
          opts: [{ t: "Go back and say it still hurts" }, { t: "Believe that nothing is wrong", note: "A normal scan does not rule out endo." }, { t: "Take medicine a friend got for endo", note: "A medicine that is safe for a friend may not be safe for her." }],
          why: ["Treatment can start based on her symptoms. She does not need surgery first."], line: ["Maya can say", "\"My scan was normal, and I still hurt every month. What can we try?\""] },
        { kind: "fact", say: "The more endo someone has, the more pain they have.", is: "Myth", why: ["The amount of endo does not tell you how much pain someone has."] },
        { kind: "sort", say: "You started a new hormone medicine, and now you feel hopeless.", is: "now", why: ["Some hormone medicines can lower your mood. Tell someone now, and call the doctor.", "In the US, you can call or text 988."] }
      ], keep: ["A normal scan does not rule out endo.", "The amount of endo does not tell you how much it hurts.", "If your mood drops on a medicine, tell someone and call the doctor right away."] },

      gut: { cards: [
        { kind: "fact", say: "You can have IBS and endo at the same time.", is: "Fact", why: ["People with endo are about 3 times more likely to have IBS."] },
        { kind: "sort", say: "You see blood in your poop around your period.", is: "check", why: ["Blood in your poop always needs a doctor. Write down when it happens."], go: "there is a lot of blood, you feel faint, or you have been taking ibuprofen." },
        { kind: "story", story: ["Aisha is 17. Treatment for IBS has not helped, and her belly gets worse around every period."], say: "What should Aisha tell her doctor?", best: 1, head: "Aisha should say that it follows her cycle.",
          opts: [{ t: "Nothing, because it is only IBS", note: "IBS treatment that does not help is a clue in itself." }, { t: "That it follows her cycle" }, { t: "That she will just live with it", note: "She does not have to live with it. A doctor can look for the cause." }],
          why: ["Clues that point to endo: it follows your period, your periods hurt a lot, or IBS treatment does not help."], line: ["Aisha can say", "\"It follows my cycle, and the IBS treatment is not helping.\""] },
        { kind: "fact", say: "If a camera look inside your bowel is normal, you cannot have bowel endo.", is: "Myth", why: ["Bowel endo usually starts on the outside of the bowel. So this test, called a colonoscopy, can look normal."] },
        { kind: "sort", say: "You get sudden chest pain, and it is hard to breathe.", is: "now", why: ["This is an emergency. Call 911 in the US, or your local emergency number."] }
      ], keep: ["Blood in your poop always needs a doctor.", "Write down gut, chest and shoulder symptoms next to the dates of your period.", "Sudden chest pain or trouble breathing is an emergency."] },

      born: { cards: [
        { kind: "fact", say: "Every uterus forms the same way.", is: "Myth", why: ["About 5 or 6 in every 100 women have a uterus or vagina that formed differently."] },
        { kind: "sort", say: "Your belly hurts every month, but your period has never come.", is: "check", why: ["Period blood can be blocked inside, for example by a closed hymen. Tell a doctor soon."], go: "you cannot pee, or the pain is sudden and very bad." },
        { kind: "story", story: ["Zoe is 15. Tampons will not go in, and she feels embarrassed."], say: "What should Zoe do?", best: 2, head: "Zoe can ask a doctor or nurse why.",
          opts: [{ t: "Push harder", note: "Pushing harder can hurt, and it does not tell her the reason." }, { t: "Decide something is wrong with her", note: "It is not her fault, and a doctor or nurse can help." }, { t: "Ask a doctor or nurse why" }],
          why: ["There can be many reasons, like feeling tense, a very small opening, or a wall inside the vagina that she was born with."], line: ["Zoe can say", "\"Tampons never go in. Could there be a wall, or is it something else?\""] },
        { kind: "sort", say: "You have belly pain every month and no period. Today you cannot pee.", is: "now", why: ["Trapped blood can be the reason. Tell an adult and go to an emergency room."] },
        { kind: "fact", say: "You can say stop during a scan or an exam.", is: "Fact", why: ["You can also ask the doctor to explain each step first."] }
      ], keep: ["Bodies can form in different ways before birth. It is not your fault.", "Pain every month with no period needs a doctor.", "If you cannot pee, get help right away."] },

      pmos: { cards: [
        { kind: "fact", say: "PMOS means your ovaries are full of cysts.", is: "Myth", why: ["The small round spaces are follicles, where eggs grow. Every ovary has them."] },
        { kind: "sort", say: "You got your first period 3 years ago. Now 4 months have gone by without one.", is: "check", why: ["Tell a doctor if you go more than 3 months without a period, unless you take hormones that stop them.", "If you could be pregnant, do not wait. Take a test."], go: "you could be pregnant and have bad belly pain or bleeding." },
        { kind: "sort", say: "You have a few pimples and some hair on your legs. Your period comes every month.", is: "fine", why: ["Some hair and some acne are part of growing up."], tell: "your periods get far apart, or you get thick, dark hair on your face, chest, belly or back." },
        { kind: "story", story: ["Priya is 16. Her periods come every 3 or 4 months, and she has thick, dark hair on her chin.", "Her mother has PMOS."], say: "What should Priya tell the doctor?", best: 1, head: "Priya should tell the doctor all three things.",
          opts: [{ t: "Only about the hair", note: "The doctor needs all the clues together." }, { t: "All three things" }, { t: "Nothing, because it is just her age", note: "Long gaps together with extra hair are worth a check." }],
          why: ["Doctors look for irregular periods together with signs of extra androgens, hormones that can cause extra hair or acne.", "PMOS also runs in families."], line: ["Priya can say", "\"Could this be PMOS? What else could it be?\""] },
        { kind: "fact", say: "You can still get pregnant with PMOS.", is: "Fact", why: ["You can, even if your periods are far apart. It does not work as birth control.", "Many people with PMOS can have children one day."] }
      ], keep: ["Tell a doctor if you go more than 3 months without a period.", "Some hair and some acne are part of growing up.", "There are treatments for periods, skin and hair."] },

      adeno: { cards: [
        { kind: "fact", say: "Only older women get adenomyosis.", is: "Myth", why: ["Doctors used to think so. Scans now show it in some teens too."] },
        { kind: "sort", say: "Your periods hurt a lot, and you pass clots as big as a quarter.", is: "check", why: ["Very painful, heavy periods can be a sign of adenomyosis. Tell a doctor about both the pain and the bleeding."], go: "you soak a pad every hour for more than 2 hours in a row, or feel dizzy or faint." },
        { kind: "fact", say: "You can have adenomyosis and endo at the same time.", is: "Fact", why: ["About half of people with adenomyosis also have endo."] },
        { kind: "story", story: ["Sara is 18 and has endo. She told her doctor about the pain, but not about her heavy bleeding."], say: "What should Sara do next?", best: 2, head: "Sara should tell the doctor about both.",
          opts: [{ t: "Wait for the doctor to ask", note: "The doctor may not know there is something to ask about." }, { t: "Keep quiet, because it is embarrassing", note: "Doctors talk about bleeding every day." }, { t: "Tell the doctor about the bleeding too" }],
          why: ["Adenomyosis can cause both, so both are clues."], line: ["Sara can say", "\"Could this be adenomyosis as well as endo?\""] },
        { kind: "sort", say: "You have soaked a pad every hour since this morning, and you feel faint.", is: "now", why: ["That is too much blood to lose. Tell an adult and go to an emergency room."] }
      ], keep: ["Tell the doctor about the pain and the bleeding.", "You can have adenomyosis and endo together.", "If you soak a pad every hour for more than 2 hours in a row, get help right away."] },

      fibroids: { cards: [
        { kind: "fact", say: "Fibroids are cancer.", is: "Myth", why: ["Fibroids are growths of muscle in the uterus. They are not cancer."] },
        { kind: "sort", say: "Your period lasts 9 days every month.", is: "check", why: ["Bleeding for more than 7 days is a reason to see a doctor. So are clots as big as a quarter."], go: "you soak a pad every hour for more than 2 hours in a row, or feel dizzy or faint." },
        { kind: "story", story: ["Nina is 17. Her periods are long and heavy, and she is tired all the time."], say: "What should Nina ask for?", best: 0, head: "Nina should ask to be checked.",
          opts: [{ t: "A check for anemia, and for the cause" }, { t: "Nothing. She just needs more sleep", note: "Rest is good, but it does not find the reason." }, { t: "Her aunt's fibroid medicine", note: "A medicine that is safe for her aunt may not be safe for her." }],
          why: ["Losing a lot of blood can make you very tired. Doctors call it anemia, and a blood test can show it."], line: ["Nina can say", "\"My periods are heavy and I am always tired. Can you check me for anemia?\""] },
        { kind: "fact", say: "Most people with fibroids notice nothing.", is: "Fact", why: ["About 3 in 10 have symptoms."] },
        { kind: "sort", say: "You have soaked a pad every hour for 3 hours, and you feel dizzy.", is: "now", why: ["Soaking a pad every hour for more than 2 hours in a row is too much. So is bleeding that makes you dizzy. Tell an adult and go to an emergency room."] }
      ], keep: ["Fibroids are not cancer, and they are very rare in teens.", "Bleeding for more than 7 days needs a check.", "If you soak a pad every hour for more than 2 hours in a row, get help right away."] },

      bc: { cards: [
        { kind: "fact", say: "Birth control is only for people who are having sex.", is: "Myth", why: ["Doctors also use it for pain, heavy bleeding, acne and more."] },
        { kind: "sort", say: "You started a new pill last month, and you bleed a little between periods.", is: "fine", why: ["Bleeding between periods is common in the first few months."], tell: "it is heavy, goes on for more than 3 months, or comes after sex." },
        { kind: "story", story: ["Emma is 17. She sees zigzag lines before her headaches, and she wants the pill for her cramps."], say: "What should Emma tell the doctor?", best: 0, head: "Emma should talk about the zigzag lines.",
          opts: [{ t: "About the zigzag lines" }, { t: "Nothing, because headaches do not matter here", note: "Headaches do matter here. The kind of headache changes which birth control is safe." }, { t: "That she wants the pill her friend takes", note: "The pill that suits a friend may not be safe for her." }],
          why: ["That can be migraine with aura. People who get it should not use kinds with estrogen, and there are other kinds."], line: ["Emma can say", "\"I see zigzag lines before a headache. Which kinds are safe for me?\""] },
        { kind: "fact", say: "If one kind of birth control did not help, another kind still might.", is: "Fact", why: ["If one kind did not help or made you feel worse, others can be different."] },
        { kind: "sort", say: "You take the combined pill. One leg is swollen and hurts.", is: "now", why: ["It can be a blood clot. Tell an adult, go to an emergency room, and say which birth control you use."] }
      ], keep: ["Doctors use birth control for pain and bleeding too.", "Tell the doctor about migraines, blood clots and every medicine you take.", "Pain and swelling in one leg, chest pain, or a sudden, very bad headache needs help right away."] },

      tests: { cards: [
        { kind: "fact", say: "A blood test can tell for sure if you have endo.", is: "Myth", why: ["Some companies sell one, but it can be wrong, and doctors' groups say not to use it.", "Doctors start by talking about your symptoms. Then they often do an ultrasound."] },
        { kind: "sort", say: "Your ultrasound was normal, but bad pain still comes every month.", is: "check", why: ["No single test finds everything. Your pain is real, even when a test is normal."], go: "the pain is sudden and very bad, or you have a fever or feel faint.", line: ["You can ask", "\"What happens if it is normal and I still have pain?\""] },
        { kind: "fact", say: "An MRI uses X-rays.", is: "Myth", why: ["It uses a strong magnet and radio waves. It is loud, and you get ear protection."] },
        { kind: "story", story: ["Hana is 14. The doctor says she may need an exam inside her body, and she is scared."], say: "What can Hana do?", best: 2, head: "Hana can ask if she really needs it.",
          opts: [{ t: "Say yes, because she has to", note: "She does not have to say yes." }, { t: "Leave and never go back", note: "She can still get help without the exam." }, { t: "Ask if she really needs it" }],
          why: ["Many teens do not need one. She can say no, ask for a woman doctor, or bring someone."], line: ["Hana can say", "\"What are you looking for? Is there another way to check?\""] },
        { kind: "sort", say: "You had keyhole surgery yesterday, and your shoulder aches a little.", is: "fine", why: ["Your shoulder can hurt after keyhole surgery."], tell: "you get a fever, or your belly pain gets worse.", go: "you have chest pain, trouble breathing, or a swollen, painful leg." }
      ], keep: ["No single test finds everything.", "You can say no to an exam inside your body.", "Ask what a test can miss."] },

      tss: { cards: [
        { kind: "sort", say: "You change your tampon every 5 hours, and you use a pad at night.", is: "fine", head: "That is a good way to do it.", why: ["The advice is every 4 to 6 hours, never more than 8, and a pad at night."] },
        { kind: "fact", say: "TSS can happen with a menstrual cup too.", is: "Fact", why: ["It is rare, and it can happen with tampons or cups. Do not leave either in longer than its instructions say."] },
        { kind: "story", story: ["Mia is 15. She forgot her tampon for 9 hours. She feels fine."], say: "What should Mia do?", best: 1, head: "Mia should take it out now.",
          opts: [{ t: "Leave it in until it is full", note: "The risk goes up the longer one stays in." }, { t: "Take it out now, and know the signs of TSS" }, { t: "Go to the emergency room now", note: "She feels fine, and TSS is rare." }],
          why: ["If she gets a sudden high fever, throws up, has diarrhea, feels dizzy, or gets a rash like a sunburn, she needs help right away."] },
        { kind: "fact", say: "It is fine to leave a tampon in for 10 hours while you sleep.", is: "Myth", why: ["That is too long. The US limit is 8 hours, and France's health safety agency says 6. At night, use a pad."] },
        { kind: "sort", say: "You have a tampon in. You suddenly get a high fever, throw up and feel dizzy.", is: "now", why: ["Take the tampon out and go to an emergency room. Do not drive yourself. Tell them you were using a tampon."] }
      ], keep: ["Change a tampon every 4 to 6 hours. Never leave one in for more than 8 hours.", "Use a pad at night.", "If you get a sudden high fever during your period or soon after, get help right away."] },

      vulva: { cards: [
        { kind: "fact", say: "Your vulva can hurt even when every infection test is negative.", is: "Fact", why: ["The pain is still real. It can be vulvodynia."] },
        { kind: "sort", say: "Your vulva has burned for 4 months, and the infection tests are negative.", is: "check", why: ["Pain there for 3 months or more, with no other cause, can be vulvodynia."], line: ["You can ask", "\"Could this be vulvodynia?\""] },
        { kind: "fact", say: "Perfumed products help a sore vulva.", is: "Myth", why: ["Do not use perfumed products there. Use mild soap or just water."] },
        { kind: "story", story: ["Ines is 17. Her vulva pain started two months after a new pill for endo."], say: "What should Ines do?", best: 2, head: "Ines should tell the doctor when it started.",
          opts: [{ t: "Stop the pill today", note: "Endo pain can come back after stopping, so ask the doctor first." }, { t: "Put up with it", note: "She does not have to put up with pain in her vulva." }, { t: "Tell the doctor when it started" }],
          why: ["Doctors are still studying if pills can play a part. The doctor can talk about other options."], line: ["Ines can say", "\"The pain began after I started this pill. What other options are there?\""] },
        { kind: "fact", say: "Vulvodynia can start in your teens.", is: "Fact", why: ["It can start at any age. For some, it starts the first time they try a tampon."] }
      ], keep: ["You do not have to put up with it.", "Use mild soap or just water, and nothing perfumed.", "Tell the doctor where it hurts, what it feels like and when it started."] },

      sexpain: { cards: [
        { kind: "fact", say: "Pain during sex is something you just have to live with.", is: "Myth", why: ["It often has a cause that can be treated. Tell a doctor where it hurts."] },
        { kind: "story", story: ["Ana is 17. Sex hurts, and her boyfriend tells her to keep going."], say: "What can Ana do?", best: 0, head: "Ana can stop, and tell a doctor.",
          opts: [{ t: "Stop, and tell a doctor where it hurts" }, { t: "Keep going, so he does not get upset", note: "She never owes anyone sex." }, { t: "Decide that sex always hurts", note: "Pain often has a cause that can be treated." }],
          why: ["She can always say no, and when she says it hurts, he should stop too. Pushing her is not OK, and it is not her fault.", "She can tell an adult she trusts, or text LOVEIS to 22522 in the US."], line: ["Ana can tell the doctor", "\"It hurts deep inside. It started a few months ago.\""] },
        { kind: "fact", say: "No exam can show whether you have had sex.", is: "Fact", why: ["The World Health Organization says \"virginity tests\" have no science behind them.", "If someone did something you did not want, a hospital can still help you."] },
        { kind: "sort", say: "Deep pain during sex keeps coming back.", is: "check", why: ["Deep pain can come from endo or from an infection called PID. Both can be treated, so see a doctor soon."], go: "pain low in your belly is very bad or getting worse, or you have a high fever or feel faint." },
        { kind: "fact", say: "Using a tampon means you are not a virgin.", is: "Myth", why: ["Using a tampon is not sex, so it does not change that."] }
      ], keep: ["Stop if it hurts. You never owe anyone sex.", "Pain often has a cause that can be treated.", "Tell the doctor if it hurts at the opening or deep inside."] },

      sti: { cards: [
        { kind: "fact", say: "You would always notice if you had an STI.", is: "Myth", why: ["Often there are no signs at all. A test is how you find out."] },
        { kind: "story", story: ["Kai and Jo had sex last night, and the condom broke."], say: "What should they do?", best: 1, head: "They should talk to a doctor or clinic today.",
          opts: [{ t: "Wait a week to see if anything feels wrong", note: "Some medicine only works if it starts in the first days." }, { t: "Talk to a doctor or clinic today" }, { t: "Wash inside the vagina", note: "Washing inside does not stop STIs, and it can raise the chance of getting one." }],
          why: ["PEP, a medicine that can prevent HIV, has to start within 3 days. Emergency birth control works best as soon as possible.", "If the clinic is closed, go to urgent care or an emergency room."], line: ["They can ask", "\"The condom broke last night. What do we need, and how fast?\""] },
        { kind: "sort", say: "You have sex and feel fine, and you have never been tested.", is: "check", why: ["If you are having sex and are under 25, get tested for chlamydia and gonorrhea every year."], go: "you get bad pain low in your belly, a high fever, or feel faint." },
        { kind: "fact", say: "Chlamydia can be cured.", is: "Fact", why: ["The right medicine can cure it. That is one reason to get tested."] },
        { kind: "sort", say: "You are on day 4 of antibiotics for PID. You still have a fever, and the pain is worse.", is: "now", why: ["You should start to feel better within 3 days. If you do not, go back right away. Some people need care in a hospital."] }
      ], keep: ["Often there are no signs, so testing matters.", "If a condom breaks, get help the same day if you can.", "If PID medicine has not helped within 3 days, go back right away."] },

      myths: { cards: [
        { kind: "fact", say: "If a product is \"all natural,\" it is safe.", is: "Myth", why: ["Natural things can hurt you too. The FDA has found strong medicines hidden in some \"all natural\" products."] },
        { kind: "story", story: ["Tia is 15. A video says one tea fixes cramps, bloating and acne in a week.", "The offer ends tonight."], say: "What should Tia do?", best: 2, head: "Tia should wait and ask.",
          opts: [{ t: "Buy it before the offer ends", note: "Rushing you is a warning sign." }, { t: "Buy it, because the reviews are good", note: "Reviews can be fake." }, { t: "Wait, and ask a doctor or pharmacist" }],
          why: ["There are three warning signs: one product for many problems, fast results, and a rush to buy."], line: ["Tia can ask", "\"Is there proof that this works, and is it safe for me?\""] },
        { kind: "fact", say: "A tampon cannot get lost inside you.", is: "Fact", why: ["It stays in your vagina. If you cannot get it out, see a doctor or nurse the same day."] },
        { kind: "fact", say: "If a supplement is sold in a US store, the FDA has checked that it works.", is: "Myth", why: ["Supplements can be sold in the US without the FDA approving them first."] },
        { kind: "sort", say: "You tried a product from an ad, and now it is stuck inside your vagina.", is: "now", why: ["A doctor or nurse can take it out. It is not your fault, and you can bring the box or a photo of it."] }
      ], keep: ["One product for many problems is a warning sign.", "Wait a day before you buy anything.", "Ask if there is proof, and if it is safe for you."] }
    }
  },

  // Where every patient quote comes from. Titles, journals and years were read
  // from PubMed Central on 13 Dec 2026. Add a line here for each new study quoted.
  quoteSources: {
    link: "Where the quotes come from",
    heading: "Where the quotes come from",
    intro: [
      "Every quote on Endopedia is real. None was written for this site.",
      "The words come from people who took part in research studies about endometriosis and period problems. The researchers printed their words in medical and health journals that anyone can read for free.",
      "Each quote was checked word for word against its source on 23 Dec 2026."
    ],
    facts: [
      "Names are not given, the same as in the studies.",
      "Some quotes were translated into English by the researchers.",
      "Two quotes on the Two uteruses card come from patient stories that hospitals published, because no open study was found."
    ],
    listHeading: "The studies",
    fromStudy: "From a research study:",
    fromStory: "From a hospital patient story:",
    storyTitle: "Patient story",
    one: "quote used here",
    many: "quotes used here",
    open: "Read it",
    all: "See every study the quotes come from",
    studies: {
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC12232144/": { title: "'I don't know what normal has been': a grounded theory exploration of the journey to endometriosis diagnosis", journal: "BMC Women's Health", year: "2025" },
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC11914864/": { title: "Development of the COMPASS model of endometriosis: A COmprehensive model of pain encompassing agency, systemic factors and sense making", journal: "British Journal of Health Psychology", year: "2025" },
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC12083814/": { title: "\"Take me seriously\": A qualitative interview study exploring healthcare experiences of endometriosis patients", journal: "PLOS ONE", year: "2025" },
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC8339952/": { title: "Constellations of pain: a qualitative study of the complexity of women's endometriosis-related pain", journal: "British Journal of Pain", year: "2021" },
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC13764372/": { title: "Experiences of Diagnostic Delay and Fertility Anxiety Among Women with Endometriosis: A Qualitative Study", journal: "Journal of Clinical Medicine", year: "2026" },
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC13195239/": { title: "Yearning for movement. A qualitative interview study exploring physical activity in the context of endometriosis-associated chronic pain", journal: "Women's Health", year: "2026" },
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC8046092/": { title: "Exploring the impact of endometriosis on women's lives: A qualitative study in Iran", journal: "Nursing Open", year: "2021" },
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC13573374/": { title: "Living with adenomyosis and involuntary childlessness: a qualitative interview study", journal: "BMC Women's Health", year: "2026" },
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC11295660/": { title: "Patients' motives and considerations on treatment decision-making for heavy menstrual bleeding: a qualitative study", journal: "BMC Women's Health", year: "2024" },
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC4287196/": { title: "Impact of endometriosis on women's lives: a qualitative study", journal: "BMC Women's Health", year: "2014" },
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC13548267/": { title: "Exploring women's experiences of informational support provided by gynaecologists in endometriosis care: a qualitative study", journal: "BMJ Open", year: "2026" },
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC8984272/": { title: "Communicating Endometriosis Pain in France and Australia: An Interview Study", journal: "Frontiers in Global Women's Health", year: "2022" },
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC10905982/": { title: "Living With Endometriosis: A Reflexive Thematic Analysis Examining Women's Experiences With the Irish Healthcare Services", journal: "Qualitative Health Research", year: "2024" },
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC10214564/": { title: "Experiences of dysmenorrhea and its treatment among allistic and autistic menstruators: a thematic analysis", journal: "BMC Women's Health", year: "2023" },
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC13693398/": { title: "When Menstrual Pain Becomes Care-Worthy: A Qualitative Study of Delayed Care-Seeking Among Young Women With Function-Limiting Dysmenorrhoea in Southwest China", journal: "Health Expectations", year: "2026" },
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC12794361/": { title: "Experience of endometriosis pain: a qualitative study", journal: "Pain", year: "2026" },
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC10571435/": { title: "A qualitative investigation into the role of illness perceptions in endometriosis-related quality of life", journal: "Journal of Health Psychology", year: "2023" },
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC12229034/": { title: "Navigating healthcare in higher education for students with gynaecological pain: an exploratory survey", journal: "BMC Women's Health", year: "2025" },
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC12901324/": { title: "Barriers affecting medication adherence to dienogest among patients with ovarian endometriosis: a qualitative study", journal: "Frontiers in Medicine", year: "2026" },
      "https://www.yalemedicine.org/news/mullerian-anomalies-ohvira": { story: true, journal: "Yale Medicine" },
      "https://www.hshs.org/st-vincent-childrens/patient-stories/bethany-s-story": { story: true, journal: "St. Vincent Children's Hospital" }
    }
  },

  // About this tool. Every line here must stay true. Change meta.updated
  // whenever the text changes.
  about: {
    link: "About",
    heading: "About Endopedia",
    intro: [
      "Endopedia is a free learning tool about period pain, endometriosis and related conditions. It is written for ages 14 to 18.",
      "It helps you notice signs, find the words for them, and take them to a doctor."
    ],
    review: {
      heading: "Medical review",
      lines: [
        "A doctor has reviewed this site."
      ]
    },
    statSources: "research sources",
    statLinks: "trusted links",
    linksBtn: "See the trusted links",
    updatedLabel: "Text last updated:",
    sections: [
      { id: "who", heading: "Who can use it", items: [
        "It is written for ages 14 to 18. Anyone can use it, whatever their gender, and you do not need to have periods.",
        "Friends, parents, teachers and school nurses can use it to learn the signs too.",
        "If you are under 14, read it with an adult you trust."
      ]},
      { id: "why", heading: "Why it exists", lines: [
        "Endopedia was started by a survivor of endometriosis and other women's health conditions.",
        "She is building it so girls learn the signs early."
      ]},
      { id: "not", heading: "What it cannot do", items: [
        "It cannot diagnose you. Only a doctor can.",
        "The quiz looks for signs of endometriosis and PMOS (PCOS). It is not a tested medical screening test.",
        "If the quiz finds few signs or none, that does not rule anything out. If something worries you, see a doctor anyway.",
        "It does not replace a visit, and it does not tell you which medicine to take."
      ]},
      { id: "facts", heading: "Where the facts come from", items: [
        "Health bodies: the World Health Organization, the CDC and FDA (US), ACOG (US women's health doctors), the NHS and NICE (UK), and guidelines or health agencies from France, Germany, Canada and Australia.",
        "Peer-reviewed studies, most of them free for anyone to read.",
        "Each page has a Read the research list. Every item links to the source and says which fact it supports.",
        "Numbers are given the way the studies give them. Where studies disagree, the page gives a range."
      ]},
      { id: "words", heading: "Quotes and pictures", items: [
        "Quotes are from patients in published studies, and two are from patient stories that hospitals published. All are copied word for word, and each one names its source and links to it.",
        "Medical pictures come from openly licensed papers and are credited on each page.",
        "Photos from surgery stay hidden until you tap to see them."
      ]},
      { id: "privacy", heading: "Your privacy", items: [
        "No sign-up and no account.",
        "No cookies, no ads and no tracking.",
        "Your answers stay in this page only. They are never sent anywhere, and they are gone when you close or reload it.",
        "The address bar shows which page you are on. It never holds your answers.",
        "Links under Learn more go to other websites with their own privacy rules."
      ]},
      { id: "money", heading: "Who pays for it", lines: [
        "Nobody. Endopedia has no sponsors and sells nothing. No company that makes medicines or period products has paid for it or shaped it."
      ]}
    ]
  },

  end: {
    heading: "You did it.",
    lines: [
      "Pain that changes your life deserves to be taken seriously, and asking for help is the right thing to do.",
      "You can come back any time."
    ],
    restart: "Start again",
    topics: "Read the topics",
    doneLabel: "What you did",
    done: [
      "You learned the signs worth checking.",
      "You made a card to show a doctor.",
      "You know who to tell and what to say."
    ]
  },

  // Tap-to-define words. Each meaning repeats a line already on the site.
  glossary: {
    close: "Got it",
    terms: [
      { word: "adhesions", means: "Bands that join parts that should move freely." },
      { word: "laparoscopy", means: "Keyhole surgery. A camera goes in through a small cut near the belly button." },
      { word: "peritoneum", means: "The thin lining inside your belly." },
      { word: "endometrioma", means: "A cyst in the ovary filled with old, dark blood." },
      { word: "prostaglandins", means: "Chemicals the lining of the uterus makes. They make the uterus squeeze." },
      { word: "follicles", means: "Small round spaces in the ovary where eggs grow. Every ovary has them." },
      { word: "androgens", means: "Hormones like testosterone. Everyone has some." },
      { word: "cervix", means: "The opening at the bottom of the uterus." },
      { word: "diaphragm", means: "The muscle under your lungs that helps you breathe." },
      { word: "hymen", means: "Thin tissue at the opening of the vagina." },
      { word: "progestin", means: "A medicine that acts like the hormone progesterone." },
      { word: "pituitary", means: "A small gland in the brain." },
      { word: "thyroid", means: "A gland in your neck. It sets how fast your body works." },
      { word: "IBS", means: "Irritable bowel syndrome. It has many of the same symptoms as endo in the gut." },
      { word: "MRI", means: "A scan. A strong magnet and radio waves make detailed pictures." },
      { word: "ultrasound", means: "A scan. Sound waves make a live picture." }
    ]
  }
};
