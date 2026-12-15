import type { Lang } from "@/lib/translations";

/*
 * Text under the cards on /benefits (approved by the owner, 15 Dec 2026).
 * Health wording: only claims authorised in the EU (Reg. 432/2012). Do not add
 * a polyphenol claim without a lab analysis that supports it.
 */
export const BENEFITS_SECTIONS: Record<Lang, { heading: string; paragraphs: string[] }[]> = {
  el: [
    {
      heading: "Τι σημαίνει «εξαιρετικό παρθένο»",
      paragraphs: [
        "Είναι η ανώτερη κατηγορία ελαιολάδου. Βγαίνει από τις ελιές μόνο με μηχανικά μέσα, χωρίς χημική επεξεργασία. Η οξύτητά του δεν ξεπερνά το 0,8% και στη γευσιγνωσία δεν πρέπει να έχει κανένα ελάττωμα.",
        "Την οξύτητα δεν την καταλαβαίνεις στη γεύση. Είναι μέτρηση του εργαστηρίου και δείχνει πόσο υγιείς ήταν οι ελιές και πόσο προσεκτικά έγινε η δουλειά. Το ελαφρύ κάψιμο στον λαιμό είναι άλλο πράγμα: χαρακτηριστικό του φρέσκου λαδιού, όχι ελάττωμα."
      ]
    },
    {
      heading: "Ωμό ή στο μαγείρεμα;",
      paragraphs: [
        "Και τα δύο. Ωμό, σε μια σαλάτα, σε όσπρια ή σε ζεστό ψωμί, κρατά όλο το άρωμά του. Στην κατσαρόλα και στον φούρνο δένει το φαγητό, όπως στα λαδερά.",
        "Αντέχει και στο τηγάνι, στις συνηθισμένες θερμοκρασίες των 160–180°C. Αν αρχίσει να καπνίζει, χαμήλωσε τη φωτιά."
      ]
    },
    {
      heading: "Πώς να το φυλάς",
      paragraphs: [
        "Το λάδι έχει τρεις εχθρούς: το φως, τη ζέστη και τον αέρα. Κράτα το σε σκούρο μπουκάλι ή δοχείο, καλά κλεισμένο, σε ντουλάπι μακριά από τα μάτια της κουζίνας και τον φούρνο.",
        "Αν αγοράζεις μεγάλο δοχείο, βάζε λίγο λίγο σε μικρότερο μπουκάλι για κάθε μέρα. Δεν παλιώνει όμορφα όπως το κρασί: όσο πιο φρέσκο, τόσο καλύτερο."
      ]
    }
  ],
  en: [
    {
      heading: "What \"extra virgin\" means",
      paragraphs: [
        "It is the highest grade of olive oil. It is extracted from the olives by mechanical means only, with no chemical treatment. Its acidity is no higher than 0.8%, and a tasting panel must find no defects in it.",
        "You cannot taste acidity. It is a lab measurement that shows how healthy the olives were and how carefully they were handled. The light burn at the back of the throat is something else: a sign of fresh oil, not a fault."
      ]
    },
    {
      heading: "Raw or for cooking?",
      paragraphs: [
        "Both. Raw, over a salad, pulses or warm bread, it keeps all its aroma. In the pot and the oven it brings the dish together, as in Greek oil-based stews.",
        "It also holds up in the frying pan, at the usual 160–180°C. If it starts to smoke, lower the heat."
      ]
    },
    {
      heading: "How to store it",
      paragraphs: [
        "Oil has three enemies: light, heat and air. Keep it in a dark bottle or a tin, tightly closed, in a cupboard away from the hob and the oven.",
        "If you buy a large container, decant a little at a time into a smaller bottle for daily use. Oil does not age gracefully like wine: the fresher, the better."
      ]
    }
  ]
};

export const BENEFITS_FAQ: Record<Lang, { q: string; a: string }[]> = {
  el: [
    {
      q: "Πόσο ελαιόλαδο να τρώω την ημέρα;",
      a: "Δεν υπάρχει ένας αριθμός για όλους. Το ελαιόλαδο είναι λιπαρό, με περίπου 120 θερμίδες στην κουταλιά. Το όφελος έρχεται όταν παίρνει τη θέση κορεσμένων λιπαρών, όπως το βούτυρο, και όχι όταν προστίθεται σε αυτά. Για κάτι προσωπικό, ρώτησε τον γιατρό ή τον διατροφολόγο σου."
    },
    {
      q: "Γιατί θόλωσε ή πήζει το λάδι μου;",
      a: "Από το κρύο. Είναι φυσικό και δεν επηρεάζει την ποιότητα. Σε θερμοκρασία δωματίου ξαναγίνεται διαυγές."
    },
    {
      q: "Το πράσινο λάδι είναι καλύτερο από το χρυσαφί;",
      a: "Όχι απαραίτητα. Το χρώμα εξαρτάται από την ποικιλία και την ωριμότητα της ελιάς. Γι' αυτό οι δοκιμαστές χρησιμοποιούν σκούρα ποτήρια, για να μην το βλέπουν."
    },
    {
      q: "Πόσο κρατάει αφού το ανοίξω;",
      a: "Είναι στα καλύτερά του τους πρώτους δύο με τρεις μήνες, αν το κρατάς κλειστό και στη σκιά. Μετά χάνει σιγά σιγά το άρωμά του."
    }
  ],
  en: [
    {
      q: "How much olive oil should I have a day?",
      a: "There is no single number for everyone. Olive oil is a fat, with about 120 calories per tablespoon. The benefit comes when it takes the place of saturated fats such as butter, not when it is added on top of them. For personal advice, ask your doctor or dietitian."
    },
    {
      q: "Why has my oil turned cloudy or thick?",
      a: "Because of the cold. It is natural and does not affect quality. At room temperature it clears again."
    },
    {
      q: "Is green oil better than golden oil?",
      a: "Not necessarily. Colour depends on the variety and how ripe the olives were. That is why tasters use dark glasses, so they cannot see it."
    },
    {
      q: "How long does it keep once opened?",
      a: "It is at its best for the first two to three months, if you keep it closed and out of the light. After that it slowly loses its aroma."
    }
  ]
};
