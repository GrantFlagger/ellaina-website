import type { Lang } from "@/lib/translations";

/*
 * Text of /b2b/wholesale and the restaurants FAQ (brief of 17 Dec 2026).
 * No prices here. Links are written as [text](/path).
 */
type Faq = { q: string; a: string }[];
type Item = { lead: string; text: string };

export const WHOLESALE: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    intro: string;
    cta: string;
    audienceHeading: string;
    audience: Item[];
    restaurants: string;
    oilHeading: string;
    oil: string[];
    stepsHeading: string;
    steps: Item[];
    faqHeading: string;
    faq: Faq;
    formLabel: string;
    formHeading: string;
  }
> = {
  el: {
    eyebrow: "Χονδρική",
    heading: "Χονδρική ελαιολάδου για καταστήματα, ξενοδοχεία και εισαγωγείς",
    intro: "Ψάχνετε ελληνικό εξαιρετικό παρθένο ελαιόλαδο για το ράφι, την κουζίνα ή την αγορά σας; Πείτε μας τι χρειάζεστε και θα σας στείλουμε μια προσφορά στα μέτρα σας.",
    cta: "Ζητήστε προσφορά",
    audienceHeading: "Για ποιους είναι",
    audience: [
      { lead: "Καταστήματα και delicatessen", text: "που θέλουν ένα ελληνικό ελαιόλαδο με ταυτότητα στο ράφι τους." },
      { lead: "Ξενοδοχεία και επαγγελματικές κουζίνες", text: "που χρειάζονται σταθερή ποιότητα όλο τον χρόνο." },
      { lead: "Εισαγωγείς και διανομείς", text: "που ψάχνουν συνεργάτη στην Ελλάδα." },
    ],
    restaurants: "Έχετε εστιατόριο και θέλετε φιάλες με το όνομά σας; Δείτε την [πρόταση για εστιατόρια](/b2b/restaurants).",
    oilHeading: "Τι λάδι μπορείτε να παραγγείλετε",
    oil: [
      "Η σειρά μας είναι εξαιρετικό παρθένο ελαιόλαδο ποικιλίας Κορωνέικης, ψυχρής έκθλιψης, με οξύτητα 0,24%. Διατίθεται σε φιάλες των 500 ml και των 750 ml και σε δοχείο των 5 λίτρων. Θα βρείτε τη χημική ανάλυση και τα διατροφικά στοιχεία σε [κάθε προϊόν](/shop).",
      "Συνεργαζόμαστε με παραγωγούς από όλη την Ελλάδα. Αν ψάχνετε κάτι διαφορετικό, γράψτε μας και θα σας πούμε τι μπορούμε να βρούμε.",
    ],
    stepsHeading: "Πώς γίνεται η συνεργασία",
    steps: [
      { lead: "Μας γράφετε.", text: "Τι είδους επιχείρηση έχετε, ποια μεγέθη σας ενδιαφέρουν, πόση ποσότητα περίπου και σε ποια χώρα." },
      { lead: "Σας στέλνουμε προσφορά.", text: "Με τιμή, χρόνο παράδοσης και τρόπο αποστολής για τη συγκεκριμένη ποσότητα." },
      { lead: "Συμφωνούμε γραπτά.", text: "Για παραγγελίες 100 λίτρων και άνω, το 50% προκαταβάλλεται και το υπόλοιπο πληρώνεται την ημέρα της αποστολής." },
      { lead: "Παραδίδουμε.", text: "Οργανώνουμε τη συσκευασία και τη μεταφορά ως την πόρτα σας." },
    ],
    faqHeading: "Συχνές ερωτήσεις",
    faq: [
      {
        q: "Πού μπορώ να δω τιμές χονδρικής;",
        a: "Η τιμή εξαρτάται από το μέγεθος, την ποσότητα και τον προορισμό, γι' αυτό δεν έχουμε έναν δημόσιο τιμοκατάλογο. Στείλτε μας τι χρειάζεστε από τη [φόρμα](#wholesale-form) και θα λάβετε προσφορά.",
      },
      {
        q: "Στέλνετε στο εξωτερικό;",
        a: "Ναι, στην Ευρωπαϊκή Ένωση και διεθνώς. Για τις Ηνωμένες Πολιτείες διαθέτουμε εγγραφή στον FDA.",
      },
      {
        q: "Πώς πληρώνω;",
        a: "Οι επαγγελματικές παραγγελίες μπορούν να πληρωθούν με τραπεζικό έμβασμα. Οι λεπτομέρειες είναι στους [όρους μας](/terms).",
      },
      {
        q: "Πόσο χρόνο παίρνει η παράδοση;",
        a: "Εξαρτάται από την ποσότητα και τη χώρα. Ο χρόνος γράφεται στην προσφορά, πριν δεσμευτείτε.",
      },
      {
        q: "Είμαι παραγωγός. Μπορώ να πουλήσω μέσω της Ellaina;",
        a: "Ναι, γι' αυτό έχουμε ξεχωριστή [υπηρεσία για παραγωγούς](/b2b): αναλύσεις, τυποποίηση, συσκευασία και μεταφορά.",
      },
    ],
    formLabel: "Ας μιλήσουμε",
    formHeading: "Ζητήστε μια προσφορά χονδρικής",
  },
  en: {
    eyebrow: "Wholesale",
    heading: "Wholesale Greek olive oil for shops, hotels and importers",
    intro: "Looking for Greek extra virgin olive oil for your shelf, your kitchen or your market? Tell us what you need and we will send you a quote made for you.",
    cta: "Request a quote",
    audienceHeading: "Who it is for",
    audience: [
      { lead: "Shops and delis", text: "that want a Greek olive oil with a story on their shelf." },
      { lead: "Hotels and professional kitchens", text: "that need steady quality all year round." },
      { lead: "Importers and distributors", text: "looking for a partner in Greece." },
    ],
    restaurants: "Do you run a restaurant and want bottles with your name on them? See our [offer for restaurants](/b2b/restaurants).",
    oilHeading: "What you can order",
    oil: [
      "Our range is Koroneiki extra virgin olive oil, cold pressed, with an acidity of 0.24%. It comes in 500 ml and 750 ml bottles and in a 5-litre tin. You will find the chemical analysis and the nutrition facts with [each product](/shop).",
      "We work with producers from all over Greece. If you are looking for something different, write to us and we will tell you what we can find.",
    ],
    stepsHeading: "How it works",
    steps: [
      { lead: "You write to us.", text: "Tell us what kind of business you run, which sizes interest you, roughly how much you need and in which country." },
      { lead: "We send you a quote.", text: "With the price, delivery time and shipping method for that quantity." },
      { lead: "We agree in writing.", text: "For orders of 100 litres or more, 50% is paid in advance and the rest on the day of dispatch." },
      { lead: "We deliver.", text: "We organise the packaging and the transport to your door." },
    ],
    faqHeading: "Frequently asked questions",
    faq: [
      {
        q: "Where can I see wholesale prices?",
        a: "The price depends on the size, the quantity and the destination, so we do not have one public price list. Send us what you need through the [form](#wholesale-form) and you will receive a quote.",
      },
      {
        q: "Do you ship abroad?",
        a: "Yes, within the European Union and internationally. For the United States we hold an FDA registration.",
      },
      {
        q: "How do I pay?",
        a: "Business orders can be paid by bank transfer. The details are in our [terms](/terms).",
      },
      {
        q: "How long does delivery take?",
        a: "It depends on the quantity and the country. The quote states the time before you commit.",
      },
      {
        q: "I am a producer. Can I sell through Ellaina?",
        a: "Yes, we have a separate [service for producers](/b2b): analyses, bottling, packaging and transport.",
      },
    ],
    formLabel: "Let's talk",
    formHeading: "Request a wholesale quote",
  },
};

export const RESTAURANT_FAQ: Record<Lang, { heading: string; items: Faq }> = {
  el: {
    heading: "Συχνές ερωτήσεις",
    items: [
      {
        q: "Μπορεί η φιάλη να έχει το λογότυπό μας;",
        a: "Ναι. Η φιάλη κρατά την αισθητική της Ellaina και προσθέτουμε το όνομα, το λογότυπο ή την ταυτότητα του εστιατορίου σας.",
      },
      {
        q: "Τι αναλαμβάνετε εσείς;",
        a: "Την επιλογή και τον έλεγχο του ελαιολάδου, τις αναλύσεις, την τυποποίηση, τη συσκευασία και την παράδοση. Εσείς επιλέγετε την εμφάνιση και την ποσότητα.",
      },
      {
        q: "Πόσο κοστίζει;",
        a: "Εξαρτάται από τη φιάλη, την ετικέτα και την ποσότητα. Πείτε μας περίπου πόσα τραπέζια έχετε και θα σας στείλουμε πρόταση.",
      },
      {
        q: "Χρειάζομαι λάδι και για την κουζίνα. Τι κάνω;",
        a: "Δείτε τη [χονδρική](/b2b/wholesale) ή γράψτε μας και για τα δύο στο ίδιο μήνυμα.",
      },
    ],
  },
  en: {
    heading: "Frequently asked questions",
    items: [
      {
        q: "Can the bottle carry our logo?",
        a: "Yes. The bottle keeps the Ellaina look and we add your restaurant's name, logo or identity.",
      },
      {
        q: "What do you take care of?",
        a: "Choosing and checking the oil, the analyses, bottling, packaging and delivery. You choose the look and the quantity.",
      },
      {
        q: "What does it cost?",
        a: "It depends on the bottle, the label and the quantity. Tell us roughly how many tables you have and we will send you a proposal.",
      },
      {
        q: "I also need oil for the kitchen. What do I do?",
        a: "See our [wholesale page](/b2b/wholesale), or write to us about both in the same message.",
      },
    ],
  },
};
