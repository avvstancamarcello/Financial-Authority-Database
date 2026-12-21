(function () {
  'use strict';

  var translations = {
    it: {
      countryNav: 'Country', notice: '',
      disclaimer: '<strong>Bar-pedia</strong> - Pagina esplicativa · non è un Ordine professionale, non certifica avvocati.',
      scam: "Dopo la truffa finanziaria, la vittima viene spesso ricontattata da un sedicente avvocato che mostra l'esca del <strong>recupero dei capitali rubati</strong>. Chiede spese legali anticipate, tasse, sblocco fondi. È la truffa della truffa.",
      steps: "<strong>Prima di pagare, fai l'Effettiva Verifica in 3 passi:</strong>",
      stepA: '<strong>A - Avvocati:</strong> Chi dice di essere? Nome completo, studio, email, telefono.',
      stepM: '<strong>M - nel Mondo:</strong> In quale Paese dice di operare? Londra, Zurigo, Madrid, Dubai?',
      stepEV: "<strong>E + V - Effettiva Verifica:</strong> Cerca il suo nome nel link diretto all'Albo / Bar ufficiale di quel Paese qui sotto. Se non risulta, non esiste come avvocato in quel Paese.",
      countryIntro: 'Scegli il Paese. Verrai rimandato alla fonte ufficiale, non a una nostra certificazione.',
countryHeading: 'CERCA l\'AVVOCATO nel suo PAESE / REGISTRO UFFICIALE (BAR) e VERIFICA',
      mismatchWarning: "Se l'indirizzo email o geografico indicato dall'avvocato su Facebook, Instagram, Google o nella sua pagina web collegata a profili social, il recapito telefonico (fisso o cellulare), risultano diversi da quelli pubblicati nei Registri Ufficiali, è una truffa. Denuncia alla Polizia e alle Autorità Finanziarie del Paese per oscurare la pagina falsa sui social e su Google. Cerca e contatta le Autorità Finanziarie sull'alfabeto Grafico tramite <a href=\"https://www.amevfirenze.it\">www.amevfirenze.it</a>. Usa la <a href=\"/\">Scheda Paese AMEV</a> per denunciare.",
      countryUK: 'Regno Unito - Bar Council / Solicitors Regulation Authority', countryCH: 'Svizzera - Ordine Avvocati Cantonale',
      countryES: 'Spagna - Consejo General de la Abogacía Española', countryDE: 'Germania - Bundesrechtsanwaltskammer',
      countryIT: 'Italia - Consiglio Nazionale Forense', countryUS: 'USA - State Bar',
      notListed: "<strong>Se non risulta:</strong> non pagare anticipi.",
      aboutTitle: "Chi Siamo",
      aboutText: "AMEV è un marchio informativo di www.amevfirenze.it. Non è un'Autorità di vigilanza né un Ordine professionale e non certifica avvocati. Consulta la <a href=\"/authority/amev-equivalenza-lang-9-EU.html\">Scheda Equivalenza AMEV</a> e la <a href=\"/\">Scheda Paese AMEV</a> per denunciare. Rimanda sempre alla fonte ufficiale.",
      footer: '<a href="/">Torna alla pagina iniziale AMEV</a> | <a href="/#countries-section">Financial Authority Database - Autorità Finanziarie</a>'
    },
    en: {
      countryNav: 'Country', notice: 'Titles, navigation and page text are translated.',
      disclaimer: '<strong>Bar-pedia</strong> - Informational page · not a professional bar association and does not certify lawyers.',
      scam: 'After a financial scam, victims are often contacted by a supposed lawyer dangling the promise of <strong>recovering stolen funds</strong>. They demand advance legal fees, taxes or money to release funds. This is the scam after the scam.',
      steps: '<strong>Before paying, carry out the Effective Verification in 3 steps:</strong>',
      stepA: '<strong>A - Attorney:</strong> Who do they claim to be? Full name, firm, email and phone number.',
      stepM: '<strong>M - Worldwide:</strong> In which country do they claim to work? London, Zurich, Madrid, Dubai?',
      stepEV: '<strong>E + V - Effective Verification:</strong> Search their name using the direct link to that country\'s official bar register below. If they are not listed, they are not registered as a lawyer in that country.',
      countryIntro: 'Choose a country. You will be directed to the official source, not to a certification by us.',
countryHeading: 'SEARCH FOR THE LAWYER in their COUNTRY / OFFICIAL REGISTER (BAR) AND VERIFY',
      mismatchWarning: "If the email or street address listed by the lawyer on Facebook, Instagram, Google or on their website linked to social profiles, or the phone number (landline or mobile), differs from those published in the Official Registers, it is a scam. Report it to the Police and to the country's Financial Authorities to have the fake page removed from social media and Google. Search for and contact the Financial Authorities through the graphic alphabet at <a href=\"https://www.amevfirenze.it\">www.amevfirenze.it</a>. Use the <a href=\"/\">AMEV Country page</a> to report it.",
      countryUK: 'United Kingdom - Bar Council / Solicitors Regulation Authority', countryCH: 'Switzerland - Cantonal Bar Association',
      countryES: 'Spain - General Council of Spanish Lawyers', countryDE: 'Germany - Federal Bar Association',
      countryIT: 'Italy - National Bar Council', countryUS: 'USA - State Bar',
      notListed: "<strong>If they are not listed:</strong> do not pay in advance.",
      aboutTitle: "About Us",
      aboutText: "AMEV is an informational trademark of www.amevfirenze.it. It is not a supervisory authority or a professional bar association and does not certify lawyers. Consult the <a href=\"/authority/amev-equivalenza-lang-9-EU.html\">AMEV Equivalence page</a> and the <a href=\"/\">AMEV country page</a> to report concerns. Always refer to the official source.",
      footer: '<a href="/">Back to the AMEV home page</a> | <a href="/#countries-section">Financial Authority Database - Financial Authorities</a>'
    },
    es: {
      countryNav: 'País', notice: 'Los títulos, la navegación y el texto de la página están traducidos.',
      disclaimer: '<strong>Bar-pedia</strong> - Página informativa · no es un colegio profesional ni certifica abogados.',
      scam: 'Después de una estafa financiera, a menudo vuelven a contactar con la víctima haciéndose pasar por abogados y prometiendo la <strong>recuperación del dinero robado</strong>. Exigen honorarios anticipados, impuestos o pagos para desbloquear fondos. Es la estafa después de la estafa.',
      steps: '<strong>Antes de pagar, realiza la Verificación Efectiva en 3 pasos:</strong>',
      stepA: '<strong>A - Abogado:</strong> ¿Quién dice ser? Nombre completo, despacho, correo electrónico y teléfono.',
      stepM: '<strong>M - Mundo:</strong> ¿En qué país dice ejercer? ¿Londres, Zúrich, Madrid, Dubái?',
      stepEV: '<strong>E + V - Verificación Efectiva:</strong> Busca su nombre en el enlace directo al registro oficial de abogados del país. Si no aparece, no consta como abogado en ese país.',
      countryIntro: 'Elige un país. Serás redirigido a la fuente oficial, no a una certificación nuestra.',
countryHeading: 'BUSCA AL ABOGADO en su PAÍS / REGISTRO OFICIAL (BAR) y VERIFICA',
      mismatchWarning: "Si la dirección de correo electrónico o postal indicada por el abogado en Facebook, Instagram, Google o en su página web vinculada a perfiles sociales, o el número de teléfono (fijo o móvil), difiere de los publicados en los Registros Oficiales, es una estafa. Denúncialo a la Policía y a las Autoridades Financieras del país para retirar la página falsa de las redes sociales y Google. Busca y contacta con las Autoridades Financieras mediante el alfabeto gráfico en <a href=\"https://www.amevfirenze.it\">www.amevfirenze.it</a>. Usa la <a href=\"/\">Ficha País AMEV</a> para denunciarlo.",
      countryUK: 'Reino Unido - Bar Council / Solicitors Regulation Authority', countryCH: 'Suiza - Colegio Cantonal de Abogados',
      countryES: 'España - Consejo General de la Abogacía Española', countryDE: 'Alemania - Colegio Federal de Abogados',
      countryIT: 'Italia - Consejo Nacional Forense', countryUS: 'EE. UU. - Colegio de Abogados estatal',
      notListed: "<strong>Si no aparece:</strong> no pagues anticipos.",
      aboutTitle: "Quiénes somos",
      aboutText: "AMEV es una marca informativa de www.amevfirenze.it. No es una autoridad de supervisión ni un colegio profesional y no certifica abogados. Consulta la <a href=\"/authority/amev-equivalenza-lang-9-EU.html\">página de equivalencia AMEV</a> y la <a href=\"/\">ficha país AMEV</a> para denunciarlo. Consulta siempre la fuente oficial.",
      footer: '<a href="/">Volver a la página de inicio de AMEV</a> | <a href="/#countries-section">Financial Authority Database - Autoridades financieras</a>'
    },
    fr: {
      countryNav: 'Pays', notice: 'Les titres, la navigation et le texte de la page sont traduits.',
      disclaimer: '<strong>Bar-pedia</strong> - Page informative · ce n\'est pas un ordre professionnel et elle ne certifie pas les avocats.',
      scam: 'Après une fraude financière, la victime est souvent recontactée par un prétendu avocat qui lui promet de <strong>récupérer les capitaux volés</strong>. Il demande des honoraires, des taxes ou des frais de déblocage à l\'avance. C\'est l\'arnaque après l\'arnaque.',
      steps: '<strong>Avant de payer, effectuez la Vérification Effective en 3 étapes :</strong>',
      stepA: '<strong>A - Avocat :</strong> Qui prétend-il être ? Nom complet, cabinet, e-mail et téléphone.',
      stepM: '<strong>M - Monde :</strong> Dans quel pays dit-il exercer ? Londres, Zurich, Madrid, Dubaï ?',
      stepEV: '<strong>E + V - Vérification Effective :</strong> Recherchez son nom via le lien direct vers le registre officiel des avocats du pays. S\'il n\'y figure pas, il n\'est pas inscrit comme avocat dans ce pays.',
      countryIntro: 'Choisissez un pays. Vous serez redirigé vers la source officielle, et non vers une certification de notre part.',
countryHeading: 'CHERCHEZ l’AVOCAT dans son PAYS / REGISTRE OFFICIEL (BAR) et VÉRIFIEZ',
      mismatchWarning: "Si l’adresse électronique ou postale indiquée par l’avocat sur Facebook, Instagram, Google ou sur son site lié à des profils sociaux, ou son numéro de téléphone (fixe ou mobile), diffère de ceux publiés dans les registres officiels, il s’agit d’une escroquerie. Signalez-le à la police et aux autorités financières du pays afin de faire retirer la fausse page des réseaux sociaux et de Google. Recherchez et contactez les autorités financières via l’alphabet graphique sur <a href=\"https://www.amevfirenze.it\">www.amevfirenze.it</a>. Utilisez la <a href=\"/\">fiche pays AMEV</a> pour le signaler.",
      countryUK: 'Royaume-Uni - Bar Council / Solicitors Regulation Authority', countryCH: 'Suisse - Ordre cantonal des avocats',
      countryES: 'Espagne - Conseil général du barreau espagnol', countryDE: 'Allemagne - Barreau fédéral',
      countryIT: 'Italie - Conseil national du barreau', countryUS: 'États-Unis - Barreau de l’État',
      notListed: "<strong>S’il n’apparaît pas :</strong> ne payez pas d’avance.",
      aboutTitle: "Qui sommes-nous",
      aboutText: "AMEV est une marque informative de www.amevfirenze.it. Ce n’est ni une autorité de surveillance ni un ordre professionnel et AMEV ne certifie pas les avocats. Consultez la <a href=\"/authority/amev-equivalenza-lang-9-EU.html\">page d’équivalence AMEV</a> et la <a href=\"/\">fiche pays AMEV</a> pour signaler le cas. Référez-vous toujours à la source officielle.",
      footer: '<a href="/">Retour à la page d’accueil AMEV</a> | <a href="/#countries-section">Financial Authority Database - Autorités financières</a>'
    },
    de: {
      countryNav: 'Land', notice: 'Überschriften, Navigation und Seitentext sind übersetzt.',
      disclaimer: '<strong>Bar-pedia</strong> - Informationsseite · keine Berufskammer und keine Zertifizierung von Anwälten.',
      scam: 'Nach einem Finanzbetrug wird das Opfer oft von einem angeblichen Anwalt erneut kontaktiert, der die <strong>Rückholung gestohlener Gelder</strong> verspricht. Dafür verlangt er Vorschüsse, Steuern oder Gebühren zur Freigabe von Geldern. Das ist der Betrug nach dem Betrug.',
      steps: '<strong>Prüfen Sie vor einer Zahlung in 3 Schritten:</strong>',
      stepA: '<strong>A - Anwalt:</strong> Wer soll die Person sein? Vollständiger Name, Kanzlei, E-Mail und Telefonnummer.',
      stepM: '<strong>M - Weltweit:</strong> In welchem Land soll die Person tätig sein? London, Zürich, Madrid, Dubai?',
      stepEV: '<strong>E + V - Effektive Verifizierung:</strong> Suchen Sie den Namen über den direkten Link zum offiziellen Anwaltsregister des Landes. Ist die Person nicht aufgeführt, ist sie dort nicht als Anwalt zugelassen.',
      countryIntro: 'Wählen Sie ein Land. Sie werden zur offiziellen Quelle weitergeleitet, nicht zu einer Zertifizierung durch uns.',
countryHeading: 'SUCHEN SIE den ANWALT in seinem LAND / OFFIZIELLES REGISTER (BAR) und PRÜFEN SIE',
      mismatchWarning: "Wenn die E-Mail-Adresse oder Anschrift, die der Anwalt auf Facebook, Instagram, Google oder auf seiner mit sozialen Profilen verlinkten Webseite angibt, oder seine Telefonnummer (Festnetz oder Mobil) von den Angaben in den offiziellen Registern abweicht, handelt es sich um Betrug. Melden Sie dies der Polizei und den Finanzaufsichtsbehörden des Landes, damit die gefälschte Seite in sozialen Medien und bei Google entfernt wird. Suchen und kontaktieren Sie die Finanzaufsichtsbehörden über das grafische Alphabet auf <a href=\"https://www.amevfirenze.it\">www.amevfirenze.it</a>. Nutzen Sie die <a href=\"/\">AMEV-Länderseite</a>, um den Fall zu melden.",
      countryUK: 'Vereinigtes Königreich - Bar Council / Solicitors Regulation Authority', countryCH: 'Schweiz - Kantonaler Anwaltsverband',
      countryES: 'Spanien - Generalrat der spanischen Anwaltschaft', countryDE: 'Deutschland - Bundesrechtsanwaltskammer',
      countryIT: 'Italien - Nationaler Anwaltsrat', countryUS: 'USA - Staatliche Anwaltskammer',
      notListed: "<strong>Nicht aufgeführt?</strong> Zahlen Sie nichts im Voraus.",
      aboutTitle: "Über uns",
      aboutText: "AMEV ist eine Informationsmarke von www.amevfirenze.it. AMEV ist weder eine Aufsichtsbehörde noch eine Berufskammer und zertifiziert keine Anwälte. Nutzen Sie die <a href=\"/authority/amev-equivalenza-lang-9-EU.html\">AMEV-Äquivalenzseite</a> und die <a href=\"/\">AMEV-Länderseite</a>, um den Fall zu melden. Maßgeblich ist immer die offizielle Quelle.",
      footer: '<a href="/">Zurück zur AMEV-Startseite</a> | <a href="/#countries-section">Financial Authority Database - Finanzaufsichtsbehörden</a>'
    },
    pt: {
      countryNav: 'País', notice: 'Os títulos, a navegação e o texto da página estão traduzidos.',
      disclaimer: '<strong>Bar-pedia</strong> - Página informativa · não é uma ordem profissional nem certifica advogados.',
      scam: 'Após uma fraude financeira, a vítima é muitas vezes contactada por um suposto advogado que promete a <strong>recuperação do dinheiro roubado</strong>. São exigidos honorários antecipados, impostos ou pagamentos para desbloquear fundos. É o golpe depois do golpe.',
      steps: '<strong>Antes de pagar, faça a Verificação Efetiva em 3 passos:</strong>',
      stepA: '<strong>A - Advogado:</strong> Quem diz ser? Nome completo, escritório, e-mail e telefone.',
      stepM: '<strong>M - Mundo:</strong> Em que país diz exercer? Londres, Zurique, Madrid, Dubai?',
      stepEV: '<strong>E + V - Verificação Efetiva:</strong> Pesquise o nome através do link direto para o registo oficial de advogados do país. Se não constar, não está registado como advogado nesse país.',
      countryIntro: 'Escolha um país. Será encaminhado para a fonte oficial, não para uma certificação nossa.',
countryHeading: 'PESQUISE O ADVOGADO no seu PAÍS / REGISTO OFICIAL (BAR) e VERIFIQUE',
      mismatchWarning: "Se o endereço de e-mail ou morada indicado pelo advogado no Facebook, Instagram, Google ou na sua página web ligada a perfis sociais, ou o número de telefone (fixo ou móvel), diferirem dos publicados nos Registos Oficiais, trata-se de fraude. Denuncie à Polícia e às Autoridades Financeiras do País para remover a página falsa das redes sociais e do Google. Pesquise e contacte as Autoridades Financeiras através do alfabeto gráfico em <a href=\"https://www.amevfirenze.it\">www.amevfirenze.it</a>. Use a <a href=\"/\">Ficha País AMEV</a> para denunciar.",
      countryUK: 'Reino Unido - Bar Council / Solicitors Regulation Authority', countryCH: 'Suíça - Ordem Cantonal dos Advogados',
      countryES: 'Espanha - Conselho Geral da Advocacia Espanhola', countryDE: 'Alemanha - Ordem Federal dos Advogados',
      countryIT: 'Itália - Conselho Nacional Forense', countryUS: 'EUA - Ordem estadual dos Advogados',
      notListed: "<strong>Se não constar:</strong> não pague antecipadamente.",
      aboutTitle: "Quem Somos",
      aboutText: "AMEV é uma marca informativa de www.amevfirenze.it. Não é uma autoridade de supervisão nem uma ordem profissional e não certifica advogados. Consulte a <a href=\"/authority/amev-equivalenza-lang-9-EU.html\">página de equivalência AMEV</a> e a <a href=\"/\">ficha do país AMEV</a> para denunciar. Consulte sempre a fonte oficial.",
      footer: '<a href="/">Voltar à página inicial da AMEV</a> | <a href="/#countries-section">Financial Authority Database - Autoridades financeiras</a>'
    },
    nl: {
      countryNav: 'Land', notice: 'Koppen, navigatie en tekst van de pagina zijn vertaald.',
      disclaimer: '<strong>Bar-pedia</strong> - Informatieve pagina · geen beroepsorde en geen certificering van advocaten.',
      scam: 'Na financiële fraude wordt het slachtoffer vaak opnieuw benaderd door een zogenaamde advocaat die belooft het <strong>gestolen geld terug te halen</strong>. Er worden vooraf juridische kosten, belastingen of vrijgavekosten geëist. Dat is de oplichting na de oplichting.',
      steps: '<strong>Voer vóór betaling de Effectieve Verificatie uit in 3 stappen:</strong>',
      stepA: '<strong>A - Advocaat:</strong> Wie zegt de persoon te zijn? Volledige naam, kantoor, e-mail en telefoon.',
      stepM: '<strong>M - Wereldwijd:</strong> In welk land zegt de persoon te werken? Londen, Zürich, Madrid, Dubai?',
      stepEV: '<strong>E + V - Effectieve verificatie:</strong> Zoek de naam via de directe link naar het officiële advocatenregister van het land. Staat de persoon er niet in, dan is die daar niet als advocaat geregistreerd.',
      countryIntro: 'Kies een land. U wordt doorgestuurd naar de officiële bron, niet naar een certificering van ons.',
countryHeading: 'ZOEK DE ADVOCAAT in uw LAND / OFFICIEEL REGISTER (BALIE) en CONTROLEER',
      mismatchWarning: "Als het e-mailadres of adres dat de advocaat op Facebook, Instagram, Google of op zijn of haar website met sociale profielen vermeldt, of het telefoonnummer (vast of mobiel), afwijkt van de gegevens in de officiële registers, is dit oplichting. Meld dit bij de politie en bij de financiële autoriteiten van het land zodat de nep-pagina van sociale media en Google wordt verwijderd. Zoek en neem contact op met de financiële autoriteiten via het grafische alfabet op <a href=\"https://www.amevfirenze.it\">www.amevfirenze.it</a>. Gebruik de <a href=\"/\">AMEV-landenpagina</a> om dit te melden.",
      countryUK: 'Verenigd Koninkrijk - Bar Council / Solicitors Regulation Authority', countryCH: 'Zwitserland - Kantonnale Orde van Advocaten',
      countryES: 'Spanje - Algemene Raad van de Spaanse Advocatuur', countryDE: 'Duitsland - Federale Orde van Advocaten',
      countryIT: 'Italië - Nationale Orde van Advocaten', countryUS: 'VS - Orde van Advocaten per staat',
      notListed: "<strong>Niet vermeld?</strong> Betaal niets vooraf.",
      aboutTitle: "Over ons",
      aboutText: "AMEV is een informatief merk van www.amevfirenze.it. Het is geen toezichthouder of beroepsorde en certificeert geen advocaten. Raadpleeg de <a href=\"/authority/amev-equivalenza-lang-9-EU.html\">AMEV-equivalentiepagina</a> en de <a href=\"/\">AMEV-landenpagina</a> om dit te melden. Raadpleeg altijd de officiële bron.",
      footer: '<a href="/">Terug naar de AMEV-startpagina</a> | <a href="/#countries-section">Financial Authority Database - Financiële toezichthouders</a>'
    },
    pl: {
      countryNav: 'Kraj', notice: 'Przetłumaczono nagłówki, nawigację i tekst strony.',
      disclaimer: '<strong>Bar-pedia</strong> - Strona informacyjna · nie jest samorządem zawodowym i nie certyfikuje prawników.',
      scam: 'Po oszustwie finansowym ofiara jest często ponownie kontaktowana przez rzekomego prawnika, który obiecuje <strong>odzyskanie skradzionych środków</strong>. Żąda z góry opłat prawnych, podatków lub pieniędzy za odblokowanie środków. To oszustwo po oszustwie.',
      steps: '<strong>Przed zapłatą przeprowadź Skuteczną Weryfikację w 3 krokach:</strong>',
      stepA: '<strong>A - Adwokat:</strong> Za kogo się podaje? Imię i nazwisko, kancelaria, e-mail i telefon.',
      stepM: '<strong>M - Świat:</strong> W jakim kraju twierdzi, że działa? Londyn, Zurych, Madryt, Dubaj?',
      stepEV: '<strong>E + V - Skuteczna weryfikacja:</strong> Wyszukaj nazwisko w oficjalnym rejestrze adwokatów danego kraju, korzystając z bezpośredniego linku poniżej. Jeśli osoby tam nie ma, nie jest w tym kraju zarejestrowana jako prawnik.',
      countryIntro: 'Wybierz kraj. Zostaniesz przekierowany do oficjalnego źródła, a nie do naszej certyfikacji.',
countryHeading: 'WYSZUKAJ PRAWNIKA w jego KRAJU / OFICJALNY REJESTR (BAR) i ZWERYFIKUJ',
      mismatchWarning: "Jeżeli adres e-mail lub adres siedziby podany przez prawnika na Facebooku, Instagramie, Google lub na stronie internetowej powiązanej z profilami społecznościowymi, albo numer telefonu (stacjonarny lub komórkowy), różni się od danych opublikowanych w oficjalnych rejestrach, jest to oszustwo. Zgłoś sprawę policji i organom nadzoru finansowego danego kraju, aby usunęły fałszywą stronę z mediów społecznościowych i Google. Wyszukaj i skontaktuj się z organami nadzoru finansowego za pomocą graficznego alfabetu na stronie <a href=\"https://www.amevfirenze.it\">www.amevfirenze.it</a>. Użyj <a href=\"/\">strony kraju AMEV</a>, aby zgłosić sprawę.",
      countryUK: 'Wielka Brytania - Bar Council / Solicitors Regulation Authority', countryCH: 'Szwajcaria - Kantonalna Izba Adwokacka',
      countryES: 'Hiszpania - Generalna Rada Adwokatury Hiszpańskiej', countryDE: 'Niemcy - Federalna Izba Adwokacka',
      countryIT: 'Włochy - Krajowa Rada Adwokacka', countryUS: 'USA - Stanowa Izba Adwokacka',
      notListed: "<strong>Brak wpisu?</strong> Nie wpłacaj zaliczek.",
      aboutTitle: "O nas",
      aboutText: "AMEV jest znakiem informacyjnym www.amevfirenze.it. Nie jest organem nadzoru ani samorządem zawodowym i nie certyfikuje prawników. Sprawdź <a href=\"/authority/amev-equivalenza-lang-9-EU.html\">stronę równoważności AMEV</a> oraz <a href=\"/\">stronę kraju AMEV</a>, aby zgłosić sprawę. Zawsze korzystaj z oficjalnego źródła.",
      footer: '<a href="/">Powrót do strony głównej AMEV</a> | <a href="/#countries-section">Financial Authority Database - Organy nadzoru finansowego</a>'
    },
    ro: {
      countryNav: 'Țară', notice: 'Titlurile, navigarea și textul paginii sunt traduse.',
      disclaimer: '<strong>Bar-pedia</strong> - Pagină informativă · nu este un ordin profesional și nu certifică avocați.',
      scam: 'După o fraudă financiară, victima este adesea contactată din nou de un presupus avocat care promite <strong>recuperarea banilor furați</strong>. Acesta cere în avans onorarii, taxe sau bani pentru deblocarea fondurilor. Este escrocheria de după escrocherie.',
      steps: '<strong>Înainte de plată, efectuează Verificarea Efectivă în 3 pași:</strong>',
      stepA: '<strong>A - Avocat:</strong> Cine pretinde că este? Numele complet, cabinetul, e-mailul și telefonul.',
      stepM: '<strong>M - În lume:</strong> În ce țară spune că profesează? Londra, Zürich, Madrid, Dubai?',
      stepEV: '<strong>E + V - Verificare efectivă:</strong> Caută numele folosind linkul direct către registrul oficial al avocaților din țara respectivă. Dacă nu apare, nu este înregistrat ca avocat în acea țară.',
      countryIntro: 'Alege o țară. Vei fi redirecționat către sursa oficială, nu către o certificare din partea noastră.',
countryHeading: 'CAUTĂ AVOCATUL în ȚARA sa / REGISTRU OFICIAL (BAR) și VERIFICĂ',
      mismatchWarning: "Dacă adresa de e-mail sau adresa indicată de avocat pe Facebook, Instagram, Google sau pe pagina sa web legată de profilurile sociale, ori numărul de telefon (fix sau mobil), diferă de cele publicate în Registrul Oficial, este o înșelătorie. Raportează acest fapt Poliției și Autorităților Financiare ale țării pentru a elimina pagina falsă din rețelele sociale și din Google. Caută și contactează Autoritățile Financiare folosind alfabetul grafic de pe <a href=\"https://www.amevfirenze.it\">www.amevfirenze.it</a>. Folosește <a href=\"/\">Pagina Țării AMEV</a> pentru a raporta.",
      countryUK: 'Regatul Unit - Bar Council / Solicitors Regulation Authority', countryCH: 'Elveția - Baroul Cantonal',
      countryES: 'Spania - Consiliul General al Baroului Spaniol', countryDE: 'Germania - Baroul Federal',
      countryIT: 'Italia - Consiliul Național al Barourilor', countryUS: 'SUA - Baroul statal',
      notListed: "<strong>Dacă nu apare:</strong> nu plăti în avans.",
      aboutTitle: "Despre noi",
      aboutText: "AMEV este o marcă informativă a www.amevfirenze.it. Nu este autoritate de supraveghere sau ordin profesional și nu certifică avocați. Consultă <a href=\"/authority/amev-equivalenza-lang-9-EU.html\">pagina de echivalență AMEV</a> și <a href=\"/\">pagina de țară AMEV</a> pentru a raporta. Consultă întotdeauna sursa oficială.",
      footer: '<a href="/">Înapoi la pagina principală AMEV</a> | <a href="/#countries-section">Financial Authority Database - Autorități financiare</a>'
    }
  };

  function apply(lang) {
    var strings = translations[lang] || translations.it;
    document.querySelectorAll('[data-i18n]').forEach(function (element) {
      var value = strings[element.getAttribute('data-i18n')];
      if (value !== undefined) element.innerHTML = value;
    });
    document.querySelectorAll('[data-i18n-label]').forEach(function (element) {
      var value = strings[element.getAttribute('data-i18n-label')];
      if (value !== undefined) element.setAttribute('aria-label', value);
    });
    var notice = document.querySelector('.language-notice');
    if (notice) {
      notice.textContent = strings.notice;
      notice.hidden = !strings.notice;
    }
  }

  apply(document.documentElement.lang || 'en');
  document.querySelectorAll('.language-switcher button').forEach(function (button) {
    button.addEventListener('click', function () {
      window.setTimeout(function () { apply(document.documentElement.lang || 'en'); }, 0);
    });
  });
})();
