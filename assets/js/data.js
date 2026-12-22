/* PLINTH — project data (shared by index and project page) */

const PROJECTS = [
  {
    slug: "wadi-house",
    img: "arch-project-1.jpg",
    gallery: ["arch-project-1.jpg", "arch-detail.jpg"],
    year: "2024",
    facts: { en: { loc: "Siwa, Egypt", prog: "Private residence", area: "320 m²", status: "Completed", client: "Private" },
             ar: { loc: "سيوة، مصر", prog: "مسكن خاص", area: "٣٢٠ م²", status: "مكتمل", client: "عميل خاص" } },
    en: {
      name: "Wadi House",
      tag: "Siwa · 2024",
      body: [
        "A house for a family that spends four months of the year in the oasis and the rest in Cairo. The brief was one sentence long: keep the sand out and the sky in.",
        "The plan is a thick salt-and-plaster wall around two courtyards, with the rooms pushed to the north edge for the good light. The pool is not really a pool; it is a cistern that doubles as one, filled from the winter rain off the roof.",
        "It was built by local labour over fourteen months in kershef and lime plaster, with a concrete ring beam that lets the walls stand thinner than tradition allows."
      ]
    },
    ar: {
      name: "بيت الوادي",
      tag: "سيوة · ٢٠٢٤",
      body: [
        "بيت لأسرة تقضي أربعة أشهر من العام في الواحة والباقي في القاهرة. كان موجز المشروع جملة واحدة: امنع الرمل وأبقِ السماء.",
        "المخطط جدار سميك من الملح والملاط يحيط بفناءين، مع دفع الغرف إلى الحافة الشمالية طلباً للضوء الجيد. وحوض السباحة ليس حوضاً في الحقيقة، بل صهريج يؤدي الدور نفسه، يُملأ من مياه الأمطار الشتوية الساقطة على السطح.",
        "بُني بأيدٍ محلية على مدى أربعة عشر شهراً بالكرشيف والملاط الجيري، مع كمرة خرسانية محيطة تسمح للجدران بأن تكون أرفع مما تسمح به الطريقة التقليدية."
      ]
    }
  },
  {
    slug: "beit-al-fen",
    img: "arch-project-2.jpg",
    gallery: ["arch-project-2.jpg", "arch-project-6.jpg"],
    year: "2023",
    facts: { en: { loc: "Cairo, Egypt", prog: "Cultural centre", area: "2,400 m²", status: "Completed", client: "Cultural foundation" },
             ar: { loc: "القاهرة، مصر", prog: "مركز ثقافي", area: "٢٤٠٠ م²", status: "مكتمل", client: "مؤسسة ثقافية" } },
    en: {
      name: "Beit Al Fen",
      tag: "Cairo · 2023",
      body: [
        "A 1930s school building in Sayeda Zeinab, half-collapsed, bought by a foundation that wanted a cultural centre without demolishing what was there.",
        "We kept the brick arches and inserted a new concrete spine that carries the new floors, so the old walls carry nothing but themselves. Where a wall had already fallen, we rebuilt it in the same brick and left the joint visible.",
        "The courtyard is now a public room open to the street, behind a deep shaded arcade that keeps it usable in August."
      ]
    },
    ar: {
      name: "بيت الفن",
      tag: "القاهرة · ٢٠٢٣",
      body: [
        "مبنى مدرسة من ثلاثينيات القرن الماضي في السيدة زينب، نصفه منهار، اشترته مؤسسة أرادت مركزاً ثقافياً دون أن تهدم ما هو قائم.",
        "أبقينا أقواس الطوب وأدخلنا عموداً فقرياً خرسانياً جديداً يحمل الطوابق الجديدة، فلم يعد على الجدران القديمة أن تحمل سوى نفسها. وحيث كان الجدار قد سقط، أعدنا بناءه بالطوب نفسه وتركنا وصلة البناء ظاهرة.",
        "أصبح الفناء اليوم غرفة عامة مفتوحة على الشارع، خلف رواق عميق الظل يبقيه صالحاً للاستخدام في أغسطس."
      ]
    }
  },
  {
    slug: "qasr-tower",
    img: "arch-project-3.jpg",
    gallery: ["arch-project-3.jpg", "arch-detail.jpg"],
    year: "2025",
    facts: { en: { loc: "Cairo, Egypt", prog: "Workplace", area: "18,600 m²", status: "Under construction", client: "Developer" },
             ar: { loc: "القاهرة، مصر", prog: "مكاتب", area: "١٨٦٠٠ م²", status: "تحت الإنشاء", client: "مطوّر عقاري" } },
    en: {
      name: "Qasr Tower",
      tag: "Cairo · 2025",
      body: [
        "A fourteen-storey office building on a twenty-two metre plot, where every floor plate is a slightly different shape because each neighbour's right to light had to be settled separately.",
        "The facade is a rhythm of deep concrete fins, forty centimetres wide, that cut the afternoon sun before it reaches the glass. On the west side they are angled; on the east they are not.",
        "The ground floor is left to the street: a shaded colonnade, a café that pays rent, and the building's only entrance."
      ]
    },
    ar: {
      name: "برج قصر",
      tag: "القاهرة · ٢٠٢٥",
      body: [
        "مبنى مكاتب من أربعة عشر طابقاً على قطعة أرض بعرض اثنين وعشرين متراً، حيث تختلف مساحة كل طابق قليلاً لأن حق كل جار في الضوء استُوفي على حدة.",
        "الواجهة إيقاع من زعانف خرسانية عميقة بعرض أربعين سنتيمتراً، تقطع شمس العصر قبل أن تصل إلى الزجاج. في الجهة الغربية تكون مائلة، وفي الشرقية لا تكون.",
        "تُركت الأرضي للشارع: رواق مظلل، ومقهى يدفع إيجاره، والمدخل الوحيد للمبنى."
      ]
    }
  },
  {
    slug: "lattice-pavilion",
    img: "arch-project-4.jpg",
    gallery: ["arch-project-4.jpg", "arch-project-1.jpg"],
    year: "2022",
    facts: { en: { loc: "Aswan, Egypt", prog: "Pavilion", area: "180 m²", status: "Completed", client: "Botanical garden" },
             ar: { loc: "أسوان، مصر", prog: "جناح مظلل", area: "١٨٠ م²", status: "مكتمل", client: "حديقة نباتية" } },
    en: {
      name: "Lattice Pavilion",
      tag: "Aswan · 2022",
      body: [
        "A shade pavilion for a botanical garden: one hundred and eighty square metres of timber lattice, with no walls, no doors and no glass.",
        "The lattice was cut from forty-two rejected cedar beams from a workshop nearby, and assembled on site in nine days without a crane.",
        "It is designed to be repaired rather than maintained: every member can be replaced by two people with a saw."
      ]
    },
    ar: {
      name: "جناح الشبكة",
      tag: "أسوان · ٢٠٢٢",
      body: [
        "جناح مظلل لحديقة نباتية: مئة وثمانون متراً مربعاً من شبكة خشبية، بلا جدران ولا أبواب ولا زجاج.",
        "قُطعت الشبكة من اثنين وأربعين عارضة أرز مرفوضة من ورشة قريبة، وجُمعت في الموقع في تسعة أيام دون رافعة.",
        "صُمم الجناح ليُرمَّم لا ليُصان: كل قطعة يمكن استبدالها بشخصين ومنشار."
      ]
    }
  },
  {
    slug: "shouna-12",
    img: "arch-project-5.jpg",
    gallery: ["arch-after.jpg", "arch-before.jpg"],
    year: "2024",
    facts: { en: { loc: "Alexandria, Egypt", prog: "Adaptive reuse", area: "1,150 m²", status: "Completed", client: "Private owner" },
             ar: { loc: "الإسكندرية، مصر", prog: "إعادة استخدام", area: "١١٥٠ م²", status: "مكتمل", client: "مالك خاص" } },
    en: {
      name: "Shouna 12",
      tag: "Alexandria · 2024",
      body: [
        "A 1954 cotton warehouse, empty since 1998, with a roof that had partly fallen in and a floor of packed earth.",
        "We kept the shell and put a steel mezzanine at the far end, so the long view down the hall survives. The new floor touches the old walls at eight points only, and every one of those points can be undone.",
        "It is now a studio building for six companies. Their rent funds the maintenance plan we wrote with the owner, which is the part of a reuse project that usually gets skipped."
      ]
    },
    ar: {
      name: "شونة ١٢",
      tag: "الإسكندرية · ٢٠٢٤",
      body: [
        "مخزن قطن من عام ١٩٥٤، خالٍ منذ ١٩٩٨، بسقف سقط جزء منه وأرضية من التراب المدكوك.",
        "أبقينا الهيكل وأدخلنا ميزانين فولاذياً في الطرف البعيد، حتى تبقى النظرة الطويلة على طول الصالة. الأرضية الجديدة تلامس الجدران القديمة في ثماني نقاط فقط، وكل نقطة منها قابلة للفك.",
        "المبنى الآن مقر لست شركات. إيجاراتها تموّل خطة الصيانة التي كتبناها مع المالك، وهي الجزء الذي يُهمَل عادة في مشروعات إعادة الاستخدام."
      ]
    }
  },
  {
    slug: "long-gallery",
    img: "arch-project-6.jpg",
    gallery: ["arch-project-6.jpg", "arch-project-2.jpg"],
    year: "2026",
    facts: { en: { loc: "Cairo, Egypt", prog: "Museum interior", area: "900 m²", status: "In design", client: "Private collection" },
             ar: { loc: "القاهرة، مصر", prog: "تصميم داخلي لمتحف", area: "٩٠٠ م²", status: "قيد التصميم", client: "مجموعة خاصة" } },
    en: {
      name: "The Long Gallery",
      tag: "Cairo · 2026",
      body: [
        "An interior for a private collection of modern Egyptian painting, inside a 1970s bank hall that nobody had looked at properly in thirty years.",
        "A single skylight runs the length of the room, diffused by a suspended fabric ceiling that can be lowered when works on paper are shown. The lighting is one circuit, one dimmer, no spots.",
        "The walls are lime plaster, deliberately imperfect, so that the paintings are the only sharp thing in the room."
      ]
    },
    ar: {
      name: "الصالة الطويلة",
      tag: "القاهرة · ٢٠٢٦",
      body: [
        "تصميم داخلي لمجموعة خاصة من التصوير المصري الحديث، داخل صالة بنك من السبعينيات لم ينظر إليها أحد بجدية ثلاثين عاماً.",
        "يمتد منوّر واحد على طول الصالة، ينشّره سقف قماشي معلّق يمكن خفضه عند عرض الأعمال الورقية. الإضاءة دائرة واحدة، ومخفّت واحد، وبلا كشافات.",
        "الجدران من الملاط الجيري، غير متقنة عن قصد، حتى تكون اللوحات هي الشيء الحاد الوحيد في الصالة."
      ]
    }
  }
];
