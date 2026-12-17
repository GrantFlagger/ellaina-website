import type { Lang } from "@/lib/translations";

/*
 * Text under the cards on /shop (brief of 17 Dec 2026).
 * No prices here: ShopGuide adds them from PRODUCT_SIZES only when the shop is open.
 * Links are written as [text](/path).
 */
export const SHOP_GUIDE: Record<
  Lang,
  {
    sizesHeading: string;
    perLitre: string;
    sizes: Record<string, string>;
    oilHeading: string;
    oil: string;
    faqHeading: string;
    /** onlyWhile: show only while online purchases are open or closed. */
    faq: { q: string; a: string; onlyWhile?: "open" | "closed" }[];
  }
> = {
  el: {
    sizesHeading: "Ποιο μέγεθος να διαλέξω;",
    perLitre: "το λίτρο",
    sizes: {
      "500ml": "για να το γνωρίσεις, για δώρο ή για το τραπέζι.",
      "750ml": "για ένα σπίτι που μαγειρεύει κάθε μέρα με λάδι.",
      "5L": "για μεγάλη οικογένεια ή επαγγελματική κουζίνα.",
    },
    oilHeading: "Τι λάδι είναι",
    oil: "Μέσα στη φιάλη θα βρεις εξαιρετικό παρθένο ελαιόλαδο ποικιλίας Κορωνέικης, ψυχρής έκθλιψης, με οξύτητα 0,24% και εργαστηριακή ανάλυση. Οι ελιές μαζεύονται νωρίς στη σεζόν και με το χέρι. Στη σελίδα του προϊόντος υπάρχουν η χημική ανάλυση και τα διατροφικά στοιχεία.",
    faqHeading: "Συχνές ερωτήσεις",
    faq: [
      {
        q: "Πώς παραγγέλνω;",
        a: "Το ηλεκτρονικό κατάστημα δεν έχει ανοίξει ακόμα. Αν σε ενδιαφέρει κάποιο προϊόν, γράψε μας από τη [σελίδα επικοινωνίας](/contact) και θα σου απαντήσουμε.",
        onlyWhile: "closed",
      },
      {
        q: "Στέλνετε εκτός Ελλάδας;",
        a: "Ναι, στην Ευρωπαϊκή Ένωση και διεθνώς. Οι χρόνοι και τα έξοδα είναι στη σελίδα [Αποστολή & Επιστροφές](/shipping).",
        onlyWhile: "open",
      },
      {
        q: "Πώς φυλάω το ελαιόλαδο;",
        a: "Με το καπάκι κλειστό, σε σκιερό και δροσερό μέρος, μακριά από τα μάτια της κουζίνας και τον φούρνο. Δες περισσότερα στα [οφέλη του ελαιολάδου](/benefits).",
      },
      {
        q: "Συνεργάζεστε με καταστήματα και εστιατόρια;",
        a: "Ναι. Δες τη [χονδρική](/b2b/wholesale) ή τις [φιάλες για εστιατόρια](/b2b/restaurants).",
      },
    ],
  },
  en: {
    sizesHeading: "Which size should I choose?",
    perLitre: "per litre",
    sizes: {
      "500ml": "to get to know it, as a gift, or for the table.",
      "750ml": "for a home that cooks with olive oil every day.",
      "5L": "for a large family or a professional kitchen.",
    },
    oilHeading: "About the oil",
    oil: "The bottle holds Koroneiki extra virgin olive oil, cold pressed, with an acidity of 0.24% and a lab analysis. The olives are picked early in the season and by hand. The product page has the chemical analysis and the nutrition facts.",
    faqHeading: "Frequently asked questions",
    faq: [
      {
        q: "How do I order?",
        a: "Our online shop is not open yet. If you are interested in a product, write to us through the [contact page](/contact) and we will get back to you.",
        onlyWhile: "closed",
      },
      {
        q: "Do you ship outside Greece?",
        a: "Yes, within the European Union and internationally. Delivery times and costs are on the [Shipping & Returns](/shipping) page.",
        onlyWhile: "open",
      },
      {
        q: "How do I store the oil?",
        a: "With the cap closed, in a cool place out of the light, away from the hob and the oven. See more under [olive oil benefits](/benefits).",
      },
      {
        q: "Do you work with shops and restaurants?",
        a: "Yes. See [wholesale](/b2b/wholesale) or [bottles for restaurants](/b2b/restaurants).",
      },
    ],
  },
};
