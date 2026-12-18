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
            "Όταν οι ελιές μαζεύονται νωρίς στη σεζόν, όσο είναι ακόμα πράσινες, δίνουν λιγότερο λάδι αλλά πιο έντονο: πιο πικρό, πιο πικάντικο και πιο πλούσιο σε φαινολικά συστατικά. Στην Ελλάδα αυτό το λάδι το λέμε [αγουρέλαιο](/guide/agourelaio), και η Κορωνέικη είναι από τις πιο αγαπημένες ποικιλίες γι' αυτό.",
            "Όσο ο καρπός ωριμάζει, το λάδι γίνεται πιο στρογγυλό και γλυκό. Κανένα από τα δύο δεν είναι «καλύτερο»: είναι θέμα γούστου και χρήσης."
          ],
          "en": [
            "When the olives are picked early in the season, while still green, they give less oil but a more intense one: more bitter, more pungent and richer in phenolic compounds. In Greece this oil is called [agourelaio](/guide/agourelaio), and Koroneiki is one of the favourite varieties for it.",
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
  {
    "id": "kriti",
    "published": "2026-12-18",
    "updated": "2026-12-18",
    "eyebrow": {
      "el": "Οδηγός περιοχής",
      "en": "Region guide"
    },
    "title": {
      "el": "Ελαιόλαδο Κρήτης: ποικιλίες, ονομασίες και τι να ξέρεις",
      "en": "Cretan olive oil: varieties, labels and what to know"
    },
    "metaTitle": {
      "el": "Ελαιόλαδο Κρήτης: Ποικιλίες, ΠΓΕ και ΠΟΠ | Ellaina",
      "en": "Cretan Olive Oil: Varieties, PGI and PDO | Ellaina"
    },
    "metaDescription": {
      "el": "Ποιες ποικιλίες δίνουν το κρητικό ελαιόλαδο, τι σημαίνουν η ΠΓΕ «Κρήτη» και ΠΟΠ όπως η Σητεία, και τι να κοιτάξεις στην ετικέτα πριν το αγοράσεις.",
      "en": "Which varieties make Cretan olive oil, what the Kriti PGI and PDOs such as Sitia mean, and what to look for on the label before you buy a bottle."
    },
    "lede": {
      "el": "Η Κρήτη είναι από τις μεγαλύτερες ελαιοπαραγωγικές περιοχές της Ελλάδας, και το λάδι είναι στο κέντρο της κουζίνας της εδώ και αιώνες. Ας δούμε από τι φτιάχνεται το κρητικό ελαιόλαδο και πώς να το αναγνωρίσεις στο ράφι.",
      "en": "Crete is one of the largest olive oil regions in Greece, and oil has been at the heart of its cooking for centuries. Here is what Cretan olive oil is made from and how to recognise it on the shelf."
    },
    "sections": [
      {
        "heading": {
          "el": "Οι ποικιλίες της Κρήτης",
          "en": "Crete's varieties"
        },
        "paragraphs": {
          "el": [
            "Το μεγαλύτερο μέρος του κρητικού ελαιολάδου προέρχεται από την [Κορωνέικη](/guide/koroneiki), τη μικρόκαρπη ποικιλία που κυριαρχεί σε όλη τη νότια Ελλάδα. Δίπλα της καλλιεργείται η Τσουνάτη, μια παλιά κρητική ποικιλία, και σε μικρότερες ποσότητες άλλες, όπως η Θρούμπα.",
            "Το ίδιο το νησί έχει μεγάλες διαφορές: ελαιώνες δίπλα στη θάλασσα και ελαιώνες στα ορεινά χωριά, ξηρό νότο και πιο δροσερό βορρά. Γι' αυτό δύο κρητικά λάδια από την ίδια ποικιλία μπορεί να έχουν αρκετά διαφορετική γεύση."
          ],
          "en": [
            "Most Cretan olive oil comes from [Koroneiki](/guide/koroneiki), the small-fruited variety that dominates southern Greece. Alongside it grows Tsounati, an old Cretan variety, and smaller amounts of others such as Throumba.",
            "The island itself is very varied: groves by the sea and groves in mountain villages, a dry south and a cooler north. That is why two Cretan oils from the same variety can taste quite different."
          ]
        }
      },
      {
        "heading": {
          "el": "Η ΠΓΕ «Κρήτη»",
          "en": "The Kriti PGI"
        },
        "paragraphs": {
          "el": [
            "Από το 2025 το ελαιόλαδο του νησιού έχει και Προστατευόμενη Γεωγραφική Ένδειξη (ΠΓΕ) «Κρήτη», για όλους τους νομούς. Για να τη φέρει ένα λάδι, πρέπει να είναι τουλάχιστον 90% από Κορωνέικη ή Τσουνάτη και να περνά αυστηρότερα όρια από ένα απλό εξαιρετικό παρθένο: για παράδειγμα οξύτητα έως 0,6% αντί για 0,8%.",
            "Επιπλέον, οι γευσιγνώστες πρέπει να βρίσκουν σε αυτό μια ελάχιστη ένταση φρουτώδους, πικρού και πικάντικου. Με άλλα λόγια, η ΠΓΕ δεν ζητά μόνο σωστή προέλευση αλλά και λάδι με χαρακτήρα."
          ],
          "en": [
            "Since 2025 the island's oil also has a Protected Geographical Indication (PGI), “Kriti”, covering all four prefectures. To carry it, an oil must be at least 90% Koroneiki or Tsounati and meet stricter limits than a plain extra virgin: for example an acidity of up to 0.6% instead of 0.8%.",
            "Tasters must also find a minimum level of fruitiness, bitterness and pungency in it. In other words, the PGI asks not only for the right origin but for an oil with character."
          ]
        }
      },
      {
        "heading": {
          "el": "Τοπικές ΠΟΠ",
          "en": "Local PDOs"
        },
        "paragraphs": {
          "el": [
            "Πριν από την ΠΓΕ, ορισμένες περιοχές της Κρήτης είχαν ήδη δικές τους Προστατευόμενες Ονομασίες Προέλευσης (ΠΟΠ). Η πιο γνωστή είναι η Σητεία Λασιθίου Κρήτης, που επιτρέπει μόνο Κορωνέικη. Υπάρχουν ΠΟΠ και σε περιοχές των Χανίων και του Ηρακλείου.",
            "Τι ακριβώς σημαίνουν ΠΟΠ και ΠΓΕ, και πώς τις αναγνωρίζεις, το εξηγούμε στον οδηγό [πώς διαλέγω εξαιρετικό παρθένο](/guide/choose-extra-virgin)."
          ],
          "en": [
            "Before the PGI, some parts of Crete already had their own Protected Designations of Origin (PDO). The best known is Sitia Lasithiou Kritis, which allows only Koroneiki. There are PDOs in parts of Chania and Heraklion too.",
            "What PDO and PGI mean exactly, and how to spot them, is explained in our guide [how to choose extra virgin olive oil](/guide/choose-extra-virgin)."
          ]
        }
      },
      {
        "heading": {
          "el": "Τι να κοιτάξεις στην ετικέτα",
          "en": "What to check on the label"
        },
        "paragraphs": {
          "el": [
            "Η λέξη «Κρήτη» σε μια ετικέτα δεν είναι από μόνη της εγγύηση. Αν θέλεις λάδι με πιστοποιημένη κρητική προέλευση, κοίτα για το ευρωπαϊκό σήμα ΠΓΕ ή ΠΟΠ και για την ονομασία γραμμένη ακριβώς. Κοίτα επίσης την κατηγορία («εξαιρετικό παρθένο»), την ημερομηνία ανάλωσης και, αν υπάρχει, τη χρονιά συγκομιδής."
          ],
          "en": [
            "The word “Crete” on a label is not a guarantee on its own. If you want oil of certified Cretan origin, look for the EU PGI or PDO symbol and the exact registered name. Also check the category (“extra virgin”), the best-before date and, if given, the harvest year."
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
            "Η κρητική κουζίνα χρησιμοποιεί το λάδι γενναιόδωρα, κυρίως ωμό. Δοκίμασέ το σε έναν [κρητικό ντάκο](/cookbook/dakos) ή σε μια [χωριάτικη σαλάτα](/cookbook/horiatiki)."
          ],
          "en": [
            "Cretan cooking uses oil generously, mostly raw. Try it on [Cretan dakos](/cookbook/dakos) or in a [Greek village salad](/cookbook/horiatiki)."
          ]
        }
      },
      {
        "heading": {
          "el": "Η Ellaina",
          "en": "About Ellaina"
        },
        "paragraphs": {
          "el": [
            "Η Ellaina προμηθεύεται ελαιόλαδο από επιλεγμένους παραγωγούς σε όλη την Ελλάδα. Δες το λάδι που διαθέτουμε σήμερα στη [φιάλη των 500 ml](/shop/500ml) ή, αν το θέλεις για την επιχείρησή σου, στη [χονδρική](/b2b/wholesale)."
          ],
          "en": [
            "Ellaina sources olive oil from selected producers all over Greece. See the oil we offer today in the [500 ml bottle](/shop/500ml) or, for your business, on our [wholesale page](/b2b/wholesale)."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "el": "Είναι όλο το κρητικό ελαιόλαδο ΠΓΕ;",
          "en": "Is all Cretan olive oil PGI?"
        },
        "a": {
          "el": "Όχι. Μόνο το λάδι που πληροί τις προδιαγραφές της ΠΓΕ «Κρήτη» και φέρει το σήμα της στην ετικέτα.",
          "en": "No. Only oil that meets the Kriti PGI specification and carries its symbol on the label."
        }
      },
      {
        "q": {
          "el": "Ποια ποικιλία δίνει το περισσότερο κρητικό λάδι;",
          "en": "Which variety makes most Cretan oil?"
        },
        "a": {
          "el": "Η Κορωνέικη, με δεύτερη την Τσουνάτη.",
          "en": "Koroneiki, followed by Tsounati."
        }
      },
      {
        "q": {
          "el": "Ποια είναι η διαφορά ΠΟΠ και ΠΓΕ;",
          "en": "What is the difference between PDO and PGI?"
        },
        "a": {
          "el": "Στην ΠΟΠ όλα τα στάδια γίνονται στην περιοχή. Στην ΠΓΕ τουλάχιστον ένα στάδιο, αν και για το ελαιόλαδο συνήθως ζητούνται τοπικές ελιές και τοπικό ελαιοτριβείο.",
          "en": "With a PDO every stage happens in the area. With a PGI at least one stage does, although for olive oil local olives and a local mill are usually required."
        }
      }
    ]
  },
  {
    "id": "kalamata",
    "published": "2026-12-18",
    "updated": "2026-12-18",
    "eyebrow": {
      "el": "Οδηγός περιοχής",
      "en": "Region guide"
    },
    "title": {
      "el": "Ελαιόλαδο Καλαμάτας: η ΠΟΠ και η μεγάλη παρεξήγηση",
      "en": "Kalamata olive oil: the PDO and a common mix-up"
    },
    "metaTitle": {
      "el": "Ελαιόλαδο Καλαμάτας ΠΟΠ: Τι Ισχύει | Ellaina",
      "en": "Kalamata Olive Oil PDO Explained | Ellaina"
    },
    "metaDescription": {
      "el": "Το ελαιόλαδο Καλαμάτας ΠΟΠ δεν φτιάχνεται από ελιές Καλαμών. Μάθε από ποια ποικιλία βγαίνει, από ποια περιοχή, και πώς το αναγνωρίζεις στο ράφι.",
      "en": "Kalamata PDO olive oil is not made from Kalamata olives. Learn which variety it comes from, which area it covers and how to recognise it on the shelf."
    },
    "lede": {
      "el": "Η Καλαμάτα είναι ίσως το πιο γνωστό ελληνικό όνομα στον κόσμο της ελιάς. Ακριβώς γι' αυτό, γύρω της υπάρχει και η μεγαλύτερη σύγχυση.",
      "en": "Kalamata is perhaps the best-known Greek name in the olive world. That is exactly why it also causes the most confusion."
    },
    "sections": [
      {
        "heading": {
          "el": "Δύο διαφορετικά προϊόντα",
          "en": "Two different products"
        },
        "paragraphs": {
          "el": [
            "Οι γνωστές μαύρες, αμυγδαλωτές ελιές Καλαμάτας είναι επιτραπέζιες ελιές από την ποικιλία Καλαμών, με δική τους ΠΟΠ, την «Ελιά Καλαμάτας».",
            "Το ελαιόλαδο Καλαμάτας ΠΟΠ είναι άλλο προϊόν. Βγαίνει κυρίως από την [Κορωνέικη](/guide/koroneiki), τη μικρόκαρπη ελιά για λάδι, και όχι από τις ελιές Καλαμών."
          ],
          "en": [
            "The well-known dark, almond-shaped Kalamata olives are table olives of the Kalamon variety, with their own PDO, “Elia Kalamatas”.",
            "Kalamata PDO olive oil is a different product. It is made mainly from [Koroneiki](/guide/koroneiki), the small olive grown for oil, not from Kalamon olives."
          ]
        }
      },
      {
        "heading": {
          "el": "Τι είναι η ΠΟΠ «Καλαμάτα»",
          "en": "What the Kalamata PDO is"
        },
        "paragraphs": {
          "el": [
            "Η Προστατευόμενη Ονομασία Προέλευσης «Καλαμάτα» αφορά εξαιρετικό παρθένο ελαιόλαδο από Κορωνέικη, με ένα μικρό ποσοστό, έως 5%, από τη Μαστοειδή. Από το 2015 η περιοχή της ΠΟΠ είναι ολόκληρη η Μεσσηνία, όχι μόνο η πόλη και τα γύρω χωριά.",
            "Οι προδιαγραφές ζητούν οι ελιές να αλέθονται σε ελαιοτριβεία της Μεσσηνίας μέσα σε 24 ώρες από τη συλλογή, και το λάδι να έχει οξύτητα έως 0,5%, χαμηλότερη από το γενικό όριο του 0,8%."
          ],
          "en": [
            "The Protected Designation of Origin “Kalamata” covers extra virgin olive oil from Koroneiki, with a small share, up to 5%, of Mastoeidis. Since 2015 the PDO area has been the whole of Messinia, not just the town and its surrounding villages.",
            "The specification requires the olives to be milled in Messinia within 24 hours of picking, and the oil to have an acidity of up to 0.5%, lower than the general limit of 0.8%."
          ]
        }
      },
      {
        "heading": {
          "el": "Η Μεσσηνία και η Κορωνέικη",
          "en": "Messinia and Koroneiki"
        },
        "paragraphs": {
          "el": [
            "Η Μεσσηνία είναι από τις πιο σημαντικές ελαιοπαραγωγικές περιοχές της χώρας. Εκεί βρίσκεται και η Κορώνη, από την οποία πιθανότατα πήρε το όνομά της η Κορωνέικη. Η γειτονική Λακωνία και η Αργολίδα έχουν δικές τους προστατευόμενες ονομασίες, αλλά είναι διαφορετικές."
          ],
          "en": [
            "Messinia is one of the most important olive oil regions in the country. It is also home to Koroni, the town Koroneiki most likely takes its name from. Neighbouring Laconia and Argolida have protected names of their own, but those are different."
          ]
        }
      },
      {
        "heading": {
          "el": "Πώς το αναγνωρίζεις",
          "en": "How to recognise it"
        },
        "paragraphs": {
          "el": [
            "Μια ετικέτα που γράφει «Kalamata» ή «τύπου Καλαμάτας» δεν σημαίνει απαραίτητα ΠΟΠ. Το σίγουρο σημάδι είναι το ευρωπαϊκό σήμα ΠΟΠ μαζί με την ονομασία «Καλαμάτα». Για τα υπόλοιπα στοιχεία της ετικέτας, δες τον οδηγό [πώς διαλέγω εξαιρετικό παρθένο](/guide/choose-extra-virgin)."
          ],
          "en": [
            "A label saying “Kalamata” or “Kalamata style” does not necessarily mean PDO. The reliable sign is the EU PDO symbol together with the name “Kalamata”. For the rest of the label, see our guide [how to choose extra virgin olive oil](/guide/choose-extra-virgin)."
          ]
        }
      },
      {
        "heading": {
          "el": "Η Ellaina",
          "en": "About Ellaina"
        },
        "paragraphs": {
          "el": [
            "Η Ellaina προμηθεύεται ελαιόλαδο από επιλεγμένους παραγωγούς σε όλη την Ελλάδα. Δες το λάδι που διαθέτουμε σήμερα στη [φιάλη των 500 ml](/shop/500ml) ή, αν το θέλεις για την επιχείρησή σου, στη [χονδρική](/b2b/wholesale)."
          ],
          "en": [
            "Ellaina sources olive oil from selected producers all over Greece. See the oil we offer today in the [500 ml bottle](/shop/500ml) or, for your business, on our [wholesale page](/b2b/wholesale)."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "el": "Το ελαιόλαδο Καλαμάτας βγαίνει από ελιές Καλαμών;",
          "en": "Is Kalamata olive oil made from Kalamata olives?"
        },
        "a": {
          "el": "Όχι. Το ελαιόλαδο Καλαμάτας ΠΟΠ βγαίνει κυρίως από Κορωνέικη. Οι ελιές Καλαμών είναι κυρίως επιτραπέζιες.",
          "en": "No. Kalamata PDO olive oil is made mainly from Koroneiki. Kalamon olives are mostly table olives."
        }
      },
      {
        "q": {
          "el": "Πού παράγεται το ελαιόλαδο Καλαμάτας ΠΟΠ;",
          "en": "Where is Kalamata PDO olive oil produced?"
        },
        "a": {
          "el": "Σε όλη τη Μεσσηνία, από ελιές που αλέθονται σε ελαιοτριβεία της περιοχής.",
          "en": "Throughout Messinia, from olives milled in the area."
        }
      },
      {
        "q": {
          "el": "Πώς ξέρω ότι ένα λάδι είναι πραγματικά Καλαμάτας ΠΟΠ;",
          "en": "How do I know an oil is genuine Kalamata PDO?"
        },
        "a": {
          "el": "Από το ευρωπαϊκό σήμα ΠΟΠ και την ονομασία «Καλαμάτα» στην ετικέτα. Το όνομα μόνο του δεν αρκεί.",
          "en": "From the EU PDO symbol and the name “Kalamata” on the label. The name alone is not enough."
        }
      }
    ]
  },
  {
    "id": "lesvos",
    "published": "2026-12-18",
    "updated": "2026-12-18",
    "eyebrow": {
      "el": "Οδηγός περιοχής",
      "en": "Region guide"
    },
    "title": {
      "el": "Ελαιόλαδο Λέσβου: Κολοβή, Αδραμυτινή και οι πεζούλες του νησιού",
      "en": "Lesvos olive oil: Kolovi, Adramytiani and the island's terraces"
    },
    "metaTitle": {
      "el": "Ελαιόλαδο Λέσβου: Κολοβή και Αδραμυτινή | Ellaina",
      "en": "Lesvos Olive Oil: Kolovi and Adramytiani | Ellaina"
    },
    "metaDescription": {
      "el": "Οι δύο ποικιλίες της Λέσβου, οι πέτρινες πεζούλες της και η ΠΓΕ του νησιού. Ένας απλός οδηγός για το ελαιόλαδο ενός από τα μεγάλα νησιά της ελιάς.",
      "en": "The two varieties of Lesvos, its stone terraces and the island's PGI. A plain guide to the olive oil of one of Greece's great olive islands."
    },
    "lede": {
      "el": "Στη Λέσβο η ελιά δεν είναι απλώς καλλιέργεια, είναι το τοπίο. Ολόκληρες πλαγιές είναι σκεπασμένες με ελαιόδεντρα πάνω σε πέτρινες πεζούλες.",
      "en": "On Lesvos the olive is not just a crop, it is the landscape. Whole hillsides are covered with olive trees on stone terraces."
    },
    "sections": [
      {
        "heading": {
          "el": "Ένα νησί ελιάς",
          "en": "An olive island"
        },
        "paragraphs": {
          "el": [
            "Σύμφωνα με ερευνητές του Πανεπιστημίου Αιγαίου, στη Λέσβο υπάρχουν περίπου 8,5 εκατομμύρια ελαιόδεντρα. Πολλοί ελαιώνες βρίσκονται σε πλαγιές, πάνω σε αναβαθμίδες που στηρίζονται με ξερολιθιές, άλλες σε σκαλοπάτια και άλλες γύρω από ένα μόνο δέντρο.",
            "Οι πεζούλες κρατούν το χώμα και το νερό, αλλά κάνουν και τη δουλειά πιο δύσκολη, γιατί σε πολλά σημεία δεν μπαίνουν μηχανήματα."
          ],
          "en": [
            "According to researchers at the University of the Aegean, Lesvos has around 8.5 million olive trees. Many groves sit on hillsides, on terraces held up by dry-stone walls, some as steps and some around a single tree.",
            "The terraces hold the soil and the water, but they also make the work harder, because in many places machines cannot get in."
          ]
        }
      },
      {
        "heading": {
          "el": "Κολοβή και Αδραμυτινή",
          "en": "Kolovi and Adramytiani"
        },
        "paragraphs": {
          "el": [
            "Οι δύο κύριες ποικιλίες του νησιού είναι η Κολοβή, που λέγεται και Μυτιληνιά, και η Αδραμυτινή. Συχνά καλλιεργούνται στον ίδιο ελαιώνα.",
            "Οι παραγωγοί συνήθως περιγράφουν το λάδι της Κολοβής ως πιο φρουτώδες και πιπεράτο, και της Αδραμυτινής ως πιο ήπιο και στρογγυλό. Πολλά λάδια του νησιού είναι χαρμάνι των δύο."
          ],
          "en": [
            "The island's two main varieties are Kolovi, also called Mytilinia, and Adramytiani. They are often grown in the same grove.",
            "Growers usually describe Kolovi oil as fruitier and more peppery, and Adramytiani as milder and rounder. Many of the island's oils are a blend of the two."
          ]
        }
      },
      {
        "heading": {
          "el": "Τι λέει η έρευνα",
          "en": "What research says"
        },
        "paragraphs": {
          "el": [
            "Μια μελέτη σε 97 δείγματα λαδιού Κολοβής από τη Λέσβο βρήκε πολύ μεγάλες διαφορές στα φαινολικά συστατικά από ελαιώνα σε ελαιώνα, με τάση για περισσότερα σε μεγαλύτερο υψόμετρο. Το συμπέρασμα είναι απλό: ακόμα και στο ίδιο νησί και στην ίδια ποικιλία, ο τόπος και ο τρόπος καλλιέργειας μετράνε."
          ],
          "en": [
            "A study of 97 Kolovi oil samples from Lesvos found very large differences in phenolic compounds from grove to grove, with a tendency for more at higher altitude. The takeaway is simple: even on the same island and from the same variety, place and farming matter."
          ]
        }
      },
      {
        "heading": {
          "el": "Η ΠΓΕ της Λέσβου",
          "en": "The Lesvos PGI"
        },
        "paragraphs": {
          "el": [
            "Το ελαιόλαδο της Λέσβου έχει Προστατευόμενη Γεωγραφική Ένδειξη (ΠΓΕ). Όπως και με κάθε ονομασία, το σίγουρο σημάδι είναι το ευρωπαϊκό σήμα στην ετικέτα. Τι σημαίνουν ΠΟΠ και ΠΓΕ θα το βρεις στον οδηγό [πώς διαλέγω εξαιρετικό παρθένο](/guide/choose-extra-virgin)."
          ],
          "en": [
            "Lesvos olive oil has a Protected Geographical Indication (PGI). As with any protected name, the reliable sign is the EU symbol on the label. What PDO and PGI mean is explained in our guide [how to choose extra virgin olive oil](/guide/choose-extra-virgin)."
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
            "Ένα πιο ήπιο λάδι ταιριάζει σε ψάρι και λαχανικά, όπως ένα [ψάρι με λαδολέμονο](/cookbook/fish-ladolemono) ή ένα [μπριάμ](/cookbook/briam). Ένα πιο πιπεράτο λάδι δίνει χαρακτήρα σε σαλάτες και όσπρια."
          ],
          "en": [
            "A milder oil suits fish and vegetables, such as [fish with ladolemono](/cookbook/fish-ladolemono) or [briam](/cookbook/briam). A more peppery oil gives character to salads and pulses."
          ]
        }
      },
      {
        "heading": {
          "el": "Η Ellaina",
          "en": "About Ellaina"
        },
        "paragraphs": {
          "el": [
            "Η Ellaina προμηθεύεται ελαιόλαδο από επιλεγμένους παραγωγούς σε όλη την Ελλάδα. Δες το λάδι που διαθέτουμε σήμερα στη [φιάλη των 500 ml](/shop/500ml) ή, αν το θέλεις για την επιχείρησή σου, στη [χονδρική](/b2b/wholesale)."
          ],
          "en": [
            "Ellaina sources olive oil from selected producers all over Greece. See the oil we offer today in the [500 ml bottle](/shop/500ml) or, for your business, on our [wholesale page](/b2b/wholesale)."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "el": "Ποιες ποικιλίες ελιάς έχει η Λέσβος;",
          "en": "Which olive varieties grow on Lesvos?"
        },
        "a": {
          "el": "Κυρίως την Κολοβή (Μυτιληνιά) και την Αδραμυτινή.",
          "en": "Mainly Kolovi (Mytilinia) and Adramytiani."
        }
      },
      {
        "q": {
          "el": "Έχει το ελαιόλαδο Λέσβου ΠΓΕ;",
          "en": "Does Lesvos olive oil have a PGI?"
        },
        "a": {
          "el": "Ναι, η Λέσβος έχει Προστατευόμενη Γεωγραφική Ένδειξη για το ελαιόλαδο.",
          "en": "Yes, Lesvos has a Protected Geographical Indication for olive oil."
        }
      },
      {
        "q": {
          "el": "Γιατί οι ελαιώνες της Λέσβου είναι σε πεζούλες;",
          "en": "Why are Lesvos groves on terraces?"
        },
        "a": {
          "el": "Γιατί πολλοί βρίσκονται σε πλαγιές. Οι πέτρινες πεζούλες κρατούν το χώμα και το νερό.",
          "en": "Because many are on hillsides. The stone terraces hold the soil and the water."
        }
      }
    ]
  },
  {
    "id": "agourelaio",
    "published": "2026-12-18",
    "updated": "2026-12-18",
    "eyebrow": {
      "el": "Οδηγός",
      "en": "Guide"
    },
    "title": {
      "el": "Αγουρέλαιο: τι είναι το λάδι πρώιμης συγκομιδής",
      "en": "Agourelaio: what early-harvest olive oil is"
    },
    "metaTitle": {
      "el": "Αγουρέλαιο: Τι Είναι και Πώς Διαφέρει | Ellaina",
      "en": "Agourelaio: Early-Harvest Olive Oil Explained | Ellaina"
    },
    "metaDescription": {
      "el": "Τι είναι το αγουρέλαιο, γιατί είναι πιο πικρό και πικάντικο, αν το πράσινο χρώμα σημαίνει κάτι, και τι επιτρέπεται να γράφει η ετικέτα για τα πολυφαινόλια.",
      "en": "What agourelaio is, why it is more bitter and pungent, whether a green colour means anything, and what a label is allowed to say about polyphenols."
    },
    "lede": {
      "el": "Κάθε φθινόπωρο, πριν ωριμάσουν οι ελιές, βγαίνει στην αγορά το αγουρέλαιο: λιγότερο, πιο έντονο, πιο πικρό. Δες τι ακριβώς είναι και τι όχι.",
      "en": "Every autumn, before the olives ripen, agourelaio reaches the market: scarcer, more intense, more bitter. Here is what it is, and what it is not."
    },
    "sections": [
      {
        "heading": {
          "el": "Τι είναι το αγουρέλαιο",
          "en": "What agourelaio is"
        },
        "paragraphs": {
          "el": [
            "Αγουρέλαιο λέμε στην Ελλάδα το λάδι από ελιές που μαζεύονται νωρίς, όσο είναι ακόμα πράσινες ή μόλις αρχίζουν να αλλάζουν χρώμα. Η λέξη βγαίνει από το «άγουρος», δηλαδή ανώριμος.",
            "Ο όρος δεν έχει νομικό ορισμό στους ευρωπαϊκούς κανόνες. Αυτό που ορίζει ο νόμος είναι η κατηγορία, π.χ. εξαιρετικό παρθένο. Αν η ετικέτα γράφει χρονιά συγκομιδής, όλο το λάδι πρέπει να είναι από αυτή τη συγκομιδή."
          ],
          "en": [
            "In Greece, agourelaio is oil from olives picked early, while still green or just starting to change colour. The word comes from “agouros”, meaning unripe.",
            "The term has no legal definition in EU rules. What the law defines is the category, such as extra virgin. If a label states a harvest year, all of the oil must come from that harvest."
          ]
        }
      },
      {
        "heading": {
          "el": "Τι αλλάζει όταν μαζεύεις νωρίς",
          "en": "What changes when you pick early"
        },
        "paragraphs": {
          "el": [
            "Οι πράσινες ελιές δίνουν λιγότερο λάδι, γι' αυτό το αγουρέλαιο βγαίνει σε μικρότερες ποσότητες. Το λάδι τους όμως είναι πιο πλούσιο σε φαινολικά συστατικά, και αυτά του δίνουν την πικράδα, την πικάντικη αίσθηση στον λαιμό και τα έντονα πράσινα αρώματα, όπως φρεσκοκομμένο χορτάρι ή αγκινάρα.",
            "Όσο ο καρπός ωριμάζει, το λάδι γίνεται πιο γλυκό και στρογγυλό. Αν η συγκομιδή γίνει υπερβολικά νωρίς, το λάδι μπορεί να βγει πολύ σκληρό. Κανένα δεν είναι «σωστό»: είναι θέμα γούστου."
          ],
          "en": [
            "Green olives give less oil, which is why agourelaio comes in smaller quantities. Their oil, however, is richer in phenolic compounds, which give it its bitterness, the peppery feel in the throat and intense green aromas such as cut grass or artichoke.",
            "As the fruit ripens, the oil becomes sweeter and rounder. If the harvest is too early, the oil can turn out harsh. Neither is “right”: it is a matter of taste."
          ]
        }
      },
      {
        "heading": {
          "el": "Το πράσινο χρώμα δεν είναι βαθμός",
          "en": "Green is not a grade"
        },
        "paragraphs": {
          "el": [
            "Το αγουρέλαιο συχνά έχει πιο πράσινο χρώμα, αλλά το χρώμα δεν λέει τίποτα για την ποιότητα. Στις επίσημες γευσιγνωσίες το λάδι δοκιμάζεται σε σκούρα ποτήρια, ακριβώς για να μην επηρεάζει το χρώμα την κρίση."
          ],
          "en": [
            "Agourelaio is often greener, but colour says nothing about quality. In official tastings the oil is tasted in dark glasses precisely so that colour does not influence the verdict."
          ]
        }
      },
      {
        "heading": {
          "el": "Τι μπορεί να γράφει η ετικέτα",
          "en": "What the label may say"
        },
        "paragraphs": {
          "el": [
            "Η ΕΕ επιτρέπει έναν συγκεκριμένο ισχυρισμό υγείας: ότι τα πολυφαινόλια του ελαιολάδου συμβάλλουν στην προστασία των λιπιδίων του αίματος από το οξειδωτικό στρες. Επιτρέπεται μόνο για λάδι με τουλάχιστον 5 mg υδροξυτυροσόλης και παραγώγων της ανά 20 g, και η ετικέτα πρέπει να εξηγεί ότι το όφελος προκύπτει με 20 g λάδι την ημέρα.",
            "Ένα λάδι πρώιμης συγκομιδής έχει περισσότερες πιθανότητες να φτάνει αυτό το όριο, αλλά δεν είναι αυτόματο. Χωρίς εργαστηριακή ανάλυση, ο ισχυρισμός δεν πρέπει να γράφεται."
          ],
          "en": [
            "The EU allows one specific health claim: that olive oil polyphenols contribute to the protection of blood lipids from oxidative stress. It is allowed only for oil with at least 5 mg of hydroxytyrosol and its derivatives per 20 g, and the label must explain that the benefit comes from 20 g of oil a day.",
            "An early-harvest oil is more likely to reach that level, but it is not automatic. Without a lab analysis, the claim should not be made."
          ]
        }
      },
      {
        "heading": {
          "el": "Πώς το χρησιμοποιείς και το φυλάς",
          "en": "How to use and store it"
        },
        "paragraphs": {
          "el": [
            "Το αγουρέλαιο δείχνει τον χαρακτήρα του ωμό: σε ψωμί, σε όσπρια, σε μια [χωριάτικη σαλάτα](/cookbook/horiatiki). Φύλαξέ το σε δροσερό, σκοτεινό μέρος, με το καπάκι κλειστό, και κατανάλωσέ το μέσα σε λίγες εβδομάδες έως δύο μήνες από το άνοιγμα, για να κρατήσει τη φρεσκάδα του.",
            "Η [Κορωνέικη](/guide/koroneiki) είναι από τις πιο αγαπημένες ποικιλίες για αγουρέλαιο στην Ελλάδα."
          ],
          "en": [
            "Agourelaio shows its character raw: on bread, over pulses, in a [Greek village salad](/cookbook/horiatiki). Keep it somewhere cool and dark, with the cap closed, and use it within a few weeks to two months of opening to keep it fresh.",
            "[Koroneiki](/guide/koroneiki) is one of the favourite varieties for agourelaio in Greece."
          ]
        }
      },
      {
        "heading": {
          "el": "Η Ellaina",
          "en": "About Ellaina"
        },
        "paragraphs": {
          "el": [
            "Το λάδι που διαθέτουμε σήμερα είναι εξαιρετικό παρθένο από πρώιμη συγκομιδή, με εργαστηριακή ανάλυση. Δες το στη [φιάλη των 500 ml](/shop/500ml) ή, για την επιχείρησή σου, στη [χονδρική](/b2b/wholesale)."
          ],
          "en": [
            "The oil we offer today is an early-harvest extra virgin with a lab analysis. See it in the [500 ml bottle](/shop/500ml) or, for your business, on our [wholesale page](/b2b/wholesale)."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "el": "Είναι το αγουρέλαιο καλύτερο από το απλό ελαιόλαδο;",
          "en": "Is agourelaio better than regular olive oil?"
        },
        "a": {
          "el": "Δεν είναι καλύτερο, είναι διαφορετικό: πιο έντονο και πιο πικρό. Η ποιότητα κρίνεται από την κατηγορία και τη φρεσκάδα.",
          "en": "It is not better, it is different: more intense and more bitter. Quality is judged by the category and freshness."
        }
      },
      {
        "q": {
          "el": "Γιατί το αγουρέλαιο τσούζει στον λαιμό;",
          "en": "Why does agourelaio sting in the throat?"
        },
        "a": {
          "el": "Λόγω των φαινολικών συστατικών, που είναι περισσότερα στις πράσινες ελιές. Δεν είναι ελάττωμα.",
          "en": "Because of phenolic compounds, which are higher in green olives. It is not a fault."
        }
      },
      {
        "q": {
          "el": "Σημαίνει το πράσινο χρώμα καλύτερο λάδι;",
          "en": "Does a green colour mean better oil?"
        },
        "a": {
          "el": "Όχι. Το χρώμα δεν είναι δείκτης ποιότητας, γι' αυτό οι γευσιγνώστες χρησιμοποιούν σκούρα ποτήρια.",
          "en": "No. Colour is not a quality indicator, which is why tasters use dark glasses."
        }
      },
      {
        "q": {
          "el": "Υπάρχει νομικός ορισμός για το αγουρέλαιο;",
          "en": "Is there a legal definition of agourelaio?"
        },
        "a": {
          "el": "Όχι. Ο νόμος ορίζει την κατηγορία του λαδιού και τη χρονιά συγκομιδής, όχι τον όρο «αγουρέλαιο».",
          "en": "No. The law defines the oil's category and harvest year, not the term “agourelaio”."
        }
      }
    ]
  },
  {
    "id": "choose-extra-virgin",
    "published": "2026-12-18",
    "updated": "2026-12-18",
    "eyebrow": {
      "el": "Οδηγός",
      "en": "Guide"
    },
    "title": {
      "el": "Πώς διαλέγω εξαιρετικό παρθένο ελαιόλαδο",
      "en": "How to choose extra virgin olive oil"
    },
    "metaTitle": {
      "el": "Πώς Διαλέγω Εξαιρετικό Παρθένο Ελαιόλαδο | Ellaina",
      "en": "How to Choose Extra Virgin Olive Oil | Ellaina"
    },
    "metaDescription": {
      "el": "Τι σημαίνει «εξαιρετικό παρθένο», τι πρέπει να γράφει η ετικέτα, τι είναι η οξύτητα, ΠΟΠ και ΠΓΕ, και οι μύθοι για το χρώμα και το «light» ελαιόλαδο.",
      "en": "What “extra virgin” means, what the label must say, what acidity is, PDO and PGI, and the myths about colour and “light” olive oil. A practical guide."
    },
    "lede": {
      "el": "Στο ράφι όλα τα μπουκάλια μοιάζουν ίδια. Λίγα πράγματα όμως αρκούν για να ξέρεις τι αγοράζεις.",
      "en": "On the shelf every bottle looks the same. A few things, though, are enough to know what you are buying."
    },
    "sections": [
      {
        "heading": {
          "el": "Τι σημαίνει «εξαιρετικό παρθένο»",
          "en": "What “extra virgin” means"
        },
        "paragraphs": {
          "el": [
            "Το εξαιρετικό παρθένο είναι η ανώτερη κατηγορία ελαιολάδου. Βγαίνει από ελιές μόνο με μηχανικά μέσα, χωρίς χημική επεξεργασία. Για να έχει αυτό το όνομα, πρέπει να περάσει δύο ελέγχους.",
            "Ο πρώτος είναι η εργαστηριακή ανάλυση: οξύτητα έως 0,8%, υπεροξείδια έως 20 και όρια σε άλλους δείκτες φρεσκάδας και καθαρότητας. Ο δεύτερος είναι η γευσιγνωσία από εκπαιδευμένη ομάδα: το λάδι πρέπει να έχει φρουτώδη γεύση και κανένα ελάττωμα. Τι προσφέρει το ελαιόλαδο στη διατροφή θα το βρεις στα [οφέλη του ελαιολάδου](/benefits)."
          ],
          "en": [
            "Extra virgin is the top category of olive oil. It is made from olives by mechanical means only, with no chemical processing. To carry the name, it must pass two tests.",
            "The first is a lab analysis: acidity of up to 0.8%, peroxides of up to 20 and limits on other freshness and purity markers. The second is a tasting by a trained panel: the oil must taste fruity and have no defects at all. For what olive oil brings to your diet, see the [benefits of olive oil](/benefits)."
          ]
        }
      },
      {
        "heading": {
          "el": "Τι γράφει η ετικέτα",
          "en": "What the label tells you"
        },
        "paragraphs": {
          "el": [
            "Κάθε εξαιρετικό παρθένο πρέπει να γράφει την κατηγορία του και την προέλευσή του, π.χ. «Ελλάδα» ή «χαρμάνι ελαιολάδων της ΕΕ». Η προέλευση σημαίνει πού μαζεύτηκαν οι ελιές και πού είναι το ελαιοτριβείο. Πρέπει επίσης να γράφει να φυλάσσεται μακριά από φως και ζέστη.",
            "Η χρονιά συγκομιδής είναι προαιρετική, αλλά αν υπάρχει είναι χρήσιμη πληροφορία. Οι φράσεις «ψυχρή εκχύλιση» και «πρώτη ψυχρή πίεση» επιτρέπονται μόνο όταν το λάδι βγήκε κάτω από 27 °C. Αν η ετικέτα γράφει οξύτητα, πρέπει να γράφει και άλλους δείκτες ποιότητας δίπλα της."
          ],
          "en": [
            "Every extra virgin must state its category and its origin, for example “Greece” or “blend of EU olive oils”. Origin means where the olives were harvested and where the mill is. It must also say to keep the oil away from light and heat.",
            "The harvest year is optional, but useful when it is there. The phrases “cold extraction” and “first cold pressing” are allowed only when the oil was made below 27 °C. If the label gives the acidity, it must give other quality values next to it."
          ]
        }
      },
      {
        "heading": {
          "el": "Οξύτητα: αριθμός, όχι γεύση",
          "en": "Acidity: a number, not a taste"
        },
        "paragraphs": {
          "el": [
            "Η οξύτητα μετριέται στο εργαστήριο και δείχνει πόσο καλή ήταν η κατάσταση των ελιών. Δεν τη νιώθεις στο στόμα. Το «κάψιμο» στον λαιμό δεν είναι οξύτητα, είναι τα φαινολικά συστατικά του φρέσκου λαδιού. Χαμηλότερη οξύτητα είναι καλό σημάδι, αλλά δεν είναι το μόνο."
          ],
          "en": [
            "Acidity is measured in the lab and shows how sound the olives were. You cannot taste it. The sting in the throat is not acidity, it is the phenolic compounds of fresh oil. Lower acidity is a good sign, but it is not the only one."
          ]
        }
      },
      {
        "heading": {
          "el": "ΠΟΠ και ΠΓΕ",
          "en": "PDO and PGI"
        },
        "paragraphs": {
          "el": [
            "Η Προστατευόμενη Ονομασία Προέλευσης (ΠΟΠ) σημαίνει ότι όλα τα στάδια, από τις ελιές μέχρι το λάδι, γίνονται στη συγκεκριμένη περιοχή, με συγκεκριμένους κανόνες. Η Προστατευόμενη Γεωγραφική Ένδειξη (ΠΓΕ) ζητά τουλάχιστον ένα στάδιο στην περιοχή, αν και για το ελαιόλαδο συνήθως ζητούνται τοπικές ελιές και τοπικό ελαιοτριβείο. Δες για παράδειγμα την [Κρήτη](/guide/kriti), την [Καλαμάτα](/guide/kalamata) και τη [Λέσβο](/guide/lesvos)."
          ],
          "en": [
            "A Protected Designation of Origin (PDO) means every stage, from olives to oil, happens in the named area under set rules. A Protected Geographical Indication (PGI) requires at least one stage there, although for olive oil local olives and a local mill are usually required. See for example [Crete](/guide/kriti), [Kalamata](/guide/kalamata) and [Lesvos](/guide/lesvos)."
          ]
        }
      },
      {
        "heading": {
          "el": "Δύο μύθοι",
          "en": "Two myths"
        },
        "paragraphs": {
          "el": [
            "Το χρώμα δεν δείχνει ποιότητα: ένα πράσινο λάδι δεν είναι απαραίτητα καλύτερο από ένα χρυσαφένιο. Και το «light» ελαιόλαδο δεν έχει λιγότερες θερμίδες. Το «light» αφορά την ήπια γεύση και το ανοιχτό χρώμα, και συνήθως είναι μείγμα ραφιναρισμένου και παρθένου ελαιολάδου, όχι εξαιρετικό παρθένο."
          ],
          "en": [
            "Colour does not show quality: a green oil is not necessarily better than a golden one. And “light” olive oil has no fewer calories. “Light” refers to a mild taste and pale colour, and it is usually a blend of refined and virgin olive oil, not extra virgin."
          ]
        }
      },
      {
        "heading": {
          "el": "Πώς το φυλάς",
          "en": "How to store it"
        },
        "paragraphs": {
          "el": [
            "Οι εχθροί του λαδιού είναι το φως, η ζέστη και ο αέρας. Φύλαξέ το σε σκούρο μπουκάλι ή τενεκέ, σε ντουλάπι μακριά από την κουζίνα, με το καπάκι κλειστό. Από τη στιγμή που ανοίγει, καλό είναι να τελειώνει μέσα σε λίγες εβδομάδες έως δύο μήνες. Για το πιο έντονο λάδι της χρονιάς, δες το [αγουρέλαιο](/guide/agourelaio)."
          ],
          "en": [
            "Oil's enemies are light, heat and air. Keep it in a dark bottle or tin, in a cupboard away from the stove, with the cap closed. Once opened, it is best finished within a few weeks to two months. For the most intense oil of the year, see [agourelaio](/guide/agourelaio)."
          ]
        }
      },
      {
        "heading": {
          "el": "Η Ellaina",
          "en": "About Ellaina"
        },
        "paragraphs": {
          "el": [
            "Το λάδι που διαθέτουμε σήμερα είναι εξαιρετικό παρθένο από Κορωνέικη, ψυχρής έκθλιψης, με οξύτητα 0,24% και εργαστηριακή ανάλυση. Δες το στη [φιάλη των 500 ml](/shop/500ml) ή, για την επιχείρησή σου, στη [χονδρική](/b2b/wholesale)."
          ],
          "en": [
            "The oil we offer today is Koroneiki extra virgin, cold pressed, with an acidity of 0.24% and a lab analysis. See it in the [500 ml bottle](/shop/500ml) or, for your business, on our [wholesale page](/b2b/wholesale)."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "el": "Ποια οξύτητα πρέπει να έχει το εξαιρετικό παρθένο;",
          "en": "What acidity should extra virgin have?"
        },
        "a": {
          "el": "Έως 0,8%. Πολλά καλά λάδια έχουν πολύ χαμηλότερη.",
          "en": "Up to 0.8%. Many good oils are well below that."
        }
      },
      {
        "q": {
          "el": "Μπορώ να καταλάβω την οξύτητα από τη γεύση;",
          "en": "Can I taste acidity?"
        },
        "a": {
          "el": "Όχι. Η οξύτητα μετριέται μόνο στο εργαστήριο. Το πικάντικο που νιώθεις είναι τα φαινολικά συστατικά.",
          "en": "No. Acidity is measured only in the lab. The pepperiness you feel comes from phenolic compounds."
        }
      },
      {
        "q": {
          "el": "Έχει το light ελαιόλαδο λιγότερες θερμίδες;",
          "en": "Does light olive oil have fewer calories?"
        },
        "a": {
          "el": "Όχι. Έχει τις ίδιες θερμίδες, απλώς πιο ήπια γεύση.",
          "en": "No. It has the same calories, just a milder taste."
        }
      },
      {
        "q": {
          "el": "Πόσο κρατάει το ελαιόλαδο αφού ανοίξει;",
          "en": "How long does olive oil keep once opened?"
        },
        "a": {
          "el": "Καλύτερα να καταναλώνεται μέσα σε λίγες εβδομάδες έως δύο μήνες, κλειστό, σε δροσερό και σκοτεινό μέρος.",
          "en": "Best used within a few weeks to two months, closed, somewhere cool and dark."
        }
      }
    ]
  },
];

export function getGuideById(id: string): Guide | undefined {
  return GUIDES.find((g) => g.id === id);
}
