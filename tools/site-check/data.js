/* Provera sajta pre lansiranja: the checklist (sections, items, laws) */
window.S=[
 {id:"firma",t:"Podaci o firmi i pravni tekstovi",p:"Šta posetilac mora da vidi na sajtu.",i:[
  ["f1","o","Puni podaci o firmi na sajtu","Poslovno ime, sedište, matični broj, PIB, email za kontakt i registar u kom je firma upisana (APR). Najčešće u podnožju ili na stranici Kontakt.","Zakon o elektronskoj trgovini"],
  ["f2","o","Politika privatnosti na srpskom","Ko obrađuje podatke, koje, zašto, na osnovu čega, koliko dugo, kome se prosleđuju (hosting, mejl, analitika) i koja prava posetilac ima. Kontakt za zahteve i pravo na pritužbu Povereniku.","ZZPL"],
  ["f3","o","Link na politiku privatnosti sa svake stranice","U podnožju i pored svake forme koja prikuplja podatke.","ZZPL"],
  ["f4","p","Uslovi korišćenja","Obavezni ako se nešto prodaje, rezerviše ili postoji korisnički nalog. Za čist prezentacioni sajt su preporuka.",""],
  ["f5","p","Datum poslednje izmene na pravnim tekstovima","Da se vidi da su tekstovi ažurni.",""]
 ]},
 {id:"podaci",t:"Podaci o ličnosti",p:"Zakon o zaštiti podataka o ličnosti (ZZPL) je srpska verzija GDPR-a.",i:[
  ["z1","o","Spisak svih podataka koje sajt prikuplja","Forme, rezervacije, chatbot, newsletter, analitika, logovi servera. Za svaki: zašto se prikuplja i koliko dugo se čuva.","ZZPL"],
  ["z2","o","Prikuplja se samo ono što je potrebno","Za rezervaciju: ime, telefon, termin, broj osoba. Bez datuma rođenja, adrese i slično ako nisu potrebni.","ZZPL, minimizacija"],
  ["z3","o","Rok čuvanja i brisanje","Npr. rezervacije se brišu ili anonimizuju posle 6 do 12 meseci. Automatsko brisanje gde god može.","ZZPL"],
  ["z4","o","Ugovor o obradi sa onim ko hostuje sajt","Ako agencija ili programer hostuje sajt ili bazu, on je obrađivač, a firma rukovalac. Potreban je pisani ugovor (ili član u ugovoru o održavanju) šta sme da radi sa podacima.","ZZPL, obrađivač"],
  ["z5","o","Provera prenosa podataka u inostranstvo","Hosting, baza, mejl ili chatbot van Srbije znače prenos podataka. Proverite da li je zemlja na listi Vlade sa primerenim nivoom zaštite; ako nije, koriste se standardne ugovorne klauzule Poverenika. Navedite prenos u politici privatnosti.","ZZPL, prenos"],
  ["z6","p","Evidencija radnji obrade","Interni dokument: šta se obrađuje, zašto, ko ima pristup, koliko dugo. Mala firma je često oslobođena, ali ne ako podatke obrađuje redovno (npr. stalne rezervacije), pa je najbolje imati je.","ZZPL"],
  ["z7","o","Plan za curenje podataka","Ko radi šta ako baza procuri. Povereniku se prijavljuje u roku od 72 sata, ako postoji rizik za ljude.","ZZPL"],
  ["z8","p","Ako sajt cilja posetioce iz EU, važi i GDPR","Turizam, dijaspora, prodaja u EU. Tekstovi onda moraju da zadovolje i GDPR (obično su skoro isti).","GDPR"]
 ]},
 {id:"kolacici",t:"Kolačići i alati trećih strana",p:"Sve što se učitava sa tuđih servera ili ostavlja kolačiće.",i:[
  ["k1","o","Popis kolačića i skripti trećih strana","Analitika, Meta piksel, Google Maps, YouTube, chat widget, fontovi. U DevTools (Application i Network) se vidi šta se stvarno učitava.","ZEK"],
  ["k2","o","Baner sa pravim izborom","Analitički i marketinški kolačići tek posle pristanka. Dugme „Odbij” podjednako vidljivo kao „Prihvati”. Bez unapred čekiranih polja.","ZEK, ZZPL"],
  ["k3","o","Ništa se ne učitava pre pristanka","Google Analytics, piksel i slično ne smeju da krenu pre klika na „Prihvati”. Proverite u inkognito prozoru.","ZEK"],
  ["k4","p","Mapa i video tek na klik","Google Maps i YouTube ostavljaju kolačiće. Prikažite sliku mape ili videa i učitajte pravi sadržaj tek na klik (ili youtube-nocookie.com).",""],
  ["k5","p","Google fontovi hostovani lokalno","Fontovi sa fonts.googleapis.com šalju IP posetioca Google-u. Najbolje je da fontovi budu na istom serveru.",""],
  ["k6","p","Mogućnost da se pristanak povuče","Link „Podešavanja kolačića” u podnožju.","ZZPL"]
 ]},
 {id:"forme",t:"Forme, rezervacije i chatbot",p:"Svako mesto gde posetilac nešto upisuje.",i:[
  ["v1","o","Obaveštenje pored forme","Kratko: „Podatke koristimo samo za odgovor na upit / rezervaciju”, uz link na politiku privatnosti.","ZZPL"],
  ["v2","o","Newsletter samo uz poseban pristanak","Posebno polje, nečekirano unapred. Svaki mejl ima link za odjavu. Najbolje uz potvrdu prijave mejlom (double opt-in).","ZEK, ZZPL"],
  ["v3","o","Zaštita od spama i zloupotrebe","Ograničenje broja slanja, skriveno polje (honeypot), Turnstile ili hCaptcha. Ako se koristi reCAPTCHA, navedite Google u politici privatnosti.",""],
  ["v4","o","Provera unosa na serveru","Ne samo u pregledaču: dužina polja, format telefona i mejla, bez HTML-a u porukama.",""],
  ["v5","o","Chatbot jasno kaže da je AI","„Ja sam AI asistent” na početku razgovora. Ne obećava ono što firma nije potvrdila (cene, slobodni termini).","dobra praksa, EU AI Act za posetioce iz EU"],
  ["v6","o","Razgovori sa chatbotom su podaci o ličnosti","U politici privatnosti: ko ih vidi (npr. AI servis), koliko dugo se čuvaju i da se ne unose osetljivi podaci.","ZZPL"],
  ["v7","p","Potvrda posle slanja","Posetilac vidi da je forma poslata i šta sledi. Ako ide mejl, da ne završi u spamu (SPF, DKIM, DMARC).",""]
 ]},
 {id:"prodaja",t:"Online prodaja, cene i meni",p:"Samo ako sajt prodaje, prima porudžbine ili objavljuje cene.",i:[
  ["e1","o","Cene u dinarima, sa PDV-om","Konačna cena koju kupac plaća. Dostava posebno i jasno navedena.","Zakon o zaštiti potrošača"],
  ["e2","o","Pravo na odustanak od 14 dana i obrazac","Za prodaju robe na daljinu. Izuzeci (npr. brzo kvarljiva hrana, roba po meri) jasno navedeni.","Zakon o zaštiti potrošača"],
  ["e3","o","Podaci pre porudžbine","Šta se kupuje, ukupna cena, način plaćanja i dostave, rok, reklamacije. Dugme jasno kaže da porudžbina obavezuje na plaćanje.","Zakon o zaštiti potrošača"],
  ["e4","o","Postupak za reklamacije","Kontakt i rok odgovora. Prodavac vodi evidenciju reklamacija.","Zakon o zaštiti potrošača"],
  ["e5","p","Alergeni uz jela u online meniju","Za hranu koja nije upakovana, informacija o alergenima mora biti dostupna gostu; na sajtu je najpraktičnije uz svako jelo.","propisi o bezbednosti i deklarisanju hrane"],
  ["e6","o","Kartično plaćanje samo preko banke ili procesora","Sajt nikad ne vidi i ne čuva broj kartice. Logotipi kartica i 3-D Secure su uslov banke.",""]
 ]},
 {id:"bezbednost",t:"Bezbednost",p:"Tehnička strana: šta napadač prvo proba.",i:[
  ["b1","o","HTTPS svuda, http preusmerava na https","Sertifikat se sam obnavlja. Nema mešanog sadržaja (slike ili skripte preko http).",""],
  ["b2","o","Sigurnosna zaglavlja bar ocena B","HSTS, Content-Security-Policy, X-Frame-Options ili frame-ancestors, X-Content-Type-Options, Referrer-Policy, Permissions-Policy.",""],
  ["b3","o","Nema tajni u kodu na frontendu","Nema API ključeva, administratorskih ključeva baze, tokena i lozinki u JavaScript-u. Proverite pretragom izvornog koda u pregledaču.",""],
  ["b4","o","Baza zaključana pravilima","Npr. u Supabase-u RLS uključen na svakoj tabeli; anoniman posetilac vidi samo ono što mora. Proverite iz inkognito prozora.",""],
  ["b5","o","Admin panel sa dvofaktorskom prijavom","Jake lozinke, 2FA, ograničen broj pokušaja prijave.",""],
  ["b6","o","Rezervne kopije koje se mogu vratiti","Automatski backup, i bar jednom probano vraćanje.",""],
  ["b7","p","Praćenje dostupnosti i isteka","Obaveštenje kad sajt padne ili kad ističu SSL i domen.",""],
  ["b8","p","Ažurne biblioteke i dodaci","npm audit ili slično, bez napuštenih WordPress dodataka.",""]
 ]},
 {id:"prava",t:"Sadržaj i autorska prava",p:"Najčešći razlog za opomene pred tužbu.",i:[
  ["a1","o","Licence za sve slike","Svoje fotografije, kupljene ili besplatne sa jasnom licencom (Unsplash, Pexels). Bez slika sa Google pretrage.","Zakon o autorskom i srodnim pravima"],
  ["a2","o","Licence za fontove i ikone","Google Fonts i većina ikonica su slobodni; kupljeni fontovi moraju imati web licencu.",""],
  ["a3","o","Fotografije ljudi uz saglasnost","Gosti, osoblje i deca na fotografijama: pismena saglasnost ili slika na kojoj se ne prepoznaju.","ZZPL"],
  ["a4","p","AI slike i tekstovi provereni","Bez tuđih logotipa i prepoznatljivih likova. Tekst pročitan i tačan, posebno cene, radno vreme i tvrdnje.",""],
  ["a5","p","Tuđi žigovi i nazivi","Bez tuđih logotipa i naziva bez dozvole (npr. „partner” firme koja to nije).",""]
 ]},
 {id:"kvalitet",t:"Pristupačnost i kvalitet",p:"Da sajt radi za svakoga i na svakom uređaju.",i:[
  ["q1","p","Osnove pristupačnosti (WCAG)","Alt tekst na slikama, dovoljan kontrast, sve radi tastaturom, polja u formama imaju oznake. Za prodaju kupcima u EU od 2025. obavezno (European Accessibility Act).","EAA za prodaju u EU"],
  ["q2","o","Radi na telefonu","Na pravom telefonu: meni, forme, dugme za poziv, mapa.",""],
  ["q3","p","Brzina","Slike u WebP formatu i prave veličine. Lighthouse ocena performansi bar 80 na telefonu.",""],
  ["q4","p","Stranica 404 i provera linkova","Bez mrtvih linkova i praznih stranica „uskoro”.",""],
  ["q5","p","Osnovni SEO","Naslov i opis na svakoj stranici, sitemap.xml, povezan Google Business profil, schema za lokalnu firmu.",""]
 ]},
 {id:"predaja",t:"Lansiranje i predaja",p:"Poslednji korak, da kasnije nema iznenađenja.",i:[
  ["l1","o","Domen registrovan na firmu","Vlasnik domena je firma (.rs preko ovlašćenog registra), a ne agencija ili programer. Podsetnik za obnovu.",""],
  ["l2","o","Demo i test verzije sakrivene","noindex na test adresama, test nalozi i demo lozinke uklonjeni sa pravog sajta.",""],
  ["l3","o","Pristupi zapisani","Hosting, domen, mejl, baza, analitika: na čije ime su nalozi i ko ima pristup.",""],
  ["l4","p","Ugovor o održavanju","Šta je uključeno (ažuriranja, backup, praćenje), rok odziva, šta se posebno naplaćuje.",""],
  ["l5","p","Kratko uputstvo za vlasnika","Kako se menjaju meni, cene, radno vreme i slike. Kome se javiti kad nešto ne radi.",""]
 ]}
];
