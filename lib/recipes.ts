export type Recipe = {
  id: string;
  /** Shown under the "Christmas recipes" ribbon while the season is on (lib/seasonal.ts). */
  christmas?: boolean;
  time: string;
  /** Full time including resting, for the Recipe schema. Falls back to `time`. */
  totalMinutes?: number;
  servings: { el: string; en: string };
  tag: { el: string; en: string };
  title: { el: string; en: string };
  lede: { el: string; en: string };
  /** Full <title> (≤60 chars, keyword first), used verbatim. Falls back to "<title> — Συνταγή". */
  seoTitle?: { el: string; en: string };
  /** Meta + Recipe schema description, 120–160 chars. Falls back to `lede`. */
  metaDescription?: { el: string; en: string };
  ingredients: { el: string; en: string; q: { el: string; en: string } }[];
  /** `name` is a short summary of the step, used in the Recipe schema (HowToStep). */
  steps: { name: { el: string; en: string }; el: string; en: string }[];
  /** Search terms for the Recipe schema. */
  keywords: { el: string[]; en: string[] };
  tip: { el: string; en: string };
  /** ISO date of the last content change (sitemap lastmod), when newer than the site-wide date. */
  updated?: string;
  image: string;
  /** Required for third-party photos: shown under the recipe (CC BY needs author, source, license). */
  imageCredit?: { author: string; sourceUrl: string; license: string; licenseUrl: string };
  // CSS object-position value for the card thumbnail (e.g. "center top",
  // "50% 20%"). Defaults to "center" when omitted. Use this for shots
  // where a bottle is being poured, so the top of the bottle stays visible
  // instead of getting cropped by the fixed aspect-ratio card.
  imagePosition?: string;
};

/* ------------------------------------------------------------------ */
/*  Recipe data — matches the image-generation prompts already drafted */
/*  for this brand. Add /images/recipes/<id>.png for each to go live.  */
/* ------------------------------------------------------------------ */

export const RECIPES: Recipe[] = [
  {
    id: "melomakarona",
    christmas: true,
    time: "90' + 2h",
    totalMinutes: 210,
    servings: { el: "28–30 κομμάτια", en: "28–30 cookies" },
    tag: { el: "Χριστουγεννιάτικο γλυκό", en: "Christmas treat" },
    title: { el: "Μελομακάρονα με ελαιόλαδο", en: "Melomakarona with olive oil" },
    lede: {
      el: "Με καλό ελαιόλαδο, τα μελομακάρονα βγαίνουν μαλακά και μυρωδάτα. Πορτοκάλι, κανέλα, γαρίφαλο και σιρόπι με μέλι: τα Χριστούγεννα σε ένα κουλουράκι.",
      en: "With good olive oil, melomakarona come out soft and fragrant. Orange, cinnamon, clove and a honey syrup: Christmas in a single cookie.",
    },
    seoTitle: { el: "Μελομακάρονα με Ελαιόλαδο: Συνταγή | Ellaina", en: "Melomakarona with Olive Oil: Christmas Recipe | Ellaina" },
    metaDescription: {
      el: "Μελομακάρονα με ελαιόλαδο, χωρίς βούτυρο: μαλακά, μυρωδάτα, με σιρόπι μελιού και καρύδια. Η συνταγή βήμα βήμα για το γιορτινό τραπέζι.",
      en: "Melomakarona with olive oil and no butter: soft, spiced, dipped in honey syrup and topped with walnuts. A step-by-step recipe for the holiday table.",
    },
    updated: "2026-12-15",
    ingredients: [
      { el: "Ellaina", en: "Ellaina", q: { el: "200ml", en: "200ml" } },
      { el: "Ζάχαρη άχνη", en: "Icing sugar", q: { el: "80γρ", en: "80g" } },
      { el: "Φρέσκος χυμός πορτοκαλιού", en: "Fresh orange juice", q: { el: "150ml", en: "150ml" } },
      { el: "Ξύσμα πορτοκαλιού", en: "Orange zest", q: { el: "1 πορτοκάλι", en: "1 orange" } },
      { el: "Κονιάκ ή μπράντι", en: "Cognac or brandy", q: { el: "2 κ.σ.", en: "2 tbsp" } },
      { el: "Σόδα μαγειρικής", en: "Baking soda", q: { el: "1/2 κ.γ.", en: "1/2 tsp" } },
      { el: "Baking powder", en: "Baking powder", q: { el: "1 κ.γ.", en: "1 tsp" } },
      { el: "Κανέλα αλεσμένη", en: "Ground cinnamon", q: { el: "1 κ.γ. + λίγη για το τέλος", en: "1 tsp + a little to finish" } },
      { el: "Γαρίφαλο αλεσμένο", en: "Ground clove", q: { el: "1/4 κ.γ.", en: "1/4 tsp" } },
      { el: "Αλεύρι γ.ο.χ.", en: "All-purpose flour", q: { el: "480γρ", en: "480g" } },
      { el: "Σιμιγδάλι ψιλό", en: "Fine semolina", q: { el: "60γρ", en: "60g" } },
      { el: "Μέλι (για το σιρόπι)", en: "Honey (for the syrup)", q: { el: "250γρ", en: "250g" } },
      { el: "Ζάχαρη (για το σιρόπι)", en: "Sugar (for the syrup)", q: { el: "200γρ", en: "200g" } },
      { el: "Νερό (για το σιρόπι)", en: "Water (for the syrup)", q: { el: "200ml", en: "200ml" } },
      { el: "Ξυλάκι κανέλας και γαρίφαλα (για το σιρόπι)", en: "Cinnamon stick and cloves (for the syrup)", q: { el: "1 και 3–4", en: "1 and 3–4" } },
      { el: "Καρύδια ψιλοκομμένα (για το πασπάλισμα)", en: "Finely chopped walnuts (to finish)", q: { el: "100γρ", en: "100g" } },
    ],
    keywords: {
      el: ["μελομακάρονα", "μελομακάρονα με ελαιόλαδο", "χριστουγεννιάτικα γλυκά", "συνταγή με ελαιόλαδο"],
      en: ["melomakarona", "Greek Christmas cookies", "honey walnut cookies", "olive oil cookies"],
    },
    steps: [
      {
        name: { el: "Σιρόπι", en: "Make the syrup" },
        el: "Ξεκινάμε με το σιρόπι, για να προλάβει να κρυώσει. Σε κατσαρόλα βάζουμε το νερό, τη ζάχαρη, το μέλι, το ξυλάκι κανέλας και τα γαρίφαλα. Βράζουμε 5 λεπτά, ξαφρίζουμε αν χρειαστεί και το αφήνουμε να κρυώσει εντελώς.",
        en: "Start with the syrup so it has time to cool. In a saucepan combine the water, sugar, honey, cinnamon stick and cloves. Boil for 5 minutes, skim if needed, and let it cool completely.",
      },
      { name: { el: "Προθέρμανση φούρνου", en: "Preheat the oven" }, el: "Προθερμαίνουμε τον φούρνο στους 180°C με αέρα.", en: "Preheat the oven to 180°C fan." },
      {
        name: { el: "Λάδι, πορτοκάλι και κονιάκ", en: "Oil, orange and brandy" },
        el: "Σε μεγάλο μπολ ανακατεύουμε το Ellaina με την άχνη ζάχαρη. Σε ξεχωριστό δοχείο διαλύουμε τη σόδα στον χυμό πορτοκαλιού (θα αφρίσει) και τον προσθέτουμε μαζί με το ξύσμα και το κονιάκ.",
        en: "In a large bowl mix the Ellaina with the icing sugar. In a separate cup dissolve the baking soda in the orange juice (it will foam), then add it along with the zest and brandy.",
      },
      {
        name: { el: "Ζύμη", en: "Make the dough" },
        el: "Ρίχνουμε σταδιακά το αλεύρι, το σιμιγδάλι, το baking powder, την κανέλα και το γαρίφαλο. Ζυμώνουμε απαλά, μόνο μέχρι να ενωθούν. Η ζύμη πρέπει να είναι μαλακή και να μην κολλάει στα χέρια. Αν κολλάει, προσθέτουμε λίγο αλεύρι.",
        en: "Gradually add the flour, semolina, baking powder, cinnamon and clove. Knead gently, only until it comes together. The dough should be soft and not stick to your hands. If it does, add a little more flour.",
      },
      {
        name: { el: "Πλάσιμο", en: "Shape the cookies" },
        el: "Πλάθουμε οβάλ κουλουράκια των 35γρ περίπου και τα ακουμπάμε σε ταψί με αντικολλητικό χαρτί. Πατάμε ελαφρά την επιφάνεια με πιρούνι για να σχηματιστούν ραβδώσεις.",
        en: "Shape the dough into ovals of about 35g each and place them on a lined baking tray. Press the top lightly with a fork to make ridges.",
      },
      {
        name: { el: "Ψήσιμο", en: "Bake" },
        el: "Ψήνουμε 20–25 λεπτά, μέχρι να πάρουν χρυσαφένιο χρώμα, χωρίς να σκουρύνουν.",
        en: "Bake for 20–25 minutes, until golden but not dark.",
      },
      {
        name: { el: "Σιρόπιασμα", en: "Dip in the syrup" },
        el: "Βγάζουμε τα μελομακάρονα και τα βυθίζουμε αμέσως, ζεστά, στο κρύο σιρόπι για 20–30 δευτερόλεπτα το καθένα. Τα ανεβάζουμε με τρυπητή κουτάλα και τα αφήνουμε σε σχάρα να στραγγίξουν.",
        en: "Take the cookies out and dip them straight away, still hot, in the cold syrup for 20–30 seconds each. Lift them with a slotted spoon and leave them on a rack to drain.",
      },
      {
        name: { el: "Καρύδια και κανέλα", en: "Walnuts and cinnamon" },
        el: "Πριν στεγνώσουν, πασπαλίζουμε με τα καρύδια και λίγη κανέλα.",
        en: "Before they dry, sprinkle with the walnuts and a little cinnamon.",
      },
      {
        name: { el: "Αναμονή", en: "Let them rest" },
        el: "Τα αφήνουμε να σταθούν τουλάχιστον 2 ώρες πριν σερβίρουμε, για να τραβήξουν το σιρόπι.",
        en: "Let them rest for at least 2 hours before serving, so they soak up the syrup.",
      },
    ],
    tip: {
      el: "Κρύο σιρόπι και ζεστά μελομακάρονα: αυτή η αντίθεση θερμοκρασίας τα κάνει να τραβήξουν σιρόπι χωρίς να λιώσουν",
      en: "Cold syrup and hot cookies: that temperature contrast lets them soak up the syrup without falling apart",
    },
    image: "/images/recipes/melomakarona.jpg",
    imageCredit: {
      author: "Alexander Baxevanis",
      sourceUrl: "https://www.flickr.com/photos/futureshape/3126391954/",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    },
    imagePosition: "center",
  },
  {
    id: "ladopita",
    time: "60'",
    servings: { el: "12–15 κομμάτια", en: "12–15 pieces" },
    tag: { el: "Παραδοσιακό γλυκό", en: "Traditional dessert" },
    title: { el: "Λαδόπιτα Πρεβέζης", en: "Preveza olive oil cake" },
    lede: {
      el: "Οικογενειακή συνταγή που περνά από χέρι σε χέρι στην Πρέβεζα. Φτιάξτε την μία φορά και θα τη θυμάστε.",
      en: "A family recipe passed down in Preveza. Make it once, and you'll remember it.",
    },
    seoTitle: { el: "Λαδόπιτα Πρεβέζης: Συνταγή με Ελαιόλαδο | Ellaina", en: "Preveza Olive Oil Cake (Ladopita) Recipe | Ellaina" },
    metaDescription: {
      el: "Λαδόπιτα Πρεβέζης: παραδοσιακό γλυκό με ελαιόλαδο, σιμιγδάλι, ξύσμα λεμονιού, αμύγδαλα και σουσάμι. Οικογενειακή συνταγή βήμα βήμα, σε περίπου μία ώρα.",
      en: "Preveza olive oil cake: a traditional sweet with olive oil, semolina, lemon zest, almonds and sesame. A family recipe, step by step, in about an hour.",
    },
    ingredients: [
      { el: "Ellaina", en: "Ellaina", q: { el: "500ml", en: "500ml" } },
      { el: "Νερό", en: "Water", q: { el: "500ml", en: "500ml" } },
      { el: "Ζάχαρη", en: "Sugar", q: { el: "500ml", en: "500ml" } },
      { el: "Αλεύρι γ.ο.χ.", en: "All-purpose flour", q: { el: "500γρ", en: "500g" } },
      { el: "Σιμιγδάλι ψιλό", en: "Fine semolina", q: { el: "250γρ", en: "250g" } },
      { el: "Φρέσκος χυμός πορτοκαλιού", en: "Fresh orange juice", q: { el: "250ml", en: "250ml" } },
      { el: "Ξύσμα λεμονιού", en: "Lemon zest", q: { el: "1 λεμόνι", en: "1 lemon" } },
      { el: "Αμύγδαλα & σουσάμι", en: "Almonds & sesame", q: { el: "για γαρνίρισμα", en: "for garnish" } },
    ],
    keywords: {
      el: ["λαδόπιτα", "λαδόπιτα Πρεβέζης", "συνταγή με ελαιόλαδο", "σιμιγδάλι", "νηστίσιμο γλυκό"],
      en: ["ladopita", "Preveza olive oil cake", "olive oil dessert", "semolina", "vegan Greek dessert"],
    },
    steps: [
      { name: { el: "Προθέρμανση φούρνου", en: "Preheat the oven" }, el: "Προθερμαίνουμε τον φούρνο στους 180°C.", en: "Preheat the oven to 180°C." },
      {
        name: { el: "Βράσιμο λαδιού, νερού και ζάχαρης", en: "Boil the oil, water and sugar" },
        el: "Σε μεγάλη κατσαρόλα βάζουμε το ελαιόλαδο, το νερό και τη ζάχαρη. Ζεσταίνουμε σε μέτρια φωτιά, ανακατεύοντας μέχρι να λιώσει η ζάχαρη και να πάρει βράση.",
        en: "In a large pot, combine the olive oil, water, and sugar. Heat over medium heat, stirring until the sugar dissolves and it comes to a boil.",
      },
      {
        name: { el: "Πορτοκάλι και λεμόνι", en: "Add orange and lemon" },
        el: "Προσθέτουμε τον χυμό πορτοκαλιού και το ξύσμα λεμονιού.",
        en: "Add the orange juice and lemon zest.",
      },
      {
        name: { el: "Προσθήκη σιμιγδαλιού", en: "Add the semolina" },
        el: "Μόλις ξαναπάρουν βράση τα υλικά, ρίχνουμε το σιμιγδάλι και ανακατεύουμε καλά.",
        en: "Once it returns to a boil, add the semolina and stir well.",
      },
      {
        name: { el: "Προσθήκη αλευριού", en: "Add the flour" },
        el: "Προσθέτουμε το αλεύρι και ανακατεύουμε συνεχώς σε μέτρια φωτιά για 5–6 λεπτά, μέχρι να δημιουργηθεί μια κολλώδης μάζα.",
        en: "Add the flour and stir continuously over medium heat for 5–6 minutes, until it forms a sticky mass.",
      },
      {
        name: { el: "Στρώσιμο στο ταψί", en: "Fill the tray" },
        el: "Αδειάζουμε το μείγμα σε βαθύ ταψί 30–32εκ. και ισιώνουμε καλά με κουτάλι.",
        en: "Pour the mixture into a deep 30–32cm baking tray and level it well with a spoon.",
      },
      {
        name: { el: "Χάραγμα κομματιών", en: "Score the pieces" },
        el: "Χαράζουμε το μείγμα με χοντρό μαχαίρι σε τετράγωνα ή ρόμβους.",
        en: "Score the mixture with a thick knife into squares or diamonds.",
      },
      {
        name: { el: "Αμύγδαλα και σουσάμι", en: "Almonds and sesame" },
        el: "Καρφώνουμε σε κάθε κομμάτι από ένα αμύγδαλο και πασπαλίζουμε με σουσάμι.",
        en: "Press one almond into each piece and sprinkle with sesame seeds.",
      },
      {
        name: { el: "Ψήσιμο", en: "Bake" },
        el: "Ψήνουμε στο φούρνο για 50–60 λεπτά, μέχρι να ροδίσει καλά.",
        en: "Bake for 50–60 minutes, until nicely golden.",
      },
      {
        name: { el: "Κρύωμα και σερβίρισμα", en: "Cool and serve" },
        el: "Αφήνουμε τη λαδόπιτα να κρυώσει ελαφρά και σερβίρουμε.",
        en: "Let the cake cool slightly, then serve.",
      },
    ],
    tip: {
      el: "Χάραξε σε ρόμβους πριν ψηθεί, για να κόβεται καθαρά μετά",
      en: "Score into diamonds before baking, so it cuts cleanly afterward",
    },
    image: "/images/recipes/ladopita.png",
    imagePosition: "center",
  },
  {
    id: "briam",
    time: "70'",
    servings: { el: "4 άτομα", en: "4 people" },
    tag: { el: "Λαδερό", en: "Oil-baked" },
    title: { el: "Μπριάμ — Ταψί λαχανικών", en: "Briam — Baked vegetable medley" },
    lede: {
      el: "Τα «λαδερά» λέγονται έτσι επειδή το λάδι δεν είναι γαρνιτούρα — είναι το ίδιο το μαγείρεμα.",
      en: "\"Oil-based\" dishes are named that way because the oil isn't a garnish — it's the cooking itself.",
    },
    seoTitle: { el: "Μπριάμ στον Φούρνο με Ελαιόλαδο: Συνταγή | Ellaina", en: "Greek Briam (Baked Vegetables) Recipe | Ellaina" },
    metaDescription: {
      el: "Μπριάμ στον φούρνο: πατάτες, κολοκυθάκια, μελιτζάνες και ντομάτα, ψημένα αργά με άφθονο ελαιόλαδο και ρίγανη. Το κλασικό ελληνικό λαδερό, βήμα βήμα.",
      en: "Greek briam: potatoes, courgettes, aubergines and tomato, slow-baked with plenty of olive oil and oregano. The classic Greek oil-based dish, step by step.",
    },
    ingredients: [
      { el: "Πατάτες", en: "Potatoes", q: { el: "3", en: "3" } },
      { el: "Κολοκυθάκια", en: "Zucchini", q: { el: "3", en: "3" } },
      { el: "Μελιτζάνες", en: "Eggplant", q: { el: "2", en: "2" } },
      { el: "Ντομάτες τριμμένες", en: "Grated tomatoes", q: { el: "2", en: "2" } },
      { el: "Κρεμμύδι", en: "Onion", q: { el: "1", en: "1" } },
      { el: "Ellaina", en: "Ellaina", q: { el: "1/2 φλ.", en: "1/2 cup" } },
      { el: "Ρίγανη, αλάτι, πιπέρι", en: "Oregano, salt, pepper", q: { el: "—", en: "—" } },
    ],
    keywords: {
      el: ["μπριάμ", "μπριάμ στον φούρνο", "λαδερά", "λαχανικά στον φούρνο", "συνταγή με ελαιόλαδο"],
      en: ["briam", "Greek roasted vegetables", "lathera", "baked vegetables", "olive oil recipe"],
    },
    steps: [
      { name: { el: "Προθέρμανση φούρνου", en: "Preheat the oven" }, el: "Προθερμαίνουμε τον φούρνο στους 200°C.", en: "Preheat the oven to 200°C." },
      {
        name: { el: "Κόψιμο λαχανικών", en: "Cut the vegetables" },
        el: "Κόβουμε όλα τα λαχανικά σε χοντρές φέτες ή κομμάτια.",
        en: "Cut all the vegetables into thick slices or chunks.",
      },
      {
        name: { el: "Στρώσιμο στο ταψί", en: "Arrange in the tray" },
        el: "Στρώνουμε τα λαχανικά σε ταψί μαζί με τις τριμμένες ντομάτες και το κρεμμύδι.",
        en: "Arrange the vegetables in a baking tray along with the grated tomatoes and onion.",
      },
      {
        name: { el: "Λάδι και καρυκεύματα", en: "Oil and seasoning" },
        el: "Περιχύνουμε γενναιόδωρα με Ellaina και προσθέτουμε ρίγανη, αλάτι και πιπέρι. Ανακατεύουμε καλά ώστε όλα τα κομμάτια να καλυφθούν με λάδι.",
        en: "Drizzle generously with Ellaina and add oregano, salt, and pepper. Toss well so every piece is coated in oil.",
      },
      {
        name: { el: "Ψήσιμο", en: "Bake" },
        el: "Ψήνουμε για 60–70 λεπτά, μέχρι τα λαχανικά να μαλακώσουν καλά και οι άκρες να ροδίσουν.",
        en: "Bake for 60–70 minutes, until the vegetables are very soft and the edges are golden.",
      },
      {
        name: { el: "Σερβίρισμα", en: "Serve" },
        el: "Σερβίρουμε ζεστό ή σε θερμοκρασία δωματίου.",
        en: "Serve warm or at room temperature.",
      },
    ],
    tip: {
      el: "Μη λιγοστέψεις το λάδι — χωρίς αυτό, τα λαχανικά ξεραίνονται",
      en: "Don't skimp on the oil — without it, the vegetables dry out",
    },
    image: "/images/recipes/briam.png",
    imagePosition: "center",
  },
  {
    id: "horiatiki",
    time: "10'",
    servings: { el: "2–3 άτομα", en: "2–3 people" },
    tag: { el: "Σαλάτα", en: "Salad" },
    title: { el: "Χωριάτικη σαλάτα", en: "Greek village salad" },
    lede: {
      el: "Το λάδι δεν είναι συνοδευτικό εδώ — είναι το βασικό συστατικό.",
      en: "The oil isn't a side note here — it's the main ingredient.",
    },
    seoTitle: { el: "Χωριάτικη Σαλάτα: Η Συνταγή με Ελαιόλαδο | Ellaina", en: "Greek Village Salad (Horiatiki) Recipe | Ellaina" },
    metaDescription: {
      el: "Χωριάτικη σαλάτα όπως πρέπει: ώριμη ντομάτα, αγγούρι, κόκκινο κρεμμύδι, φέτα και ελιές Καλαμών με εξαιρετικό παρθένο ελαιόλαδο. Έτοιμη σε 10 λεπτά.",
      en: "Greek village salad done right: ripe tomato, cucumber, red onion, feta and Kalamata olives with extra virgin olive oil. Ready in 10 minutes, no lettuce.",
    },
    ingredients: [
      { el: "Ντομάτα ώριμη", en: "Ripe tomato", q: { el: "3", en: "3" } },
      { el: "Αγγούρι", en: "Cucumber", q: { el: "1", en: "1" } },
      { el: "Κρεμμύδι κόκκινο", en: "Red onion", q: { el: "1", en: "1" } },
      { el: "Φέτα σε φέτα", en: "Feta, whole slab", q: { el: "150γρ", en: "150g" } },
      { el: "Ελιές Καλαμών", en: "Kalamata olives", q: { el: "μια χούφτα", en: "a handful" } },
      { el: "Ellaina", en: "Ellaina", q: { el: "4 κ.σ.", en: "4 tbsp" } },
    ],
    keywords: {
      el: ["χωριάτικη σαλάτα", "ελληνική σαλάτα", "φέτα", "ελιές Καλαμών", "σαλάτα με ελαιόλαδο"],
      en: ["horiatiki", "Greek salad", "Greek village salad", "feta", "olive oil salad"],
    },
    steps: [
      { name: { el: "Κόψιμο λαχανικών", en: "Cut the vegetables" }, el: "Κόβουμε ντομάτα, αγγούρι και κρεμμύδι σε χοντρά κομμάτια.", en: "Cut the tomato, cucumber, and onion into thick pieces." },
      { name: { el: "Ανακάτεμα με τις ελιές", en: "Toss with the olives" }, el: "Ανακατεύουμε απαλά σε μπολ μαζί με τις ελιές.", en: "Toss gently in a bowl together with the olives." },
      { name: { el: "Προσθήκη φέτας", en: "Add the feta" }, el: "Τοποθετούμε ολόκληρη τη φέτα από πάνω.", en: "Place the whole slab of feta on top." },
      {
        name: { el: "Ρίγανη και ελαιόλαδο", en: "Oregano and olive oil" },
        el: "Πασπαλίζουμε με ρίγανη και περιχύνουμε γενναιόδωρα με Ellaina.",
        en: "Sprinkle with oregano and drizzle generously with Ellaina.",
      },
    ],
    tip: { el: "Το λάδι πάνω στη φέτα, όχι στα λαχανικά", en: "Pour over the feta, not the vegetables" },
    image: "/images/recipes/horiatiki.png",
    imagePosition: "center top",
  },
  {
    id: "dakos",
    time: "8'",
    servings: { el: "1 μερίδα", en: "1 serving" },
    tag: { el: "Κρητική παράδοση", en: "Cretan classic" },
    title: { el: "Ντάκος Κρητικός", en: "Cretan dakos" },
    lede: {
      el: "Το παξιμάδι μαλακώνει μόνο με το λάδι — χωρίς αυτό, δεν τρώγεται.",
      en: "The rusk only softens with the oil — without it, it's inedible.",
    },
    seoTitle: { el: "Ντάκος Κρητικός: Συνταγή με Ελαιόλαδο | Ellaina", en: "Cretan Dakos Recipe with Olive Oil | Ellaina" },
    metaDescription: {
      el: "Ντάκος Κρητικός: κριθαρένιο παξιμάδι με τριμμένη ντομάτα, μυζήθρα ή φέτα, ρίγανη και άφθονο ελαιόλαδο. Η κλασική κρητική συνταγή σε λιγότερο από 10 λεπτά.",
      en: "Cretan dakos: barley rusk topped with grated tomato, mizithra or feta, oregano and plenty of olive oil. The classic Cretan recipe in under 10 minutes.",
    },
    ingredients: [
      { el: "Παξιμάδι κριθαρένιο", en: "Barley rusk", q: { el: "1", en: "1" } },
      { el: "Ντομάτα τριμμένη", en: "Grated tomato", q: { el: "1 μεγάλη", en: "1 large" } },
      { el: "Μυζήθρα ή φέτα", en: "Myzithra or feta", q: { el: "τριμμένη", en: "grated" } },
      { el: "Ellaina", en: "Ellaina", q: { el: "γενναιόδωρα", en: "generously" } },
      { el: "Ρίγανη", en: "Oregano", q: { el: "—", en: "—" } },
    ],
    keywords: {
      el: ["ντάκος", "κρητικός ντάκος", "κριθαρένιο παξιμάδι", "μυζήθρα", "κρητική συνταγή"],
      en: ["dakos", "Cretan dakos", "barley rusk", "mizithra", "Cretan recipe"],
    },
    steps: [
      {
        name: { el: "Μούσκεμα παξιμαδιού", en: "Moisten the rusk" },
        el: "Βρέχουμε ελαφρά το παξιμάδι με λίγο νερό, ώστε να μαλακώσει χωρίς να λιώσει.",
        en: "Lightly moisten the rusk with a little water, so it softens without falling apart.",
      },
      { name: { el: "Ντομάτα", en: "Add the tomato" }, el: "Τρίβουμε την ντομάτα και την απλώνουμε από πάνω.", en: "Grate the tomato and spread it on top." },
      { name: { el: "Τυρί", en: "Add the cheese" }, el: "Προσθέτουμε την τριμμένη μυζήθρα ή φέτα.", en: "Add the grated myzithra or feta." },
      {
        name: { el: "Ελαιόλαδο και ρίγανη", en: "Olive oil and oregano" },
        el: "Περιχύνουμε γενναιόδωρα με Ellaina και πασπαλίζουμε με ρίγανη.",
        en: "Drizzle generously with Ellaina and sprinkle with oregano.",
      },
      {
        name: { el: "Αναμονή πριν το σερβίρισμα", en: "Rest before serving" },
        el: "Αφήνουμε 2–3 λεπτά να μουσκέψει το λάδι το παξιμάδι πριν σερβίρουμε.",
        en: "Let the oil soak into the rusk for 2–3 minutes before serving.",
      },
    ],
    tip: { el: "Άφησε το λάδι να μουσκέψει το παξιμάδι πριν σερβίρεις", en: "Let the oil soak in before serving" },
    image: "/images/recipes/dakos.png",
    imagePosition: "center top",
  },
  {
    id: "fish-ladolemono",
    time: "15'",
    servings: { el: "2 άτομα", en: "2 people" },
    tag: { el: "Κυρίως", en: "Main" },
    title: { el: "Ψάρι με λαδολέμονο", en: "Fish with ladolemono" },
    lede: {
      el: "Η θερμότητα θα το θόλωνε — το λαδολέμονο μπαίνει πάντα στο τέλος.",
      en: "Heat would dull it — ladolemono always goes on at the end.",
    },
    seoTitle: { el: "Ψάρι με Λαδολέμονο: Συνταγή σε 15 Λεπτά | Ellaina", en: "Fish with Ladolemono (Lemon-Oil Sauce) | Ellaina" },
    metaDescription: {
      el: "Ψάρι με λαδολέμονο: τσιπούρα ή λαβράκι με σάλτσα από ελαιόλαδο, λεμόνι και ρίγανη. Το μυστικό για λαδολέμονο που δεν θολώνει, σε μόλις 15 λεπτά.",
      en: "Fish with ladolemono: sea bream or sea bass with a sauce of olive oil, lemon and oregano. The secret to a bright lemon-oil sauce, ready in just 15 minutes.",
    },
    ingredients: [
      { el: "Τσιπούρα ή λαβράκι", en: "Sea bream or bass", q: { el: "1", en: "1" } },
      { el: "Ellaina", en: "Ellaina", q: { el: "4 κ.σ.", en: "4 tbsp" } },
      { el: "Χυμός λεμονιού", en: "Lemon juice", q: { el: "1 λεμόνι", en: "1 lemon" } },
      { el: "Ρίγανη ξερή", en: "Dried oregano", q: { el: "—", en: "—" } },
    ],
    keywords: {
      el: ["ψάρι με λαδολέμονο", "λαδολέμονο", "τσιπούρα", "λαβράκι", "ψητό ψάρι"],
      en: ["ladolemono", "fish with lemon and olive oil", "sea bream", "sea bass", "Greek fish recipe"],
    },
    steps: [
      {
        name: { el: "Ψήσιμο ψαριού", en: "Cook the fish" },
        el: "Ψήνουμε το ψάρι σκέτο στη σχάρα ή στο φούρνο, μέχρι να ροδίσει καλά το δέρμα.",
        en: "Grill or bake the fish plain, until the skin is nicely golden.",
      },
      {
        name: { el: "Ετοιμασία λαδολέμονου", en: "Make the ladolemono" },
        el: "Σε ένα μπολ ανακατεύουμε το Ellaina με τον χυμό λεμονιού και τη ρίγανη.",
        en: "In a bowl, whisk together the Ellaina, lemon juice, and oregano.",
      },
      {
        name: { el: "Πινέλισμα", en: "Brush the fish" },
        el: "Μόλις το ψάρι βγει από τη φωτιά, το πινελίζουμε γενναιόδωρα με το λαδολέμονο.",
        en: "As soon as the fish comes off the heat, brush it generously with the ladolemono.",
      },
      { name: { el: "Σερβίρισμα", en: "Serve" }, el: "Σερβίρουμε αμέσως, όσο είναι ακόμα ζεστό.", en: "Serve immediately, while still warm." },
    ],
    tip: { el: "Πινέλισε το λαδολέμονο εκτός φωτιάς", en: "Brush the ladolemono off the heat" },
    image: "/images/recipes/fish-ladolemono.png",
    imagePosition: "center top",
  },
  {
    id: "hummus",
    time: "12'",
    servings: { el: "4 άτομα", en: "4 people" },
    tag: { el: "Ορεκτικό", en: "Appetizer" },
    title: { el: "Χούμους με Ellaina", en: "Hummus with Ellaina" },
    lede: {
      el: "Το λάδι δεν πέφτει πάνω στο χούμους στο τέλος — ανακατεύεται μέσα του από την αρχή.",
      en: "The oil doesn't just sit on top of the hummus — it's whipped into it from the start.",
    },
    seoTitle: { el: "Χούμους με Ελαιόλαδο: Σπιτική Συνταγή | Ellaina", en: "Homemade Hummus with Olive Oil Recipe | Ellaina" },
    metaDescription: {
      el: "Σπιτικό χούμους με ρεβίθια, ταχίνι, λεμόνι, σκόρδο και ελαιόλαδο που χτυπιέται μέσα του από την αρχή. Βελούδινη υφή με καπνιστή πάπρικα, σε 12 λεπτά.",
      en: "Homemade hummus with chickpeas, tahini, lemon, garlic and olive oil whipped in from the start. Silky texture with a touch of smoked paprika, in 12 minutes.",
    },
    ingredients: [
      { el: "Ρεβίθια βρασμένα", en: "Cooked chickpeas", q: { el: "400γρ", en: "400g" } },
      { el: "Ταχίνι", en: "Tahini", q: { el: "2 κ.σ.", en: "2 tbsp" } },
      { el: "Χυμός λεμονιού", en: "Lemon juice", q: { el: "1 λεμόνι", en: "1 lemon" } },
      { el: "Σκόρδο", en: "Garlic", q: { el: "1 σκελίδα", en: "1 clove" } },
      { el: "Ellaina", en: "Ellaina", q: { el: "5 κ.σ.", en: "5 tbsp" } },
      { el: "Πάπρικα καπνιστή", en: "Smoked paprika", q: { el: "μια πρέζα", en: "a pinch" } },
      { el: "Αλάτι", en: "Salt", q: { el: "—", en: "—" } },
    ],
    keywords: {
      el: ["χούμους", "σπιτικό χούμους", "ρεβίθια", "ταχίνι", "χούμους με ελαιόλαδο"],
      en: ["hummus", "homemade hummus", "chickpeas", "tahini", "olive oil hummus"],
    },
    steps: [
      {
        name: { el: "Χτύπημα υλικών", en: "Blend the ingredients" },
        el: "Χτυπάμε στο μπλέντερ τα ρεβίθια, το ταχίνι, τον χυμό λεμονιού, το σκόρδο και το αλάτι.",
        en: "Blend the chickpeas, tahini, lemon juice, garlic, and salt together.",
      },
      {
        name: { el: "Προσθήκη ελαιολάδου", en: "Stream in the olive oil" },
        el: "Με τον μπλέντερ ακόμα σε λειτουργία, προσθέτουμε το Ellaina σε λεπτή ροή, μέχρι το μείγμα να γίνει αφράτο και βελούδινο.",
        en: "With the blender still running, stream in the Ellaina slowly, until the mixture turns light and velvety.",
      },
      {
        name: { el: "Δοκιμή", en: "Taste and adjust" },
        el: "Δοκιμάζουμε και διορθώνουμε αλάτι ή λεμόνι αν χρειάζεται.",
        en: "Taste and adjust salt or lemon if needed.",
      },
      {
        name: { el: "Σερβίρισμα", en: "Serve" },
        el: "Σερβίρουμε σε πιάτο, ανοίγουμε μια λακκούβα στο κέντρο και περιχύνουμε με ακόμα λίγο Ellaina και πάπρικα.",
        en: "Serve on a plate, make a small well in the center, and finish with a little more Ellaina and paprika.",
      },
    ],
    tip: {
      el: "Το λάδι μπαίνει μέσα στο μπλέντερ, όχι μόνο από πάνω στο τέλος",
      en: "The oil goes into the blender, not just on top at the end",
    },
    image: "/images/recipes/hummus.png",
    imagePosition: "center top",
  },
];

export function getRecipeById(id: string): Recipe | undefined {
  return RECIPES.find((r) => r.id === id);
}