import type { Course } from "./types";
import { units2 } from "./sesotho2";

// Sesotho (Southern Sotho), South African orthography.
// DRAFT CONTENT: please have a first-language Sesotho speaker check it.
// Use the in-app "Something looks wrong" button to report problems.

export const sesotho: Course = {
  code: "st",
  name: "Sesotho",
  nameEn: "Sesotho",
  nameAf: "Sesotho",
  units: [
    // ───────────────────────── UNIT 1 ─────────────────────────
    {
      id: "u1",
      num: 1,
      icon: "👋",
      title: { st: "Dumela!", en: "Greetings & respect", af: "Groete & respek" },
      intro: {
        en: "In Sesotho culture a greeting is never skipped. You greet before you ask anything, and you greet adults with respect by adding ntate (sir) or mme (madam).",
        af: "In die Sesotho-kultuur word 'n groet nooit oorgeslaan nie. Jy groet voordat jy enigiets vra, en jy groet volwassenes met respek deur ntate (meneer) of mme (mevrou) by te voeg.",
      },
      items: [
        { id: "u1-dumela", st: "Dumela", en: "Hello (to one person)", af: "Hallo (vir een persoon)", say: "doo-MEH-lah" },
        { id: "u1-dumelang", st: "Dumelang", en: "Hello (to more than one person)", af: "Hallo (vir meer as een persoon)", say: "doo-meh-LAH-ng" },
        { id: "u1-ntate", st: "ntate", en: "father; sir (respectful for a man)", af: "pa; meneer (met respek vir 'n man)", say: "n-TAH-teh" },
        { id: "u1-mme", st: "mme", en: "mother; madam (respectful for a woman)", af: "ma; mevrou (met respek vir 'n vrou)", say: "m-MEH" },
        { id: "u1-okae", st: "O kae?", en: "How are you? (to one person)", af: "Hoe gaan dit met jou?", say: "oh KAH-eh", note: { en: "Literally: 'Where are you?'", af: "Letterlik: 'Waar is jy?'" } },
        { id: "u1-lekae", st: "Le kae?", en: "How are you? (to many, or with respect)", af: "Hoe gaan dit met julle / u?", say: "leh KAH-eh" },
        { id: "u1-keteng", st: "Ke teng", en: "I'm fine", af: "Dit gaan goed met my", say: "keh TEHNG", note: { en: "Literally: 'I am here / present'", af: "Letterlik: 'Ek is hier / teenwoordig'" } },
        { id: "u1-reteng", st: "Re teng", en: "We're fine", af: "Dit gaan goed met ons", say: "reh TEHNG" },
        { id: "u1-lewena", st: "Le wena o kae?", en: "And how are you?", af: "En hoe gaan dit met jou?", say: "leh WEH-nah oh KAH-eh" },
        { id: "u1-kealeboha", st: "Ke a leboha", en: "Thank you", af: "Dankie", say: "keh ah leh-BOH-hah" },
        { id: "u1-kekopa", st: "Ke kopa", en: "Please (literally: I ask)", af: "Asseblief (letterlik: ek vra)", say: "keh KOH-pah" },
        { id: "u1-e", st: "E", en: "Yes", af: "Ja", say: "eh" },
        { id: "u1-tjhe", st: "Tjhe", en: "No", af: "Nee", say: "CHHEH" },
        { id: "u1-lebitso", st: "Lebitso la ka ke ...", en: "My name is ...", af: "My naam is ...", say: "leh-BEE-tsoh lah kah keh", noType: true },
        { id: "u1-lebitsohao", st: "Lebitso la hao ke mang?", en: "What is your name?", af: "Wat is jou naam?", say: "leh-BEE-tsoh lah HAH-oh keh MAHNG" },
        { id: "u1-thabela", st: "Ke thabela ho o tseba", en: "Pleased to meet you", af: "Aangename kennis", say: "keh tah-BEH-lah hoh oh TSEH-bah" },
        { id: "u1-ithuta", st: "Ke ithuta Sesotho", en: "I'm learning Sesotho", af: "Ek leer Sesotho", say: "keh ee-TOO-tah seh-SOO-too" },
        { id: "u1-butle", st: "Bua butle, ke kopa", en: "Please speak slowly", af: "Praat stadig, asseblief", say: "BOO-ah BOO-tleh, keh KOH-pah" },
        { id: "u1-utlwisise", st: "Ha ke utlwisise", en: "I don't understand", af: "Ek verstaan nie", say: "hah keh oo-tlwee-SEE-seh" },
        { id: "u1-sala", st: "Sala hantle", en: "Goodbye (said by the one leaving)", af: "Totsiens (gesê deur die een wat loop)", say: "SAH-lah HAHN-tleh", note: { en: "Literally: 'Stay well'", af: "Letterlik: 'Bly goed'" } },
        { id: "u1-tsamaya", st: "Tsamaya hantle", en: "Goodbye (said to the one leaving)", af: "Totsiens (vir die een wat loop)", say: "tsah-MAH-yah HAHN-tleh", note: { en: "Literally: 'Go well'", af: "Letterlik: 'Gaan goed'" } },
        { id: "u1-kgotso", st: "Kgotso", en: "Peace (a warm greeting)", af: "Vrede ('n warm groet)", say: "KHOH-tsoh" },
      ],
      grammar: [
        {
          title: { en: "O (you, one) and Le (you, many / respect)", af: "O (jy, een) en Le (julle / u)" },
          body: {
            en: "Sesotho has two words for 'you'. O is for one person you know well. Le is for more than one person, and it is also the polite way to speak to an elder, just like 'u' in Afrikaans. Greetings follow the same idea: Dumela to one person, Dumelang to a group.",
            af: "Sesotho het twee woorde vir 'jy'. O is vir een persoon wat jy goed ken. Le is vir meer as een persoon, en dis ook die beleefde manier om met 'n ouer persoon te praat, net soos 'u' in Afrikaans. Groete werk dieselfde: Dumela vir een persoon, Dumelang vir 'n groep.",
          },
          examples: [
            { st: "O kae?", en: "How are you? (one friend)", af: "Hoe gaan dit met jou?" },
            { st: "Le kae, ntate?", en: "How are you, sir?", af: "Hoe gaan dit met u, meneer?" },
          ],
        },
        {
          title: { en: "Sounds: kg, tj and d / l", af: "Klanke: kg, tj en d / l" },
          body: {
            en: "kg sounds like a k followed by the Afrikaans 'g' in 'goed' (Kgotso). tj sounds like 'ch' with a puff of air (Tjhe). In Sesotho, d and l are really one sound: it is written d before i and u, and l everywhere else. That is why South Africa writes Dumela but Lesotho writes Lumela.",
            af: "kg klink soos 'n k gevolg deur die Afrikaanse 'g' in 'goed' (Kgotso). tj klink soos 'tj' in 'tjek' met 'n bietjie lug (Tjhe). In Sesotho is d en l eintlik een klank: dit word d geskryf voor i en u, en l oral anders. Daarom skryf Suid-Afrika Dumela, maar Lesotho skryf Lumela.",
          },
        },
        {
          title: { en: "Stress and tone", af: "Klem en toon" },
          body: {
            en: "Stress usually falls on the second-last syllable: du-ME-la. Sesotho is also a tonal language (pitch can change meaning), but tone is not written down. Listening to real speakers is the best way to learn it.",
            af: "Die klem val gewoonlik op die voorlaaste lettergreep: du-ME-la. Sesotho is ook 'n toontaal (toonhoogte kan betekenis verander), maar toon word nie geskryf nie. Om na regte sprekers te luister is die beste manier om dit te leer.",
          },
        },
      ],
      dialogue: {
        title: { en: "Meeting someone", af: "Iemand ontmoet" },
        lines: [
          { who: "Thabo", st: "Dumela mme!", en: "Hello madam!", af: "Hallo mevrou!" },
          { who: "Mme Dineo", st: "Dumela ntate. O kae?", en: "Hello sir. How are you?", af: "Hallo meneer. Hoe gaan dit?" },
          { who: "Thabo", st: "Ke teng, ke a leboha. Le wena o kae?", en: "I'm fine, thank you. And how are you?", af: "Goed dankie. En hoe gaan dit met jou?" },
          { who: "Mme Dineo", st: "Ke teng. Lebitso la hao ke mang?", en: "I'm fine. What is your name?", af: "Goed. Wat is jou naam?" },
          { who: "Thabo", st: "Lebitso la ka ke Thabo.", en: "My name is Thabo.", af: "My naam is Thabo." },
          { who: "Mme Dineo", st: "Ke thabela ho o tseba, Thabo.", en: "Pleased to meet you, Thabo.", af: "Aangename kennis, Thabo." },
          { who: "Thabo", st: "Ke a leboha. Sala hantle, mme!", en: "Thank you. Goodbye, madam!", af: "Dankie. Totsiens, mevrou!" },
          { who: "Mme Dineo", st: "Tsamaya hantle!", en: "Go well!", af: "Mooi loop!" },
        ],
      },
      sentences: [
        { st: "Ke ithuta Sesotho", en: "I'm learning Sesotho", af: "Ek leer Sesotho" },
        { st: "Lebitso la ka ke Thabo", en: "My name is Thabo", af: "My naam is Thabo" },
        { st: "Bua butle ke kopa", en: "Please speak slowly", af: "Praat stadig, asseblief" },
        { st: "Le wena o kae", en: "And how are you?", af: "En hoe gaan dit met jou?" },
      ],
    },

    // ───────────────────────── UNIT 2 ─────────────────────────
    {
      id: "u2",
      num: 2,
      icon: "👨‍👩‍👧",
      title: { st: "Lelapa", en: "Family", af: "Familie" },
      intro: {
        en: "Family words are also respect words. People often call an older man ntate, a young man abuti and a young woman ausi, even if they are not related.",
        af: "Familiewoorde is ook respekwoorde. Mense noem dikwels 'n ouer man ntate, 'n jong man abuti en 'n jong vrou ausi, selfs al is hulle nie familie nie.",
      },
      items: [
        { id: "u2-lelapa", st: "lelapa", en: "family; home", af: "gesin; huis", say: "leh-LAH-pah" },
        { id: "u2-ntatemoholo", st: "ntatemoholo", en: "grandfather", af: "oupa", say: "n-tah-teh-moh-HOH-loh" },
        { id: "u2-nkgono", st: "nkgono", en: "grandmother", af: "ouma", say: "n-KHOH-noh" },
        { id: "u2-ngwana", st: "ngwana", en: "child", af: "kind", say: "NGWAH-nah" },
        { id: "u2-bana", st: "bana", en: "children", af: "kinders", say: "BAH-nah" },
        { id: "u2-moshanyana", st: "moshanyana", en: "boy", af: "seun", say: "moh-shah-NYAH-nah" },
        { id: "u2-ngwanana", st: "ngwanana", en: "girl", af: "meisie", say: "ngwah-NAH-nah" },
        { id: "u2-abuti", st: "abuti", en: "brother; young man", af: "broer; jong man", say: "ah-BOO-tee" },
        { id: "u2-ausi", st: "ausi", en: "sister; young woman", af: "suster; jong vrou", say: "ah-OO-see" },
        { id: "u2-monna", st: "monna", en: "man; husband", af: "man; eggenoot", say: "MOHN-nah" },
        { id: "u2-mosadi", st: "mosadi", en: "woman; wife", af: "vrou; eggenote", say: "moh-SAH-dee" },
        { id: "u2-motho", st: "motho", en: "person", af: "persoon", say: "MOH-toh" },
        { id: "u2-batho", st: "batho", en: "people", af: "mense", say: "BAH-toh" },
        { id: "u2-motswalle", st: "motswalle", en: "friend", af: "vriend", say: "moh-TSWAHL-leh" },
        { id: "u2-enwamme", st: "Enwa ke mme wa ka", en: "This is my mother", af: "Dit is my ma", say: "EH-nwah keh m-MEH wah kah" },
        { id: "u2-enwantate", st: "Enwa ke ntate wa ka", en: "This is my father", af: "Dit is my pa", say: "EH-nwah keh n-TAH-teh wah kah" },
        { id: "u2-banabaka", st: "bana ba ka", en: "my children", af: "my kinders", say: "BAH-nah bah kah" },
        { id: "u2-kenale", st: "Ke na le bana ba babedi", en: "I have two children", af: "Ek het twee kinders", say: "keh nah leh BAH-nah bah bah-BEH-dee" },
        { id: "u2-dula", st: "Ke dula Johannesburg", en: "I live in Johannesburg", af: "Ek woon in Johannesburg", say: "keh DOO-lah" },
      ],
      grammar: [
        {
          title: { en: "Noun classes: mo- (one person), ba- (people)", af: "Naamwoordklasse: mo- (een persoon), ba- (mense)" },
          body: {
            en: "Sesotho nouns belong to classes, shown by the start of the word. Many words for people start with mo- in the singular and ba- in the plural. A few are irregular, like ngwana → bana.",
            af: "Sesotho-naamwoorde behoort aan klasse, wat jy aan die begin van die woord sien. Baie woorde vir mense begin met mo- in die enkelvoud en ba- in die meervoud. 'n Paar is onreëlmatig, soos ngwana → bana.",
          },
          examples: [
            { st: "motho → batho", en: "person → people", af: "persoon → mense" },
            { st: "mosadi → basadi", en: "woman → women", af: "vrou → vroue" },
            { st: "monna → banna", en: "man → men", af: "man → mans" },
          ],
        },
        {
          title: { en: "'My' agrees with the noun", af: "'My' pas by die naamwoord" },
          body: {
            en: "'My' is ka, but the small word before it changes to match the noun: wa ka for one person (mme wa ka), ba ka for people (bana ba ka). This matching is called concord, and it is the key to all Sotho languages.",
            af: "'My' is ka, maar die woordjie daarvoor verander om by die naamwoord te pas: wa ka vir een persoon (mme wa ka), ba ka vir mense (bana ba ka). Hierdie ooreenstemming word konkordansie genoem, en dis die sleutel tot al die Sotho-tale.",
          },
          examples: [
            { st: "ntate wa ka", en: "my father", af: "my pa" },
            { st: "bana ba ka", en: "my children", af: "my kinders" },
          ],
        },
        {
          title: { en: "Ke na le = I have", af: "Ke na le = Ek het" },
          body: {
            en: "There is no separate verb 'to have'. You say 'I am with': Ke na le. The word le also means 'and'.",
            af: "Daar is nie 'n aparte werkwoord vir 'hê' nie. Jy sê 'ek is met': Ke na le. Die woord le beteken ook 'en'.",
          },
        },
      ],
      dialogue: {
        title: { en: "Family photo", af: "Familiefoto" },
        lines: [
          { who: "Lerato", st: "Enwa ke mang?", en: "Who is this?", af: "Wie is dit?" },
          { who: "Danika", st: "Enwa ke mme wa ka.", en: "This is my mother.", af: "Dit is my ma." },
          { who: "Lerato", st: "O na le bana?", en: "Do you have children?", af: "Het jy kinders?" },
          { who: "Danika", st: "E, ke na le bana ba babedi: moshanyana le ngwanana.", en: "Yes, I have two children: a boy and a girl.", af: "Ja, ek het twee kinders: 'n seun en 'n meisie." },
          { who: "Lerato", st: "Ho monate!", en: "That's lovely!", af: "Dis lekker!" },
        ],
      },
      sentences: [
        { st: "Enwa ke mme wa ka", en: "This is my mother", af: "Dit is my ma" },
        { st: "Ke na le bana ba babedi", en: "I have two children", af: "Ek het twee kinders" },
        { st: "Ke dula Johannesburg", en: "I live in Johannesburg", af: "Ek woon in Johannesburg" },
      ],
    },

    // ───────────────────────── UNIT 3 ─────────────────────────
    {
      id: "u3",
      num: 3,
      icon: "🔢",
      title: { st: "Dinomoro le nako", en: "Numbers, money & time", af: "Getalle, geld & tyd" },
      intro: {
        en: "Learn to count to ten, name the days of the week, and ask how much something costs. In everyday Johannesburg life many people say prices and clock times in English, and that is completely normal.",
        af: "Leer om tot tien te tel, die dae van die week te noem en te vra hoeveel iets kos. In die alledaagse lewe in Johannesburg sê baie mense pryse en tye in Engels, en dis heeltemal normaal.",
      },
      items: [
        { id: "u3-1", st: "nngwe", en: "one", af: "een", say: "NG-weh" },
        { id: "u3-2", st: "pedi", en: "two", af: "twee", say: "PEH-dee" },
        { id: "u3-3", st: "tharo", en: "three", af: "drie", say: "TAH-roh" },
        { id: "u3-4", st: "nne", en: "four", af: "vier", say: "N-neh" },
        { id: "u3-5", st: "hlano", en: "five", af: "vyf", say: "HLAH-noh (hl: see tip)" },
        { id: "u3-6", st: "tshelela", en: "six", af: "ses", say: "tsheh-LEH-lah" },
        { id: "u3-7", st: "supa", en: "seven", af: "sewe", say: "SOO-pah" },
        { id: "u3-8", st: "robedi", en: "eight", af: "agt", say: "roh-BEH-dee" },
        { id: "u3-9", st: "robong", en: "nine", af: "nege", say: "roh-BOHNG" },
        { id: "u3-10", st: "leshome", en: "ten", af: "tien", say: "leh-SHOH-meh" },
        { id: "u3-mantaha", st: "Mantaha", en: "Monday", af: "Maandag", say: "mahn-TAH-hah" },
        { id: "u3-labobedi", st: "Labobedi", en: "Tuesday", af: "Dinsdag", say: "lah-boh-BEH-dee" },
        { id: "u3-laboraro", st: "Laboraro", en: "Wednesday", af: "Woensdag", say: "lah-boh-RAH-roh" },
        { id: "u3-labone", st: "Labone", en: "Thursday", af: "Donderdag", say: "lah-BOH-neh" },
        { id: "u3-labohlano", st: "Labohlano", en: "Friday", af: "Vrydag", say: "lah-boh-HLAH-noh" },
        { id: "u3-moqebelo", st: "Moqebelo", en: "Saturday", af: "Saterdag", say: "moh-!eh-BEH-loh (q is a click)" },
        { id: "u3-sontaha", st: "Sontaha", en: "Sunday", af: "Sondag", say: "sohn-TAH-hah" },
        { id: "u3-kajeno", st: "kajeno", en: "today", af: "vandag", say: "kah-JEH-noh" },
        { id: "u3-hosane", st: "hosane", en: "tomorrow", af: "môre", say: "hoh-SAH-neh" },
        { id: "u3-maobane", st: "maobane", en: "yesterday", af: "gister", say: "mah-oh-BAH-neh" },
        { id: "u3-hoseng", st: "hoseng", en: "in the morning", af: "in die oggend", say: "hoh-SEHNG" },
        { id: "u3-mantsiboya", st: "mantsiboya", en: "in the evening", af: "in die aand", say: "mahn-tsee-BOH-yah" },
        { id: "u3-tjhelete", st: "tjhelete", en: "money", af: "geld", say: "chheh-LEH-teh" },
        { id: "u3-bokae", st: "Ke bokae?", en: "How much is it?", af: "Hoeveel kos dit?", say: "keh boh-KAH-eh" },
      ],
      grammar: [
        {
          title: { en: "A trick for the days", af: "'n Truuk vir die dae" },
          body: {
            en: "Tuesday to Friday are simply 'day two' to 'day five', counted from Monday. Labobedi has pedi (two) in it, Laboraro has tharo (three), Labone has nne (four) and Labohlano has hlano (five).",
            af: "Dinsdag tot Vrydag is eenvoudig 'dag twee' tot 'dag vyf', getel vanaf Maandag. Labobedi het pedi (twee) daarin, Laboraro het tharo (drie), Labone het nne (vier) en Labohlano het hlano (vyf).",
          },
        },
        {
          title: { en: "Numbers change to match", af: "Getalle verander om te pas" },
          body: {
            en: "When a number describes a noun it takes a concord, just like 'my' did. Two children is bana ba babedi, not bana pedi. For now, learn the counting forms; you will meet the matching forms in sentences.",
            af: "Wanneer 'n getal 'n naamwoord beskryf, kry dit 'n konkord, net soos 'my'. Twee kinders is bana ba babedi, nie bana pedi nie. Leer nou eers die telvorms; jy sal die passende vorms in sinne raakloop.",
          },
          examples: [{ st: "bana ba babedi", en: "two children", af: "twee kinders" }],
        },
        {
          title: { en: "The sounds hl, tl and q", af: "Die klanke hl, tl en q" },
          body: {
            en: "hl: put your tongue where you would say 'l' and blow air out past the sides, without using your voice (hlano). tl: say t and release it into that same airy l (butle). q is a click made by pulling the tongue down from the roof of the mouth, like the sound of a cork popping (Moqebelo).",
            af: "hl: sit jou tong waar jy 'l' sou sê en blaas lug by die kante uit, sonder om jou stem te gebruik (hlano). tl: sê t en laat dit los in daardie lugtige l (butle). q is 'n klik wat jy maak deur die tong van die verhemelte af te trek, soos 'n prop wat uitspring (Moqebelo).",
          },
        },
      ],
      dialogue: {
        title: { en: "At the market", af: "By die mark" },
        lines: [
          { who: "Danika", st: "Dumela mme. Bohobe ke bokae?", en: "Hello madam. How much is the bread?", af: "Hallo mevrou. Hoeveel kos die brood?" },
          { who: "Mme Palesa", st: "Ke R18, ausi.", en: "It's R18, sister.", af: "Dis R18, suster." },
          { who: "Danika", st: "Ke kopa bohobe le lebese.", en: "Bread and milk, please.", af: "Brood en melk, asseblief." },
          { who: "Mme Palesa", st: "Ke R40 kaofela.", en: "It's R40 altogether.", af: "Dis altesaam R40." },
          { who: "Danika", st: "Ke a leboha, mme. Sala hantle!", en: "Thank you, madam. Goodbye!", af: "Dankie, mevrou. Totsiens!" },
        ],
      },
      sentences: [
        { st: "Ke bokae", en: "How much is it?", af: "Hoeveel kos dit?" },
        { st: "Ke kopa bohobe le lebese", en: "Bread and milk, please", af: "Brood en melk, asseblief" },
      ],
    },

    // ───────────────────────── UNIT 4 ─────────────────────────
    {
      id: "u4",
      num: 4,
      icon: "🚕",
      title: { st: "Lebenkeleng le tekesing", en: "Shops, taxis & directions", af: "Winkels, taxi's & rigtings" },
      intro: {
        en: "Phrases for getting around: asking where something is, buying things, and getting off a minibus taxi.",
        af: "Frases om rond te kom: vra waar iets is, dinge koop, en uit 'n minibustaxi klim.",
      },
      items: [
        { id: "u4-lebenkele", st: "lebenkele", en: "shop", af: "winkel", say: "leh-behn-KEH-leh" },
        { id: "u4-batla", st: "Ke batla ...", en: "I want ... / I'm looking for ...", af: "Ek wil hê ... / Ek soek ...", say: "keh BAH-tlah", noType: true },
        { id: "u4-reka", st: "Ke batla ho reka bohobe", en: "I want to buy bread", af: "Ek wil brood koop", say: "keh BAH-tlah hoh REH-kah boh-HOH-beh" },
        { id: "u4-bohobe", st: "bohobe", en: "bread", af: "brood", say: "boh-HOH-beh" },
        { id: "u4-lebese", st: "lebese", en: "milk", af: "melk", say: "leh-BEH-seh" },
        { id: "u4-metsi", st: "metsi", en: "water", af: "water", say: "MEH-tsee" },
        { id: "u4-lekae", st: "Lebenkele le kae?", en: "Where is the shop?", af: "Waar is die winkel?", say: "leh-behn-KEH-leh leh KAH-eh" },
        { id: "u4-tekesi", st: "tekesi", en: "taxi", af: "taxi", say: "teh-KEH-see" },
        { id: "u4-theoha", st: "Ke tla theoha mona", en: "I'll get off here", af: "Ek klim hier af", say: "keh tlah teh-OH-hah MOH-nah" },
        { id: "u4-mona", st: "mona", en: "here", af: "hier", say: "MOH-nah" },
        { id: "u4-mane", st: "mane", en: "over there", af: "daar", say: "MAH-neh" },
        { id: "u4-haufi", st: "haufi", en: "near", af: "naby", say: "hah-OO-fee" },
        { id: "u4-hole", st: "hole", en: "far", af: "ver", say: "HOH-leh" },
        { id: "u4-letona", st: "ka ho le letona", en: "on the right", af: "aan die regterkant", say: "kah hoh leh leh-TOH-nah" },
        { id: "u4-letshehadi", st: "ka ho le letshehadi", en: "on the left", af: "aan die linkerkant", say: "kah hoh leh leh-tsheh-HAH-dee" },
        { id: "u4-pele", st: "Tsamaya pele", en: "Go straight ahead", af: "Gaan reguit vorentoe", say: "tsah-MAH-yah PEH-leh" },
        { id: "u4-utlwisisa", st: "Ke a utlwisisa", en: "I understand", af: "Ek verstaan", say: "keh ah oo-tlwee-SEE-sah" },
      ],
      grammar: [
        {
          title: { en: "Ke batla + noun, or + ho + verb", af: "Ke batla + naamwoord, of + ho + werkwoord" },
          body: {
            en: "Ke batla metsi = I want water. To want to DO something, add ho (to) before the verb: Ke batla ho reka = I want to buy.",
            af: "Ke batla metsi = Ek wil water hê. Om iets te wil DOEN, sit ho (om te) voor die werkwoord: Ke batla ho reka = Ek wil koop.",
          },
        },
        {
          title: { en: "Saying 'not': Ha ... -e", af: "'Nie' sê: Ha ... -e" },
          body: {
            en: "To make a present-tense sentence negative, put Ha in front and change the last -a of the verb to -e. Ke batla → Ha ke batle (I don't want). Ke utlwisisa → Ha ke utlwisise (I don't understand).",
            af: "Om 'n sin in die teenwoordige tyd negatief te maak, sit Ha voor en verander die laaste -a van die werkwoord na -e. Ke batla → Ha ke batle (Ek wil nie). Ke utlwisisa → Ha ke utlwisise (Ek verstaan nie).",
          },
          examples: [
            { st: "Ha ke batle", en: "I don't want (it)", af: "Ek wil nie" },
            { st: "Ha ke utlwisise", en: "I don't understand", af: "Ek verstaan nie" },
          ],
        },
        {
          title: { en: "'Where is ...?' matches the noun", af: "'Waar is ...?' pas by die naamwoord" },
          body: {
            en: "kae means 'where'. The small word before it matches the noun's class: Lebenkele le kae? (shop), Tekesi e kae? (taxi), Ntate o kae? (father).",
            af: "kae beteken 'waar'. Die woordjie daarvoor pas by die naamwoord se klas: Lebenkele le kae? (winkel), Tekesi e kae? (taxi), Ntate o kae? (pa).",
          },
        },
      ],
      dialogue: {
        title: { en: "In the taxi", af: "In die taxi" },
        lines: [
          { who: "Danika", st: "Dumelang! Tekesi ena e ya Soweto?", en: "Hello everyone! Does this taxi go to Soweto?", af: "Hallo almal! Gaan hierdie taxi Soweto toe?" },
          { who: "Driver", st: "E, e ya Soweto.", en: "Yes, it goes to Soweto.", af: "Ja, dit gaan Soweto toe." },
          { who: "Danika", st: "Ke bokae?", en: "How much is it?", af: "Hoeveel kos dit?" },
          { who: "Driver", st: "Ke R20.", en: "It's R20.", af: "Dis R20." },
          { who: "Danika", st: "Ke tla theoha mona, ke kopa!", en: "I'll get off here, please!", af: "Ek klim hier af, asseblief!" },
          { who: "Driver", st: "Ho lokile.", en: "OK.", af: "Goed." },
        ],
      },
      sentences: [
        { st: "Ke batla ho reka bohobe", en: "I want to buy bread", af: "Ek wil brood koop" },
        { st: "Ke tla theoha mona", en: "I'll get off here", af: "Ek klim hier af" },
        { st: "Lebenkele le kae", en: "Where is the shop?", af: "Waar is die winkel?" },
      ],
    },

    // ───────────────────────── UNIT 5 ─────────────────────────
    {
      id: "u5",
      num: 5,
      icon: "🍲",
      title: { st: "Lapeng", en: "Home, food & daily life", af: "Huis, kos & daaglikse lewe" },
      intro: {
        en: "Talk about food, what you are doing, and your daily routine.",
        af: "Praat oor kos, wat jy doen, en jou daaglikse roetine.",
      },
      items: [
        { id: "u5-ntlo", st: "ntlo", en: "house", af: "huis", say: "n-TLOH" },
        { id: "u5-lapeng", st: "lapeng", en: "at home", af: "by die huis", say: "lah-PEHNG" },
        { id: "u5-dijo", st: "dijo", en: "food", af: "kos", say: "DEE-joh" },
        { id: "u5-papa", st: "papa", en: "pap (maize porridge)", af: "pap (mieliepap)", say: "PAH-pah" },
        { id: "u5-nama", st: "nama", en: "meat", af: "vleis", say: "NAH-mah" },
        { id: "u5-meroho", st: "meroho", en: "vegetables; greens", af: "groente", say: "meh-ROH-hoh" },
        { id: "u5-tee", st: "tee", en: "tea", af: "tee", say: "TEH-eh" },
        { id: "u5-ja", st: "ho ja", en: "to eat", af: "om te eet", say: "hoh JAH" },
        { id: "u5-nwa", st: "ho nwa", en: "to drink", af: "om te drink", say: "hoh NWAH" },
        { id: "u5-pheha", st: "ho pheha", en: "to cook", af: "om te kook", say: "hoh PHEH-hah" },
        { id: "u5-robala", st: "ho robala", en: "to sleep", af: "om te slaap", say: "hoh roh-BAH-lah" },
        { id: "u5-sebetsa", st: "ho sebetsa", en: "to work", af: "om te werk", say: "hoh seh-BEH-tsah" },
        { id: "u5-lapile", st: "Ke lapile", en: "I'm hungry", af: "Ek is honger", say: "keh lah-PEE-leh" },
        { id: "u5-nyorilwe", st: "Ke nyorilwe", en: "I'm thirsty", af: "Ek is dors", say: "keh nyoh-REE-lweh" },
        { id: "u5-keaja", st: "Ke a ja", en: "I'm eating", af: "Ek eet", say: "keh ah JAH" },
        { id: "u5-reja", st: "Re ja papa le nama", en: "We're eating pap and meat", af: "Ons eet pap en vleis", say: "reh JAH PAH-pah leh NAH-mah" },
        { id: "u5-tsoha", st: "Ke tsoha hoseng", en: "I wake up in the morning", af: "Ek word soggens wakker", say: "keh TSOH-hah hoh-SEHNG" },
        { id: "u5-mosebetsing", st: "Ke ya mosebetsing", en: "I'm going to work", af: "Ek gaan werk toe", say: "keh yah moh-seh-beh-TSEENG" },
        { id: "u5-dula", st: "Dula fatshe", en: "Sit down", af: "Sit", say: "DOO-lah FAH-tsheh" },
      ],
      grammar: [
        {
          title: { en: "Ke a ja or Ke ja papa?", af: "Ke a ja of Ke ja papa?" },
          body: {
            en: "In the present tense, add a after ke when nothing follows the verb: Ke a ja (I'm eating). When something follows, the a drops out: Ke ja papa (I'm eating pap).",
            af: "In die teenwoordige tyd voeg jy a na ke by wanneer niks na die werkwoord kom nie: Ke a ja (Ek eet). Wanneer iets volg, val die a weg: Ke ja papa (Ek eet pap).",
          },
          examples: [
            { st: "Ke a pheha", en: "I'm cooking", af: "Ek kook" },
            { st: "Ke pheha nama", en: "I'm cooking meat", af: "Ek kook vleis" },
          ],
        },
        {
          title: { en: "-ng means 'at / to / in'", af: "-ng beteken 'by / na / in'" },
          body: {
            en: "Add -ng to the end of a place word to say 'at' or 'to' it. Sometimes the last vowel changes too: lapa → lapeng (at home), mosebetsi → mosebetsing (at work), lebenkele → lebenkeleng (at the shop).",
            af: "Voeg -ng aan die einde van 'n plekwoord by om 'by' of 'na' te sê. Soms verander die laaste klinker ook: lapa → lapeng (by die huis), mosebetsi → mosebetsing (by die werk), lebenkele → lebenkeleng (by die winkel).",
          },
        },
        {
          title: { en: "Verbs start with ho", af: "Werkwoorde begin met ho" },
          body: {
            en: "The basic form of a verb has ho in front, like 'to' in English or 'om te' in Afrikaans: ho ja (to eat), ho nwa (to drink). Drop ho when you use the verb in a sentence: Ke a nwa.",
            af: "Die basiese vorm van 'n werkwoord het ho voor, soos 'om te' in Afrikaans: ho ja (om te eet), ho nwa (om te drink). Los ho weg wanneer jy die werkwoord in 'n sin gebruik: Ke a nwa.",
          },
        },
      ],
      dialogue: {
        title: { en: "In the kitchen", af: "In die kombuis" },
        lines: [
          { who: "Thato", st: "O etsang, mme?", en: "What are you doing, mom?", af: "Wat maak ma?" },
          { who: "Mme", st: "Ke a pheha.", en: "I'm cooking.", af: "Ek kook." },
          { who: "Thato", st: "O pheha eng?", en: "What are you cooking?", af: "Wat kook ma?" },
          { who: "Mme", st: "Ke pheha papa le nama.", en: "I'm cooking pap and meat.", af: "Ek kook pap en vleis." },
          { who: "Thato", st: "Ke lapile!", en: "I'm hungry!", af: "Ek is honger!" },
          { who: "Mme", st: "Dula fatshe, re tla ja.", en: "Sit down, we're going to eat.", af: "Sit, ons gaan eet." },
        ],
      },
      sentences: [
        { st: "Re ja papa le nama", en: "We're eating pap and meat", af: "Ons eet pap en vleis" },
        { st: "Ke ya mosebetsing", en: "I'm going to work", af: "Ek gaan werk toe" },
        { st: "Ke tsoha hoseng", en: "I wake up in the morning", af: "Ek word soggens wakker" },
      ],
    },

    // ───────────────────────── UNIT 6 ─────────────────────────
    {
      id: "u6",
      num: 6,
      icon: "💬",
      title: { st: "Maikutlo le puisano", en: "Feelings & conversation", af: "Gevoelens & gesprekke" },
      intro: {
        en: "Say how you feel, ask simple questions, and keep a short conversation going.",
        af: "Sê hoe jy voel, vra eenvoudige vrae, en hou 'n kort gesprek aan die gang.",
      },
      items: [
        { id: "u6-thabile", st: "Ke thabile", en: "I'm happy", af: "Ek is bly", say: "keh tah-BEE-leh" },
        { id: "u6-kgathetse", st: "Ke kgathetse", en: "I'm tired", af: "Ek is moeg", say: "keh khah-TEH-tseh" },
        { id: "u6-haholo", st: "haholo", en: "very; a lot", af: "baie", say: "hah-HOH-loh" },
        { id: "u6-lebohaholo", st: "Ke a leboha haholo", en: "Thank you very much", af: "Baie dankie", say: "keh ah leh-BOH-hah hah-HOH-loh" },
        { id: "u6-lokile", st: "Ho lokile", en: "It's fine; OK", af: "Dis reg; goed", say: "hoh loh-KEE-leh" },
        { id: "u6-taba", st: "Ha ho na taba", en: "No problem; never mind", af: "Geen probleem nie; toemaar", say: "hah hoh nah TAH-bah" },
        { id: "u6-monate", st: "Ho monate", en: "It's nice; lovely", af: "Dis lekker", say: "hoh moh-NAH-teh" },
        { id: "u6-tswakae", st: "O tswa kae?", en: "Where are you from?", af: "Waar kom jy vandaan?", say: "oh TSWAH KAH-eh" },
        { id: "u6-tswagauteng", st: "Ke tswa Gauteng", en: "I'm from Gauteng", af: "Ek kom van Gauteng", say: "keh TSWAH khah-OO-tehng" },
        { id: "u6-etsang", st: "O etsang?", en: "What are you doing?", af: "Wat doen jy?", say: "oh eh-TSAHNG" },
        { id: "u6-sebetsa", st: "Ke a sebetsa", en: "I'm working", af: "Ek werk", say: "keh ah seh-BEH-tsah" },
        { id: "u6-rata", st: "Ke a o rata", en: "I love you", af: "Ek is lief vir jou", say: "keh ah oh RAH-tah" },
        { id: "u6-robala", st: "Robala hantle", en: "Sleep well", af: "Slaap lekker", say: "roh-BAH-lah HAHN-tleh" },
        { id: "u6-modimo", st: "Modimo a o hlohonolofatse", en: "God bless you", af: "Mag God jou seën", say: "moh-DEE-moh ah oh hloh-hoh-noh-loh-FAH-tseh" },
      ],
      grammar: [
        {
          title: { en: "Feelings use the perfect form", af: "Gevoelens gebruik die voltooide vorm" },
          body: {
            en: "To describe a state you are in, Sesotho uses the perfect form of the verb, which often ends in -ile or -tse. Ho thaba (to become happy) → Ke thabile (I am happy). Ho lapa (to get hungry) → Ke lapile (I am hungry).",
            af: "Om 'n toestand te beskryf, gebruik Sesotho die voltooide vorm van die werkwoord, wat dikwels op -ile of -tse eindig. Ho thaba (bly word) → Ke thabile (Ek is bly). Ho lapa (honger word) → Ke lapile (Ek is honger).",
          },
        },
        {
          title: { en: "'You' and 'me' go before the verb", af: "'Jou' en 'my' kom voor die werkwoord" },
          body: {
            en: "When someone is the object of a verb, a small word goes right before the verb: Ke a o rata = I love you (o = you). Modimo a o hlohonolofatse = May God bless you.",
            af: "Wanneer iemand die voorwerp van 'n werkwoord is, kom 'n woordjie reg voor die werkwoord: Ke a o rata = Ek is lief vir jou (o = jou). Modimo a o hlohonolofatse = Mag God jou seën.",
          },
        },
        {
          title: { en: "Question words", af: "Vraagwoorde" },
          body: {
            en: "kae = where (O tswa kae?). -ng or eng = what (O etsang? O pheha eng?). mang = who (Enwa ke mang?). bokae = how much (Ke bokae?).",
            af: "kae = waar (O tswa kae?). -ng of eng = wat (O etsang? O pheha eng?). mang = wie (Enwa ke mang?). bokae = hoeveel (Ke bokae?).",
          },
        },
      ],
      dialogue: {
        title: { en: "End of the day", af: "Aan die einde van die dag" },
        lines: [
          { who: "Abuti Sipho", st: "O kae, ausi?", en: "How are you, sister?", af: "Hoe gaan dit, suster?" },
          { who: "Danika", st: "Ke kgathetse haholo. Ke sebeditse letsatsi lohle.", en: "I'm very tired. I worked the whole day.", af: "Ek is baie moeg. Ek het die hele dag gewerk." },
          { who: "Abuti Sipho", st: "Ho lokile. Robala hantle.", en: "OK. Sleep well.", af: "Reg so. Slaap lekker." },
          { who: "Danika", st: "Ke a leboha. Modimo a o hlohonolofatse.", en: "Thank you. God bless you.", af: "Dankie. Mag God jou seën." },
        ],
      },
      sentences: [
        { st: "Ke kgathetse haholo", en: "I'm very tired", af: "Ek is baie moeg" },
        { st: "Ke a leboha haholo", en: "Thank you very much", af: "Baie dankie" },
        { st: "O tswa kae", en: "Where are you from?", af: "Waar kom jy vandaan?" },
      ],
    },
  ],
};

sesotho.units.push(...units2);

export const allItems = sesotho.units.flatMap((u) => u.items.map((it) => ({ ...it, unitId: u.id })));
export const itemById = new Map(allItems.map((i) => [i.id, i]));
