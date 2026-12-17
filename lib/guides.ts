/*
 * Educational guides (/guide). General, verifiable facts about Greek olive
 * varieties and regions only. Product facts (e.g. the 0.24% acidity) appear only in the
 * closing "and Ellaina" section and only when the owner has confirmed them; never a
 * harvest, price or region claim about the traded oil. See .claude/CLAUDE.md.
 *
 * Paragraph text may contain inline links written as [text](/path).
 */

type L = { el: string; en: string };

export type GuideSection = {
  heading: L;
  paragraphs: { el: string[]; en: string[] };
};

export type Guide = {
  id: string;
  /** ISO date of the last content change (sitemap lastmod, Article dateModified). */
  updated: string;
  published: string;
  eyebrow: L;
  title: L;
  metaTitle: L;
  metaDescription: L;
  lede: L;
  sections: GuideSection[];
  faq: { q: L; a: L }[];
};

export const GUIDES: Guide[] = [
  {
    id: "lianolia",
    published: "2026-12-14",
    updated: "2026-12-17",
    eyebrow: { el: "Οδηγός ποικιλίας", en: "Variety guide" },
    title: {
      el: "Τι είναι η Λιανολιά; Η ελιά του Ιονίου και της Πρέβεζας",
      en: "What is Lianolia? The olive of the Ionian and Preveza",
    },
    metaTitle: {
      el: "Τι Είναι η Λιανολιά; Οδηγός Ποικιλίας | Ellaina",
      en: "What Is Lianolia? Greek Olive Variety Guide | Ellaina",
    },
    metaDescription: {
      el: "Η Λιανολιά είναι η ποικιλία ελιάς της Κέρκυρας και της Πρέβεζας. Μάθε πού καλλιεργείται, πώς είναι το λάδι της και σε τι διαφέρει από την Κορωνέικη.",
      en: "Lianolia is the olive variety of Corfu and Preveza in north-western Greece. Learn where it grows, how its oil tastes and how it differs from Koroneiki.",
    },
    lede: {
      el: "Μικρός καρπός, ψηλά δέντρα και ένα λάδι με τον χαρακτήρα του Ιονίου. Η Λιανολιά είναι η παραδοσιακή ποικιλία ελιάς της Κέρκυρας και της Ηπείρου — και η ποικιλία της δικής μας παραγωγής στην Πρέβεζα.",
      en: "Small fruit, tall trees and an oil with the character of the Ionian Sea. Lianolia is the traditional olive variety of Corfu and Epirus — and the variety of our own production in Preveza.",
    },
    sections: [
      {
        heading: { el: "Τι είναι η Λιανολιά", en: "What Lianolia is" },
        paragraphs: {
          el: [
            "Η Λιανολιά — με το πλήρες όνομά της Λιανολιά Κερκύρας — είναι ελληνική ποικιλία ελιάς που καλλιεργείται κυρίως για λάδι. Το όνομα έρχεται από το «λιανός», δηλαδή μικρός ή λεπτός, και περιγράφει τον καρπό της: μικρές ελιές, που στα νησιά του Ιονίου μαζεύονται παραδοσιακά μέσα στον χειμώνα.",
            "Στις τοπικές αγορές θα τη συναντήσεις και ως «Λιανολιά Πρέβεζας» ή απλώς «λιανολιά». Χρειάζεται όμως μια προσοχή: σε άλλες περιοχές της Ελλάδας «λιανολιά» λένε μερικές φορές και την Κορωνέικη, επειδή κι εκείνη έχει μικρό καρπό. Πρόκειται για δύο διαφορετικές ποικιλίες, με διαφορετική ιστορία και διαφορετικό τόπο.",
          ],
          en: [
            "Lianolia — in full, Lianolia Kerkyras (“Lianolia of Corfu”) — is a Greek olive variety grown mainly for oil. The name comes from the Greek word lianos, meaning small or slender, and it describes the fruit: small olives that, on the Ionian islands, are traditionally gathered through the winter months.",
            "In local markets you will also see it called “Lianolia of Preveza” or simply “lianolia”. One thing to watch for: in other parts of Greece people sometimes call Koroneiki “lianolia” too, because its fruit is also small. They are two different varieties, with a different history and a different home.",
          ],
        },
      },
      {
        heading: { el: "Πού καλλιεργείται", en: "Where it grows" },
        paragraphs: {
          el: [
            "Η Λιανολιά είναι η κυρίαρχη ποικιλία της Κέρκυρας και των Παξών, όπου οι παλιοί ελαιώνες σκεπάζουν μεγάλο μέρος του τοπίου. Απέναντι, στην ακτή της Ηπείρου, καλλιεργείται παραδοσιακά στη Θεσπρωτία και στην Πρέβεζα. Είναι, με λίγα λόγια, η ελιά του βορειοδυτικού Ιονίου: ήπιοι χειμώνες, περισσότερη βροχή απ’ ό,τι στον ελληνικό νότο και εδάφη που κρατούν υγρασία.",
            "Στην Πρέβεζα η Λιανολιά συνυπάρχει σήμερα με την Κορωνέικη. Οι γεωπόνοι της περιοχής σημειώνουν ότι η ντόπια ποικιλία συχνά αντικαθίσταται από την Κορωνέικη, που δίνει μεγαλύτερες και πιο σταθερές αποδόσεις. Γι’ αυτό οι παλιοί ελαιώνες Λιανολιάς έχουν ιδιαίτερη αξία για τον τόπο: κρατούν ζωντανή μια ποικιλία με ρίζες αιώνων.",
          ],
          en: [
            "Lianolia is the dominant variety on Corfu and Paxos, where old olive groves cover much of the landscape. Across the water, on the coast of Epirus, it has traditionally been grown in Thesprotia and Preveza. In short, it is the olive of the north-western Ionian: mild winters, more rain than the Greek south, and soils that hold their moisture.",
            "In Preveza today, Lianolia grows alongside Koroneiki. Local agronomists note that the native variety is often replaced by Koroneiki, which gives larger and steadier yields. That is why the old Lianolia groves matter so much to the area: they keep a centuries-old local variety alive.",
          ],
        },
      },
      {
        heading: { el: "Τα δέντρα: από τα ψηλότερα της Ελλάδας", en: "The trees: among the tallest in Greece" },
        paragraphs: {
          el: [
            "Αν έχεις περπατήσει σε ελαιώνα της Κέρκυρας, θα θυμάσαι το ύψος. Τα δέντρα της Λιανολιάς, όταν αφήνονται χωρίς αυστηρό κλάδεμα, μπορούν να ξεπεράσουν τα 15 μέτρα και θεωρούνται από τα ψηλότερα ελαιόδεντρα της χώρας. Σε τέτοια δέντρα η συγκομιδή γίνεται παραδοσιακά με δίχτυα απλωμένα στο χώμα, που μαζεύουν τον καρπό καθώς πέφτει.",
            "Η ποικιλία αντέχει σχετικά καλά στο κρύο, αλλά θέλει νερό. Γι’ αυτό ευδοκιμεί στο υγρό κλίμα του Ιονίου και πολύ λιγότερο στις ξερές πεδιάδες του νότου.",
          ],
          en: [
            "If you have ever walked through an olive grove on Corfu, you will remember the height. Left without hard pruning, Lianolia trees can grow taller than 15 metres and are counted among the tallest olive trees in Greece. On trees like these the harvest is traditionally done with nets spread on the ground, which catch the olives as they fall.",
            "The variety copes fairly well with cold, but it needs water. That is why it thrives in the damp Ionian climate and much less on the dry plains of the south.",
          ],
        },
      },
      {
        heading: { el: "Πώς είναι το λάδι της", en: "What the oil is like" },
        paragraphs: {
          el: [
            "Το ελαιόλαδο Λιανολιάς περιγράφεται συνήθως ως πρασινοχρυσό, με φρουτώδες άρωμα, νότες φρεσκοκομμένου χόρτου και ένα ήπιο, πιπεράτο τελείωμα στον λαιμό.",
            "Όπως σε κάθε ποικιλία, ο χαρακτήρας του εξαρτάται πολύ από το πότε μαζεύεται ο καρπός: νωρίς στη σεζόν δίνει πιο πράσινο και πικάντικο λάδι, αργότερα πιο ώριμο και στρογγυλό. Η ποιότητα κάθε παρτίδας κρίνεται τελικά από την εργαστηριακή ανάλυση και τη γευσιγνωσία — όχι μόνο από το όνομα της ποικιλίας. Για περισσότερα, δες και τα [οφέλη του ελαιολάδου](/benefits).",
          ],
          en: [
            "Lianolia oil is usually described as green-gold, with a fruity aroma, notes of freshly cut grass and a gentle peppery finish at the back of the throat.",
            "As with any variety, its character depends a great deal on when the olives are picked: early in the season it gives a greener, more pungent oil; later, a riper and rounder one. In the end the quality of each batch is judged by lab analysis and tasting — not by the variety’s name alone. For more, see the [benefits of olive oil](/benefits).",
          ],
        },
      },
      {
        heading: { el: "Πώς να διαλέξεις ελαιόλαδο Λιανολιάς", en: "How to choose Lianolia olive oil" },
        paragraphs: {
          el: [
            "Στην ετικέτα να γράφει την κατηγορία «Εξαιρετικό παρθένο ελαιόλαδο» και, ιδανικά, την ποικιλία και την περιοχή. Κοίτα την ημερομηνία σοδειάς ή συσκευασίας: το ελαιόλαδο είναι στο καλύτερό του τους πρώτους μήνες. Προτίμησε σκούρο γυαλί ή τενεκέ και φύλαξέ το μακριά από φως και ζέστη, με το καπάκι κλειστό.",
          ],
          en: [
            "The label should say “Extra virgin olive oil” and, ideally, name the variety and the region. Check the harvest or bottling date: olive oil is at its best in its first months. Choose dark glass or a tin, and keep it away from light and heat with the cap closed.",
          ],
        },
      },
      {
        heading: { el: "Στην κουζίνα", en: "In the kitchen" },
        paragraphs: {
          el: [
            "Ένα φρουτώδες λάδι δείχνει τον καλύτερό του εαυτό ωμό: σε μια σαλάτα, πάνω σε ψητό ψάρι, σε φρέσκο ψωμί με λίγη ρίγανη. Στην Πρέβεζα το λάδι είναι η βάση της καθημερινής κουζίνας — δοκίμασε τη [Λαδόπιτα Πρεβέζης](/cookbook/ladopita) ή ένα [ψάρι με λαδολέμονο](/cookbook/fish-ladolemono) από το [βιβλίο συνταγών μας](/cookbook).",
          ],
          en: [
            "A fruity oil shows its best side raw: over a salad, on grilled fish, on fresh bread with a pinch of oregano. In Preveza olive oil is the base of everyday cooking — try the [Preveza olive oil cake](/cookbook/ladopita) or [fish with ladolemono](/cookbook/fish-ladolemono) from [our cookbook](/cookbook).",
          ],
        },
      },
      {
        heading: { el: "Η Λιανολιά και η Ellaina", en: "Lianolia and Ellaina" },
        paragraphs: {
          el: [
            "Η Πρέβεζα είναι ο τόπος καταγωγής μας. Ο ελαιώνας μας εκεί υπάρχει από το 1895, και τα περισσότερα δέντρα του φυτεύτηκαν το 1930. Ανάμεσά τους είναι περίπου εκατό ρίζες Λιανολιάς, που σήμερα τις φροντίζουν δύο οικογένειες.",
            "Από αυτές τις ελιές βγαίνει το δικό μας λάδι Λιανολιάς, η ειδικότητά μας. Παράλληλα συνεργαζόμαστε με επιλεγμένους παραγωγούς από όλη την Ελλάδα για το ελαιόλαδο που θα βρεις σήμερα στο [κατάστημα](/shop).",
            "Το λάδι Λιανολιάς της δικής μας παραγωγής δεν διατίθεται ακόμα online. Αν σε ενδιαφέρει — για το σπίτι, για εστιατόριο ή για το ράφι σου — [γράψε μας](/contact) ή δες τη [χονδρική](/b2b/wholesale).",
          ],
          en: [
            "Preveza is where we come from. Our olive grove there dates from 1895, and most of its trees were planted in 1930. Among them are about a hundred Lianolia trees, which two families look after today.",
            "Those olives give us our own Lianolia oil, our specialty. Alongside it, we work with selected producers from all over Greece for the olive oil you will find in our [shop](/shop) today.",
            "Our own Lianolia oil is not available online yet. If you are interested — for your home, your restaurant or your shelf — [write to us](/contact) or see our [wholesale page](/b2b/wholesale).",
          ],
        },
      },
    ],
    faq: [
      {
        q: { el: "Η Λιανολιά είναι ίδια με την Κορωνέικη;", en: "Is Lianolia the same as Koroneiki?" },
        a: {
          el: "Όχι, είναι διαφορετικές ποικιλίες. Η σύγχυση προκύπτει επειδή σε ορισμένες περιοχές και την Κορωνέικη τη λένε «λιανολιά», λόγω του μικρού καρπού της. Η Λιανολιά Κερκύρας είναι η παραδοσιακή ποικιλία του Ιονίου και της Ηπείρου.",
          en: "No, they are different varieties. The confusion comes from the fact that in some areas Koroneiki is also called “lianolia” because of its small fruit. Lianolia Kerkyras is the traditional variety of the Ionian islands and Epirus.",
        },
      },
      {
        q: { el: "Πού καλλιεργείται η Λιανολιά;", en: "Where is Lianolia grown?" },
        a: {
          el: "Κυρίως στην Κέρκυρα και στους Παξούς, καθώς και στην ακτή της Ηπείρου, στη Θεσπρωτία και στην Πρέβεζα.",
          en: "Mainly on Corfu and Paxos, and on the coast of Epirus, in Thesprotia and Preveza.",
        },
      },
      {
        q: { el: "Τι γεύση έχει το ελαιόλαδο Λιανολιάς;", en: "What does Lianolia olive oil taste like?" },
        a: {
          el: "Συνήθως φρουτώδες, με αρώματα φρέσκου χόρτου και ήπιο πιπεράτο τελείωμα. Η ένταση εξαρτάται από το πότε μαζεύτηκε ο καρπός.",
          en: "Usually fruity, with fresh-grass aromas and a gentle peppery finish. How intense it is depends on when the olives were picked.",
        },
      },
      {
        q: { el: "Μπορώ να αγοράσω ελαιόλαδο Λιανολιάς από την Ellaina;", en: "Can I buy Lianolia olive oil from Ellaina?" },
        a: {
          el: "Η δική μας παραγωγή Λιανολιάς στην Πρέβεζα δεν διατίθεται ακόμα στο ηλεκτρονικό κατάστημα. Γράψε μας από τη σελίδα επικοινωνίας και θα σε ενημερώσουμε.",
          en: "Our own Lianolia production in Preveza is not in the online shop yet. Write to us through the contact page and we will let you know.",
        },
      },
    ],
  },
  {
    "id": "koroneiki",
    "published": "2026-12-18",
    "updated": "2026-12-18",
    "eyebrow": {
      "el": "Οδηγός ποικιλίας",
      "en": "Variety guide"
    },
    "title": {
      "el": "Κορωνέικη: η πιο διαδεδομένη ελιά για λάδι στην Ελλάδα",
      "en": "Koroneiki: Greece's most widespread olive for oil"
    },
    "metaTitle": {
      "el": "Κορωνέικη: Η Πιο Διαδεδομένη Ελιά της Ελλάδας | Ellaina",
      "en": "Koroneiki Olives: Greece's Main Oil Variety | Ellaina"
    },
    "metaDescription": {
      "el": "Τι είναι η Κορωνέικη, πού καλλιεργείται, πώς είναι το λάδι της και τι αλλάζει όταν μαζεύεται νωρίς. Ένας απλός οδηγός για την πιο κοινή ελληνική ποικιλία.",
      "en": "What Koroneiki is, where it grows, what its oil tastes like and what changes when it is picked early. A plain guide to Greece's most common olive variety."
    },
    "lede": {
      "el": "Μικρός καρπός, πολύ λάδι και μια γεύση που ξεχωρίζει. Η Κορωνέικη είναι η ελιά που συναντάς σε πάρα πολλούς ελαιώνες της Ελλάδας για λάδι — και πολύ πιθανόν στο μπουκάλι της κουζίνας σου.",
      "en": "Small fruit, plenty of oil and a taste that stands out. Koroneiki is the olive you find in olive groves all over Greece — and very likely in the bottle in your kitchen."
    },
    "sections": [
      {
        "heading": {
          "el": "Τι είναι η Κορωνέικη",
          "en": "What Koroneiki is"
        },
        "paragraphs": {
          "el": [
            "Η Κορωνέικη είναι ελληνική ποικιλία ελιάς που καλλιεργείται σχεδόν αποκλειστικά για λάδι. Το όνομά της πιθανότατα προέρχεται από την Κορώνη της Μεσσηνίας. Είναι η πιο διαδεδομένη ποικιλία για λάδι στη χώρα, και γι' αυτό πολλοί Έλληνες τη γνωρίζουν χωρίς να ξέρουν το όνομά της.",
            "Σε ορισμένα μέρη της Πελοποννήσου και της Κρήτης τη λένε και «λιανολιά» ή «ψιλολιά», λόγω του μικρού καρπού της. Αυτό συχνά μπερδεύει, γιατί υπάρχει και η [Λιανολιά Κερκύρας](/guide/lianolia), μια εντελώς διαφορετική ποικιλία του Ιονίου."
          ],
          "en": [
            "Koroneiki is a Greek olive variety grown almost entirely for oil. Its name most likely comes from Koroni, a town in Messinia in the Peloponnese. It is the most widespread oil variety in the country, which is why many Greeks know it without knowing its name.",
            "In parts of the Peloponnese and Crete it is also called “lianolia” or “psilolia” because of its small fruit. That often causes confusion, since there is also [Lianolia Kerkyras](/guide/lianolia), an entirely different variety from the Ionian islands."
          ]
        }
      },
      {
        "heading": {
          "el": "Πού καλλιεργείται",
          "en": "Where it grows"
        },
        "paragraphs": {
          "el": [
            "Η καρδιά της Κορωνέικης είναι η Πελοπόννησος και η Κρήτη, με το ζεστό, ξηρό κλίμα τους. Το δέντρο αντέχει πολύ καλά την ξηρασία, αλλά όχι το έντονο κρύο. Γι' αυτό ευδοκιμεί στον νότο και λιγότερο σε ψυχρότερες, ορεινές περιοχές.",
            "Η Κορωνέικη έχει ταξιδέψει και έξω από την Ελλάδα. Καλλιεργείται σήμερα, μεταξύ άλλων, στην Αυστραλία, στις Ηνωμένες Πολιτείες, στη Χιλή, στην Ισπανία, στην Ιταλία και στην Τυνησία, συχνά σε πυκνούς σύγχρονους ελαιώνες."
          ],
          "en": [
            "The heartland of Koroneiki is the Peloponnese and Crete, with their warm, dry climate. The tree copes very well with drought, but not with hard frost. That is why it thrives in the south and less so in colder, mountain areas.",
            "Koroneiki has also travelled beyond Greece. Today it is grown in Australia, the United States, Chile, Spain, Italy and Tunisia, among other countries, often in dense modern groves."
          ]
        }
      },
      {
        "heading": {
          "el": "Το δέντρο και ο καρπός",
          "en": "The tree and the fruit"
        },
        "paragraphs": {
          "el": [
            "Ο καρπός της Κορωνέικης είναι από τους μικρότερους ανάμεσα στις ελληνικές ποικιλίες. Η απόδοσή της σε λάδι όμως είναι υψηλή, και αυτός είναι ένας από τους λόγους που οι παραγωγοί τη διαλέγουν. Σε ορισμένες περιοχές φυτεύεται σήμερα και στη θέση παλιότερων τοπικών ποικιλιών, ακριβώς γιατί δίνει περισσότερο και πιο σταθερά."
          ],
          "en": [
            "Koroneiki fruit is among the smallest of the Greek varieties. Its oil yield, however, is high, and that is one of the reasons growers choose it. In some areas it is now planted in place of older local varieties, precisely because it gives more, and more steadily."
          ]
        }
      },
      {
        "heading": {
          "el": "Πώς είναι το λάδι της",
          "en": "What the oil is like"
        },
        "paragraphs": {
          "el": [
            "Το λάδι της Κορωνέικης είναι συνήθως φρουτώδες, με πράσινες νότες, ευχάριστη πικράδα και πιπεράτο τελείωμα στον λαιμό. Η ένταση εξαρτάται πολύ από το πότε μαζεύτηκε ο καρπός και από το πώς δουλεύτηκε στο ελαιοτριβείο.",
            "Οι αναλύσεις δείχνουν ότι το λάδι της έχει υψηλό ελαϊκό οξύ, συνήθως πάνω από 70%. Αυτό το βοηθά να κρατά καλά τον χαρακτήρα του στον χρόνο, αν φυλαχτεί σωστά. Για το τι ορίζει ένα λάδι ως «εξαιρετικό παρθένο», δες τα [οφέλη του ελαιολάδου](/benefits)."
          ],
          "en": [
            "Koroneiki oil is usually fruity, with green notes, a pleasant bitterness and a peppery finish at the back of the throat. How intense it is depends a great deal on when the olives were picked and how they were handled at the mill.",
            "Analyses show that its oil is high in oleic acid, usually above 70%. That helps it keep its character well over time, if it is stored properly. For what makes an oil “extra virgin”, see the [benefits of olive oil](/benefits)."
          ]
        }
      },
      {
        "heading": {
          "el": "Νωρίς ή αργά: το αγουρέλαιο",
          "en": "Early or late: agourelaio"
        },
        "paragraphs": {
          "el": [
            "Όταν οι ελιές μαζεύονται νωρίς στη σεζόν, όσο είναι ακόμα πράσινες, δίνουν λιγότερο λάδι αλλά πιο έντονο: πιο πικρό, πιο πικάντικο και πιο πλούσιο σε φαινολικά συστατικά. Στην Ελλάδα αυτό το λάδι το λέμε αγουρέλαιο, και η Κορωνέικη είναι από τις πιο αγαπημένες ποικιλίες γι' αυτό.",
            "Όσο ο καρπός ωριμάζει, το λάδι γίνεται πιο στρογγυλό και γλυκό. Κανένα από τα δύο δεν είναι «καλύτερο»: είναι θέμα γούστου και χρήσης."
          ],
          "en": [
            "When the olives are picked early in the season, while still green, they give less oil but a more intense one: more bitter, more pungent and richer in phenolic compounds. In Greece this oil is called agourelaio, and Koroneiki is one of the favourite varieties for it.",
            "As the fruit ripens, the oil becomes rounder and sweeter. Neither one is “better”: it is a matter of taste and use."
          ]
        }
      },
      {
        "heading": {
          "el": "Στην κουζίνα",
          "en": "In the kitchen"
        },
        "paragraphs": {
          "el": [
            "Ένα λάδι με χαρακτήρα σαν της Κορωνέικης ταιριάζει ωμό: σε μια [χωριάτικη σαλάτα](/cookbook/horiatiki), σε έναν [κρητικό ντάκο](/cookbook/dakos), πάνω σε όσπρια ή ψητό ψάρι. Αντέχει και στο μαγείρεμα, οπότε μπορείς να το χρησιμοποιείς για όλα. Θα βρεις περισσότερες ιδέες στο [βιβλίο συνταγών](/cookbook)."
          ],
          "en": [
            "An oil with Koroneiki's character shines raw: in a [Greek village salad](/cookbook/horiatiki), on [Cretan dakos](/cookbook/dakos), over pulses or grilled fish. It also holds up in cooking, so you can use it for everything. You will find more ideas in [our cookbook](/cookbook)."
          ]
        }
      },
      {
        "heading": {
          "el": "Η Κορωνέικη και η Ellaina",
          "en": "Koroneiki and Ellaina"
        },
        "paragraphs": {
          "el": [
            "Το ελαιόλαδο που διαθέτουμε σήμερα είναι εξαιρετικό παρθένο από Κορωνέικη, ψυχρής έκθλιψης, με οξύτητα 0,24% και εργαστηριακή ανάλυση. Το προμηθευόμαστε από επιλεγμένους παραγωγούς. Δες το στη [φιάλη των 500 ml](/shop/500ml) ή, αν το θέλεις για την επιχείρησή σου, στη [χονδρική](/b2b/wholesale)."
          ],
          "en": [
            "The olive oil we offer today is Koroneiki extra virgin, cold pressed, with an acidity of 0.24% and a lab analysis. We source it from selected producers. See it in the [500 ml bottle](/shop/500ml) or, for your business, on our [wholesale page](/b2b/wholesale)."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "el": "Η Κορωνέικη είναι το ίδιο με τη Λιανολιά;",
          "en": "Is Koroneiki the same as Lianolia?"
        },
        "a": {
          "el": "Όχι. Σε κάποιες περιοχές την Κορωνέικη τη λένε τοπικά «λιανολιά», αλλά η Λιανολιά Κερκύρας είναι άλλη ποικιλία, με ψηλότερα δέντρα και μεταγενέστερη συγκομιδή.",
          "en": "No. In some areas Koroneiki is locally called “lianolia”, but Lianolia Kerkyras is a different variety, with taller trees and a later harvest."
        }
      },
      {
        "q": {
          "el": "Πού καλλιεργείται η Κορωνέικη;",
          "en": "Where is Koroneiki grown?"
        },
        "a": {
          "el": "Κυρίως στην Πελοπόννησο και στην Κρήτη. Καλλιεργείται επίσης σε πολλές χώρες, όπως η Αυστραλία, οι ΗΠΑ και η Χιλή.",
          "en": "Mainly in the Peloponnese and Crete. It is also grown in many other countries, such as Australia, the United States and Chile."
        }
      },
      {
        "q": {
          "el": "Γιατί το λάδι της «καίει» λίγο στον λαιμό;",
          "en": "Why does its oil sting a little in the throat?"
        },
        "a": {
          "el": "Είναι η πικάντικη νότα του φρέσκου λαδιού, πιο έντονη όταν ο καρπός μαζεύεται νωρίς. Δεν είναι ελάττωμα.",
          "en": "It is the pungent note of fresh oil, stronger when the fruit is picked early. It is not a fault."
        }
      },
      {
        "q": {
          "el": "Τι είναι το αγουρέλαιο Κορωνέικης;",
          "en": "What is Koroneiki agourelaio?"
        },
        "a": {
          "el": "Λάδι από ελιές που μαζεύτηκαν νωρίς, όσο ήταν ακόμα πράσινες. Βγαίνει λιγότερο, αλλά πιο έντονο, πικρό και πικάντικο.",
          "en": "Oil from olives picked early, while still green. There is less of it, but it is more intense, bitter and pungent."
        }
      }
    ]
  },
];

export function getGuideById(id: string): Guide | undefined {
  return GUIDES.find((g) => g.id === id);
}
