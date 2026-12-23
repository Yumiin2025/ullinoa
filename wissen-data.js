// ============================================================
//  WISSEN: einzige Datenquelle für die Wissensseite, den
//  "Weiterlesen"-Block in den Beiträgen und die Startseite.
//
//  Neuer Beitrag = ein Eintrag in "items" (Bild nach
//  assets/images/wissen/<id>.jpg legen, ca. 1000 px breit).
//  Felder: id, cat (haut | sonne | innen | business), feat (true
//  = groß auf der Wissensseite), pos (Bildausschnitt), de/en mit
//  t = Titel, d = Kurztext, u = Link.
// ============================================================
window.WISSEN = {
  cats: {
    haut:     { de: 'Haut',      en: 'Skin' },
    sonne:    { de: 'Sonne',     en: 'Sun' },
    innen:    { de: 'Von innen', en: 'From within' },
    business: { de: 'Business',  en: 'Business' }
  },
  items: [
    { id: 'sunscreen', cat: 'sonne', feat: true, pos: '50% 50%',
      de: { t: 'Mineralischer Sonnenschutz: Warum der Filter wichtiger ist als der SPF-Wert', d: 'Was einen mineralischen Filter ausmacht und worauf du beim Eincremen achten kannst.', u: 'blog-sunscreen.html' },
      en: { t: 'Mineral sunscreen: why the filter matters more than the SPF value', d: 'What makes a mineral filter different and what to look for when you apply it.', u: 'blog-sunscreen-en.html' } },
    { id: 'eyecream', cat: 'haut', pos: '50% 40%',
      de: { t: 'Das FRESH Augenpflege-Duo: eye serum und eye cream', d: 'Wirkstoffe, Anwendung und warum wir die beiden zusammen nutzen.', u: 'blog-fresh-eyecream.html' },
      en: { t: 'The eye care duo: eye serum and eye cream', d: 'Ingredients, how to use them and why we use the two together.', u: 'blog-fresh-eyecream-en.html' } },
    { id: 'toner', cat: 'haut', pos: '50% 50%',
      de: { t: 'Der FRESH Toner: unterschätzt, aber unverzichtbar', d: 'Unsere Erfahrung und wofür er in der Routine gut sein kann.', u: 'blog-toner.html' },
      en: { t: 'The FRESH toner: underrated, but essential', d: 'Our experience and what it can do in a routine.', u: 'blog-toner-en.html' } },
    { id: 'handcream', cat: 'haut', pos: '50% 40%',
      de: { t: 'Intensive Handpflege für trockene Hände', d: 'Unsere Erfahrung mit der FRESH intensive hand cream.', u: 'blog-fresh-handcream.html' },
      en: { t: 'Intensive care for dry hands', d: 'Our experience with the FRESH intensive hand cream.', u: 'blog-fresh-handcream-en.html' } },
    { id: 'lipbalm', cat: 'sonne', pos: '50% 45%',
      de: { t: 'FRESH lip balm nude SPF 15: Lippenpflege mit Sonnenschutz', d: 'Lippenpflege mit Lichtschutzfaktor und einem Hauch Farbe.', u: 'blog-lipbalm.html' },
      en: { t: 'FRESH lip balm nude SPF 15', d: 'Lip care with a sun protection factor and a hint of colour.', u: 'blog-lipbalm.html' } },
    { id: 'longevity', cat: 'innen', img: null, word: 'Longevity',
      de: { t: 'Warum Longevity mit RINGANA beginnt', d: 'Kein Trend, sondern Haltung: unsere täglichen Entscheidungen.', u: 'blog-longevity.html' },
      en: { t: 'Why longevity starts with RINGANA', d: 'Not a trend, a mindset: our daily decisions.', u: 'blog-longevity.html' } },
    { id: 'abc', cat: 'innen', pos: '50% 50%',
      de: { t: 'Die RINGANA ABC Kur', d: 'Antiox, Balancing, Cleansing: wie wir die Kur nutzen und was in den Packs steckt.', u: 'blog-abc-kur.html' },
      en: { t: 'The RINGANA ABC reset', d: 'Antiox, balancing, cleansing: how we use it and what is in the packs.', u: 'blog-abc-kur-en.html' } },
    { id: 'dea', cat: 'innen', pos: '50% 50%',
      de: { t: 'Neue Formel: RINGANAdea', d: 'Was sich verändert hat und wie wir den Drink trinken.', u: 'blog-ringanadea.html' },
      en: { t: 'New formula: RINGANAdea', d: 'What has changed and how we drink it.', u: 'blog-ringanadea-en.html' } },
    { id: 'bty', cat: 'innen', pos: '50% 60%',
      de: { t: 'RINGANAbty gewinnt den PETA Vegan Beauty Award 2026', d: 'Ein veganer Beauty Drink und die Auszeichnung, die er bekommen hat.', u: 'blog-ringanabty.html' },
      en: { t: 'RINGANAbty wins the PETA Vegan Beauty Award 2026', d: 'A vegan beauty drink and the award it received.', u: 'blog-ringanabty-en.html' } },
    { id: 'nebenverdienst', cat: 'business', pos: '50% 25%',
      de: { t: 'Nebenverdienst für Frauen: Warum wir uns für RINGANA entschieden haben', d: 'Unsere persönliche Sicht darauf, wie sich ein Nebeneinkommen ins Leben einbauen lässt. Ergebnisse variieren.', u: 'blog-nebenverdienst.html' },
      en: { t: 'A side income for women: why we chose RINGANA', d: 'Our personal view on fitting a side income into life. Results vary.', u: 'blog-nebenverdienst-en.html' } },
    { id: 'generation', cat: 'business', pos: '50% 35%',
      de: { t: 'Das Business unserer Generation', d: 'Nicht weil es leicht ist. Weil es endlich passt.', u: 'blog-our-generation.html' },
      en: { t: 'The business of our generation', d: 'Not because it is easy. Because it finally fits.', u: 'blog-our-generation-en.html' } },
    { id: 'podcast', cat: 'business', pos: '50% 12%',
      de: { t: 'Was deine Pension wirklich über dein Leben sagt', d: 'Her Turn Her Impact, Folge 4: der Podcast mit Ulli und Noa.', u: 'blog-podcast-folge4.html' },
      en: { t: 'What your pension really says about your life', d: 'Her Turn Her Impact, episode 4: the podcast with Ulli and Noa.', u: 'blog-podcast-folge4-en.html' } }
  ]
};
