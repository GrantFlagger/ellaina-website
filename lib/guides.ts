/*
 * Educational guides (/guide). General, verifiable facts about Greek olive
 * varieties and regions only — never product claims (acidity, harvest, price)
 * and never a region claim about the traded oil. See .claude/CLAUDE.md.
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
];

export function getGuideById(id: string): Guide | undefined {
  return GUIDES.find((g) => g.id === id);
}
