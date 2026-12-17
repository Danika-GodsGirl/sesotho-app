import type { Unit } from "./types";

// Units 7–12. Sesotho (South African orthography). DRAFT: please have it checked.

export const units2: Unit[] = [
  // ───────────────────────── UNIT 7 ─────────────────────────
  {
    id: "u7",
    num: 7,
    icon: "🗣️",
    title: { st: "Ho bua", en: "Conversation tools", af: "Gespreksgereedskap" },
    intro: {
      en: "These are the words that keep a conversation going: asking how to say something, showing you understand, and linking your ideas with 'because', 'but' and 'so'. They are the bridge from phrases to real talking.",
      af: "Dit is die woorde wat 'n gesprek aan die gang hou: vra hoe om iets te sê, wys dat jy verstaan, en verbind jou idees met 'want', 'maar' en 'so'. Dis die brug van frases na regte gesels.",
    },
    items: [
      { id: "u7-jwang", st: "Ho jwang?", en: "How's it going?", af: "Hoe gaan dit?", say: "hoh JWAHNG" },
      { id: "u7-tseba", st: "Ke a tseba", en: "I know", af: "Ek weet", say: "keh ah TSEH-bah" },
      { id: "u7-tsebe", st: "Ha ke tsebe", en: "I don't know", af: "Ek weet nie", say: "hah keh TSEH-beh" },
      { id: "u7-bona", st: "Ke a bona", en: "I see (I understand)", af: "Ek sien (ek verstaan)", say: "keh ah BOH-nah" },
      { id: "u7-nnete", st: "Ka nnete?", en: "Really?", af: "Regtig?", say: "kah n-NEH-teh" },
      { id: "u7-hobane", st: "hobane", en: "because", af: "want; omdat", say: "hoh-BAH-neh" },
      { id: "u7-empa", st: "empa", en: "but", af: "maar", say: "EHM-pah" },
      { id: "u7-kapa", st: "kapa", en: "or", af: "of", say: "KAH-pah" },
      { id: "u7-hape", st: "hape", en: "again; also", af: "weer; ook", say: "HAH-peh" },
      { id: "u7-jwale", st: "jwale", en: "now; so", af: "nou; so", say: "JWAH-leh" },
      { id: "u7-nahana", st: "Ke nahana hore ...", en: "I think that ...", af: "Ek dink dat ...", say: "keh nah-HAH-nah HOH-reh", noType: true },
      { id: "u7-thweng", st: "Ho thweng ka Sesotho?", en: "How do you say it in Sesotho?", af: "Hoe sê 'n mens dit in Sesotho?", say: "hoh TWEHNG kah seh-SOO-too" },
      { id: "u7-pheta", st: "Pheta hape, ke kopa", en: "Please say it again", af: "Sê dit weer, asseblief", say: "PEH-tah HAH-peh, keh KOH-pah" },
      { id: "u7-utlwa", st: "Ke a o utlwa", en: "I hear you", af: "Ek hoor jou", say: "keh ah oh OO-tlwah" },
      { id: "u7-nthusa", st: "O ka nthusa?", en: "Can you help me?", af: "Kan jy my help?", say: "oh kah n-TOO-sah" },
      { id: "u7-buahantle", st: "Ke batla ho bua Sesotho hantle", en: "I want to speak Sesotho well", af: "Ek wil Sesotho goed praat", say: "keh BAH-tlah hoh BOO-ah seh-SOO-too HAHN-tleh" },
      { id: "u7-bona2", st: "Ho monate ho o bona", en: "It's nice to see you", af: "Dis lekker om jou te sien", say: "hoh moh-NAH-teh hoh oh BOH-nah" },
      { id: "u7-tshwanetse", st: "Ke tshwanetse ho tsamaya", en: "I have to go", af: "Ek moet gaan", say: "keh tshwah-NEH-tseh hoh tsah-MAH-yah" },
    ],
    grammar: [
      {
        title: { en: "Keep the conversation in Sesotho", af: "Hou die gesprek in Sesotho" },
        body: {
          en: "When you get stuck, don't switch to English. Ask 'Ho thweng ka Sesotho?' and point, or say 'Pheta hape, ke kopa' and 'Bua butle, ke kopa'. Native speakers are usually delighted to help someone who tries.",
          af: "Wanneer jy vasval, moenie na Engels oorslaan nie. Vra 'Ho thweng ka Sesotho?' en wys, of sê 'Pheta hape, ke kopa' en 'Bua butle, ke kopa'. Moedertaalsprekers help gewoonlik graag iemand wat probeer.",
        },
      },
      {
        title: { en: "Linking ideas", af: "Idees verbind" },
        body: {
          en: "hobane (because), empa (but), kapa (or), le (and), jwale (so / now). With these you can join short sentences you already know into longer ones.",
          af: "hobane (want), empa (maar), kapa (of), le (en), jwale (so / nou). Hiermee kan jy kort sinne wat jy reeds ken, saamvoeg tot langer sinne.",
        },
        examples: [
          { st: "Ke lapile hobane ha ke eso je", en: "I'm hungry because I haven't eaten yet", af: "Ek is honger want ek het nog nie geëet nie" },
          { st: "Ke batla ho tsamaya, empa ke kgathetse", en: "I want to go, but I'm tired", af: "Ek wil gaan, maar ek is moeg" },
        ],
      },
      {
        title: { en: "Ka = can", af: "Ka = kan" },
        body: {
          en: "Put ka between the person and the verb to say 'can': O ka nthusa? (Can you help me?). Here nthusa is thusa (help) with n- for 'me' in front.",
          af: "Sit ka tussen die persoon en die werkwoord om 'kan' te sê: O ka nthusa? (Kan jy my help?). Hier is nthusa net thusa (help) met n- vir 'my' voor.",
        },
      },
    ],
    dialogue: {
      title: { en: "Asking for help", af: "Hulp vra" },
      lines: [
        { who: "Danika", st: "Dumela ausi! Ho jwang?", en: "Hello sister! How's it going?", af: "Hallo suster! Hoe gaan dit?" },
        { who: "Ausi Mpho", st: "Ho lokile. Wena?", en: "It's fine. And you?", af: "Dit gaan goed. En jy?" },
        { who: "Danika", st: "Ke teng. Ke ithuta Sesotho. O ka nthusa?", en: "I'm fine. I'm learning Sesotho. Can you help me?", af: "Goed. Ek leer Sesotho. Kan jy my help?" },
        { who: "Ausi Mpho", st: "E! Ka nnete?", en: "Yes! Really?", af: "Ja! Regtig?" },
        { who: "Danika", st: "E. 'Thank you' ho thweng ka Sesotho?", en: "Yes. How do you say 'thank you' in Sesotho?", af: "Ja. Hoe sê 'n mens 'dankie' in Sesotho?" },
        { who: "Ausi Mpho", st: "Ke a leboha.", en: "Ke a leboha.", af: "Ke a leboha." },
        { who: "Danika", st: "Pheta hape, ke kopa.", en: "Please say it again.", af: "Sê dit weer, asseblief." },
        { who: "Ausi Mpho", st: "Ke a le-bo-ha.", en: "Ke a le-bo-ha.", af: "Ke a le-bo-ha." },
        { who: "Danika", st: "Ke a bona. Ke a leboha haholo!", en: "I see. Thank you very much!", af: "Ek sien. Baie dankie!" },
      ],
    },
    sentences: [
      { st: "Ho thweng ka Sesotho", en: "How do you say it in Sesotho?", af: "Hoe sê 'n mens dit in Sesotho?" },
      { st: "O ka nthusa", en: "Can you help me?", af: "Kan jy my help?" },
      { st: "Ke batla ho bua Sesotho hantle", en: "I want to speak Sesotho well", af: "Ek wil Sesotho goed praat" },
      { st: "Ke tshwanetse ho tsamaya", en: "I have to go", af: "Ek moet gaan" },
    ],
  },

  // ───────────────────────── UNIT 8 ─────────────────────────
  {
    id: "u8",
    num: 8,
    icon: "⏳",
    title: { st: "Maobane le hosane", en: "Past & future", af: "Verlede & toekoms" },
    intro: {
      en: "To really talk, you need to say what you did and what you will do. Sesotho makes the future very easy, and you already know part of the past from Ke lapile and Ke thabile.",
      af: "Om regtig te gesels, moet jy kan sê wat jy gedoen het en wat jy gaan doen. Sesotho maak die toekoms baie maklik, en jy ken reeds deel van die verlede van Ke lapile en Ke thabile.",
    },
    items: [
      { id: "u8-tlatla", st: "Ke tla tla hosane", en: "I will come tomorrow", af: "Ek sal môre kom", say: "keh tlah TLAH hoh-SAH-neh" },
      { id: "u8-tlaja", st: "Re tla ja mantsiboya", en: "We will eat in the evening", af: "Ons sal in die aand eet", say: "reh tlah JAH mahn-tsee-BOH-yah" },
      { id: "u8-bonana", st: "Re tla bonana", en: "See you (we will see each other)", af: "Sien jou later (ons sal mekaar sien)", say: "reh tlah boh-NAH-nah" },
      { id: "u8-letsetsa", st: "Ke tla o letsetsa", en: "I'll phone you", af: "Ek sal jou bel", say: "keh tlah oh leh-TSEH-tsah" },
      { id: "u8-jele", st: "Ke jele", en: "I have eaten", af: "Ek het geëet", say: "keh JEH-leh" },
      { id: "u8-eso", st: "Ha ke eso je", en: "I haven't eaten yet", af: "Ek het nog nie geëet nie", say: "hah keh EH-soh jeh" },
      { id: "u8-sebeditse", st: "Ke sebeditse", en: "I have worked", af: "Ek het gewerk", say: "keh seh-beh-DEE-tseh" },
      { id: "u8-ilekaya", st: "Ke ile ka ya Soweto", en: "I went to Soweto", af: "Ek het Soweto toe gegaan", say: "keh EE-leh kah yah soh-WEH-toh" },
      { id: "u8-ilekae", st: "O ile kae?", en: "Where did you go?", af: "Waarheen het jy gegaan?", say: "oh EE-leh KAH-eh" },
      { id: "u8-neke", st: "Ke ne ke kgathetse", en: "I was tired", af: "Ek was moeg", say: "keh neh keh khah-TEH-tseh" },
      { id: "u8-tlathusa", st: "Ke tla o thusa", en: "I will help you", af: "Ek sal jou help", say: "keh tlah oh TOO-sah" },
      { id: "u8-hosane2", st: "O tla etsang hosane?", en: "What will you do tomorrow?", af: "Wat gaan jy môre doen?", say: "oh tlah eh-TSAHNG hoh-SAH-neh" },
      { id: "u8-beke", st: "beke e tlang", en: "next week", af: "volgende week", say: "BEH-keh eh TLAHNG" },
      { id: "u8-bekefetileng", st: "beke e fetileng", en: "last week", af: "verlede week", say: "BEH-keh eh feh-TEE-lehng" },
    ],
    grammar: [
      {
        title: { en: "Future: tla", af: "Toekoms: tla" },
        body: {
          en: "Put tla between the person and the verb: Ke tla ja (I will eat), Re tla tsamaya (we will go). Don't be confused by Ke tla tla: the first tla means 'will' and the second is the verb tla, 'come'.",
          af: "Sit tla tussen die persoon en die werkwoord: Ke tla ja (Ek sal eet), Re tla tsamaya (Ons sal gaan). Moenie deur Ke tla tla verwar word nie: die eerste tla beteken 'sal' en die tweede is die werkwoord tla, 'kom'.",
        },
        examples: [
          { st: "Ke tla bala buka", en: "I will read a book", af: "Ek sal 'n boek lees" },
          { st: "O tla tla?", en: "Will you come?", af: "Sal jy kom?" },
        ],
      },
      {
        title: { en: "Past: the -ile form", af: "Verlede: die -ile-vorm" },
        body: {
          en: "The perfect form says something has happened. Most verbs change -a to -ile (bona → bone, rata → ratile), but many are irregular: ja → jele, sebetsa → sebeditse, kgathala → kgathetse. Learn them as words.",
          af: "Die voltooide vorm sê iets het gebeur. Meeste werkwoorde verander -a na -ile (bona → bone, rata → ratile), maar baie is onreëlmatig: ja → jele, sebetsa → sebeditse, kgathala → kgathetse. Leer hulle as woorde.",
        },
      },
      {
        title: { en: "Telling a story: ile ka", af: "'n Storie vertel: ile ka" },
        body: {
          en: "For finished events, especially in a story, use ile ka + verb: Ke ile ka ya (I went), Re ile ra ja (we ate). Notice that ka changes with the person (ka for 'I', ra for 'we'). 'Not yet' is Ha ke eso + verb ending in -e.",
          af: "Vir afgehandelde gebeure, veral in 'n storie, gebruik ile ka + werkwoord: Ke ile ka ya (Ek het gegaan), Re ile ra ja (Ons het geëet). Let op dat ka saam met die persoon verander (ka vir 'ek', ra vir 'ons'). 'Nog nie' is Ha ke eso + werkwoord wat op -e eindig.",
        },
      },
    ],
    dialogue: {
      title: { en: "What did you do?", af: "Wat het jy gedoen?" },
      lines: [
        { who: "Thato", st: "O ile kae maobane?", en: "Where did you go yesterday?", af: "Waarheen het jy gister gegaan?" },
        { who: "Danika", st: "Ke ile ka ya Soweto ho bona motswalle wa ka.", en: "I went to Soweto to see my friend.", af: "Ek het Soweto toe gegaan om my vriend te sien." },
        { who: "Thato", st: "Ho monate! O tla etsang hosane?", en: "Nice! What will you do tomorrow?", af: "Lekker! Wat gaan jy môre doen?" },
        { who: "Danika", st: "Ke tla sebetsa, empa mantsiboya ke tla o letsetsa.", en: "I'll work, but in the evening I'll phone you.", af: "Ek sal werk, maar in die aand sal ek jou bel." },
        { who: "Thato", st: "Ho lokile. Re tla bonana!", en: "OK. See you!", af: "Goed. Sien jou!" },
      ],
    },
    sentences: [
      { st: "Ke tla tla hosane", en: "I will come tomorrow", af: "Ek sal môre kom" },
      { st: "Ke ile ka ya Soweto", en: "I went to Soweto", af: "Ek het Soweto toe gegaan" },
      { st: "Ha ke eso je", en: "I haven't eaten yet", af: "Ek het nog nie geëet nie" },
      { st: "Ke tla o letsetsa", en: "I'll phone you", af: "Ek sal jou bel" },
    ],
  },

  // ───────────────────────── UNIT 9 ─────────────────────────
  {
    id: "u9",
    num: 9,
    icon: "📚",
    title: { st: "Mosebetsi le sekolo", en: "Work & school", af: "Werk & skool" },
    intro: {
      en: "Talk about what you do, where you work or study, and everyday classroom language.",
      af: "Praat oor wat jy doen, waar jy werk of studeer, en alledaagse klaskamertaal.",
    },
    items: [
      { id: "u9-mosebetsi", st: "mosebetsi", en: "work; job", af: "werk; pos", say: "moh-seh-BEH-tsee" },
      { id: "u9-sekolo", st: "sekolo", en: "school", af: "skool", say: "seh-KOH-loh" },
      { id: "u9-tichere", st: "tichere", en: "teacher", af: "onderwyser", say: "tee-CHEH-reh" },
      { id: "u9-moithuti", st: "moithuti", en: "student; learner", af: "student; leerder", say: "moh-ee-TOO-tee" },
      { id: "u9-buka", st: "buka", en: "book", af: "boek", say: "BOO-kah" },
      { id: "u9-bala", st: "ho bala", en: "to read", af: "om te lees", say: "hoh BAH-lah" },
      { id: "u9-ngola", st: "ho ngola", en: "to write", af: "om te skryf", say: "hoh NGOH-lah" },
      { id: "u9-potso", st: "potso", en: "question", af: "vraag", say: "POH-tsoh" },
      { id: "u9-karabo", st: "karabo", en: "answer", af: "antwoord", say: "kah-RAH-boh" },
      { id: "u9-sebetsakae", st: "O sebetsa kae?", en: "Where do you work?", af: "Waar werk jy?", say: "oh seh-BEH-tsah KAH-eh" },
      { id: "u9-sekolong", st: "Ke sebetsa sekolong", en: "I work at a school", af: "Ek werk by 'n skool", say: "keh seh-BEH-tsah seh-koh-LOHNG" },
      { id: "u9-ketichere", st: "Ke tichere", en: "I'm a teacher", af: "Ek is 'n onderwyser", say: "keh tee-CHEH-reh" },
      { id: "u9-kemoithuti", st: "Ke moithuti", en: "I'm a student", af: "Ek is 'n student", say: "keh moh-ee-TOO-tee" },
      { id: "u9-potsoke", st: "Ke na le potso", en: "I have a question", af: "Ek het 'n vraag", say: "keh nah leh POH-tsoh" },
      { id: "u9-ngolalebitso", st: "Ngola lebitso la hao", en: "Write your name", af: "Skryf jou naam", say: "NGOH-lah leh-BEE-tsoh lah HAH-oh" },
      { id: "u9-mamela", st: "Mamelang!", en: "Listen! (to a group)", af: "Luister! (vir 'n groep)", say: "mah-meh-LAH-ng" },
    ],
    grammar: [
      {
        title: { en: "'I am a ...' needs no verb", af: "'Ek is 'n ...' het geen werkwoord nodig nie" },
        body: {
          en: "To say what someone is, just put ke in front of the noun: Ke tichere (I'm a teacher), Ke moithuti (I'm a student), Ke Danika (I'm Danika).",
          af: "Om te sê wat iemand is, sit net ke voor die naamwoord: Ke tichere (Ek is 'n onderwyser), Ke moithuti (Ek is 'n student), Ke Danika (Ek is Danika).",
        },
      },
      {
        title: { en: "Commands to a group: -ng", af: "Bevele aan 'n groep: -ng" },
        body: {
          en: "A command to one person is the bare verb: Ngola! (Write!), Mamela! (Listen!). For a group, add -ng: Ngolang! Mamelang! It is the same -ng you saw in Dumelang.",
          af: "'n Bevel aan een persoon is net die werkwoord: Ngola! (Skryf!), Mamela! (Luister!). Vir 'n groep voeg jy -ng by: Ngolang! Mamelang! Dis dieselfde -ng wat jy in Dumelang gesien het.",
        },
      },
    ],
    dialogue: {
      title: { en: "Meeting a colleague", af: "'n Kollega ontmoet" },
      lines: [
        { who: "Ntate Molefe", st: "Dumela mme. O sebetsa kae?", en: "Hello madam. Where do you work?", af: "Hallo mevrou. Waar werk u?" },
        { who: "Danika", st: "Ke sebetsa Johannesburg. Wena?", en: "I work in Johannesburg. And you?", af: "Ek werk in Johannesburg. En u?" },
        { who: "Ntate Molefe", st: "Ke tichere sekolong.", en: "I'm a teacher at a school.", af: "Ek is 'n onderwyser by 'n skool." },
        { who: "Danika", st: "Ho monate! Ke na le potso: 'student' ho thweng ka Sesotho?", en: "Nice! I have a question: how do you say 'student' in Sesotho?", af: "Lekker! Ek het 'n vraag: hoe sê 'n mens 'student' in Sesotho?" },
        { who: "Ntate Molefe", st: "Moithuti.", en: "Moithuti.", af: "Moithuti." },
      ],
    },
    sentences: [
      { st: "O sebetsa kae", en: "Where do you work?", af: "Waar werk jy?" },
      { st: "Ke na le potso", en: "I have a question", af: "Ek het 'n vraag" },
      { st: "Ngola lebitso la hao", en: "Write your name", af: "Skryf jou naam" },
    ],
  },

  // ───────────────────────── UNIT 10 ─────────────────────────
  {
    id: "u10",
    num: 10,
    icon: "🌦️",
    title: { st: "Boemo ba lehodimo", en: "Weather & seasons", af: "Weer & seisoene" },
    intro: {
      en: "Weather is the easiest small talk in any language. Here are the seasons, the sky and how to say hot and cold.",
      af: "Die weer is die maklikste kletspraatjie in enige taal. Hier is die seisoene, die lug en hoe om warm en koud te sê.",
    },
    items: [
      { id: "u10-pula", st: "pula", en: "rain", af: "reën", say: "POO-lah" },
      { id: "u10-letsatsi", st: "letsatsi", en: "sun; day", af: "son; dag", say: "leh-TSAH-tsee" },
      { id: "u10-maru", st: "maru", en: "clouds", af: "wolke", say: "MAH-roo" },
      { id: "u10-moya", st: "moya", en: "wind", af: "wind", say: "MOH-yah" },
      { id: "u10-mariha", st: "mariha", en: "winter", af: "winter", say: "mah-REE-hah" },
      { id: "u10-lehlabula", st: "lehlabula", en: "summer", af: "somer", say: "leh-hlah-BOO-lah" },
      { id: "u10-hwetla", st: "hwetla", en: "autumn", af: "herfs", say: "HWEH-tlah" },
      { id: "u10-selemo", st: "selemo", en: "spring; year", af: "lente; jaar", say: "seh-LEH-moh" },
      { id: "u10-bata", st: "Ho a bata", en: "It's cold", af: "Dis koud", say: "hoh ah BAH-tah" },
      { id: "u10-tjhesa", st: "Ho a tjhesa", en: "It's hot", af: "Dis warm", say: "hoh ah CHHEH-sah" },
      { id: "u10-pulaena", st: "Pula e a na", en: "It's raining", af: "Dit reën", say: "POO-lah eh ah NAH" },
      { id: "u10-tjhaba", st: "Letsatsi le a tjhaba", en: "The sun is shining", af: "Die son skyn", say: "leh-TSAH-tsee leh ah CHHAH-bah" },
      { id: "u10-kajenobata", st: "Kajeno ho bata haholo", en: "Today it's very cold", af: "Vandag is dit baie koud", say: "kah-JEH-noh hoh BAH-tah hah-HOH-loh" },
    ],
    grammar: [
      {
        title: { en: "Ho = 'it' for weather", af: "Ho = 'dit' vir die weer" },
        body: {
          en: "For weather and general situations, Sesotho uses ho as 'it': Ho a bata (it's cold), Ho monate (it's nice), Ho lokile (it's fine).",
          af: "Vir die weer en algemene situasies gebruik Sesotho ho as 'dit': Ho a bata (dis koud), Ho monate (dis lekker), Ho lokile (dis reg).",
        },
      },
      {
        title: { en: "'Rain falls'", af: "'Reën val'" },
        body: {
          en: "Sesotho says 'the rain is raining': Pula e a na. Pula is also the word for blessing and good fortune, because rain means life on the land.",
          af: "Sesotho sê 'die reën reën': Pula e a na. Pula is ook die woord vir seën en voorspoed, want reën beteken lewe vir die land.",
        },
      },
    ],
    dialogue: {
      title: { en: "Small talk", af: "Kletspraatjies" },
      lines: [
        { who: "Mme Lerato", st: "Dumela! Kajeno ho bata haholo!", en: "Hello! It's very cold today!", af: "Hallo! Dis baie koud vandag!" },
        { who: "Danika", st: "E, ke mariha. Maobane pula e ne e na.", en: "Yes, it's winter. Yesterday it was raining.", af: "Ja, dis winter. Gister het dit gereën." },
        { who: "Mme Lerato", st: "Ke rata lehlabula hobane ho a tjhesa.", en: "I like summer because it's hot.", af: "Ek hou van somer want dis warm." },
        { who: "Danika", st: "Le nna!", en: "Me too!", af: "Ek ook!" },
      ],
    },
    sentences: [
      { st: "Pula e a na", en: "It's raining", af: "Dit reën" },
      { st: "Kajeno ho bata haholo", en: "Today it's very cold", af: "Vandag is dit baie koud" },
      { st: "Ke rata lehlabula", en: "I like summer", af: "Ek hou van somer" },
    ],
  },

  // ───────────────────────── UNIT 11 ─────────────────────────
  {
    id: "u11",
    num: 11,
    icon: "🎨",
    title: { st: "Ho hlalosa", en: "Describing things", af: "Dinge beskryf" },
    intro: {
      en: "Colours, size and beauty. Describing words must match the noun, so this unit sticks to one noun class (words like ntlo, ntja, koloi) to keep things simple.",
      af: "Kleure, grootte en skoonheid. Beskrywende woorde moet by die naamwoord pas, so hierdie eenheid hou by een naamwoordklas (woorde soos ntlo, ntja, koloi) om dit eenvoudig te hou.",
    },
    items: [
      { id: "u11-ntja", st: "ntja", en: "dog", af: "hond", say: "N-tjah" },
      { id: "u11-katse", st: "katse", en: "cat", af: "kat", say: "KAH-tseh" },
      { id: "u11-koloi", st: "koloi", en: "car", af: "motor", say: "koh-LOH-ee" },
      { id: "u11-kgolo", st: "e kgolo", en: "big", af: "groot", say: "eh KHOH-loh" },
      { id: "u11-nyane", st: "e nyane", en: "small", af: "klein", say: "eh NYAH-neh" },
      { id: "u11-ntle", st: "e ntle", en: "beautiful; nice", af: "mooi", say: "eh N-tleh" },
      { id: "u11-ntsho", st: "e ntsho", en: "black", af: "swart", say: "eh N-tshoh" },
      { id: "u11-tshweu", st: "e tshweu", en: "white", af: "wit", say: "eh TSHWEH-oo" },
      { id: "u11-kgubedu", st: "e kgubedu", en: "red", af: "rooi", say: "eh khoo-BEH-doo" },
      { id: "u11-tala", st: "e tala", en: "green; blue", af: "groen; blou", say: "eh TAH-lah" },
      { id: "u11-mosehla", st: "e mosehla", en: "yellow", af: "geel", say: "eh moh-SEH-hlah" },
      { id: "u11-ntlokgolo", st: "Ntlo ya ka e kgolo", en: "My house is big", af: "My huis is groot", say: "n-TLOH yah kah eh KHOH-loh" },
      { id: "u11-kolokgubedu", st: "koloi e kgubedu", en: "a red car", af: "'n rooi motor", say: "koh-LOH-ee eh khoo-BEH-doo" },
      { id: "u11-ntlehaholo", st: "E ntle haholo!", en: "It's very beautiful!", af: "Dis baie mooi!", say: "eh N-tleh hah-HOH-loh" },
    ],
    grammar: [
      {
        title: { en: "Describing words take a concord", af: "Beskrywende woorde kry 'n konkord" },
        body: {
          en: "Nouns like ntlo, ntja, koloi and tekesi belong to one class, and their describing words start with e: ntja e kgolo (a big dog). Other classes use other forms, for example motho e moholo (a big/old person). For now, learn the e- forms and notice the others when you hear them.",
          af: "Naamwoorde soos ntlo, ntja, koloi en tekesi behoort aan een klas, en hul beskrywende woorde begin met e: ntja e kgolo ('n groot hond). Ander klasse gebruik ander vorms, byvoorbeeld motho e moholo ('n groot/ou persoon). Leer nou eers die e-vorms en let op die ander wanneer jy hulle hoor.",
        },
      },
      {
        title: { en: "'My' for things: ya ka", af: "'My' vir dinge: ya ka" },
        body: {
          en: "Remember wa ka for people? For this class of nouns it is ya ka: ntlo ya ka (my house), koloi ya ka (my car), ntja ya ka (my dog).",
          af: "Onthou jy wa ka vir mense? Vir hierdie klas naamwoorde is dit ya ka: ntlo ya ka (my huis), koloi ya ka (my motor), ntja ya ka (my hond).",
        },
      },
    ],
    dialogue: {
      title: { en: "The new car", af: "Die nuwe motor" },
      lines: [
        { who: "Abuti Sipho", st: "Koloi ena ke ya hao?", en: "Is this car yours?", af: "Is hierdie motor joune?" },
        { who: "Danika", st: "E, ke koloi ya ka.", en: "Yes, it's my car.", af: "Ja, dis my motor." },
        { who: "Abuti Sipho", st: "E kgubedu, e ntle haholo!", en: "It's red, it's very beautiful!", af: "Dis rooi, dis baie mooi!" },
        { who: "Danika", st: "Ke a leboha!", en: "Thank you!", af: "Dankie!" },
      ],
    },
    sentences: [
      { st: "Ntlo ya ka e kgolo", en: "My house is big", af: "My huis is groot" },
      { st: "Ntja ya ka e ntsho", en: "My dog is black", af: "My hond is swart" },
      { st: "E ntle haholo", en: "It's very beautiful", af: "Dis baie mooi" },
    ],
  },

  // ───────────────────────── UNIT 12 ─────────────────────────
  {
    id: "u12",
    num: 12,
    icon: "⛪",
    title: { st: "Kerekeng", en: "Church & faith", af: "Kerk & geloof" },
    intro: {
      en: "Words and phrases you'll hear at church services and prayer, which are a big part of community life for many Sesotho speakers.",
      af: "Woorde en frases wat jy by kerkdienste en gebed sal hoor, wat 'n groot deel van die gemeenskapslewe vir baie Sesotho-sprekers is.",
    },
    items: [
      { id: "u12-modimo", st: "Modimo", en: "God", af: "God", say: "moh-DEE-moh" },
      { id: "u12-morena", st: "Morena", en: "Lord; chief", af: "Here; hoofman", say: "moh-REH-nah" },
      { id: "u12-jesu", st: "Jesu", en: "Jesus", af: "Jesus", say: "JEH-soo" },
      { id: "u12-kereke", st: "kereke", en: "church", af: "kerk", say: "keh-REH-keh" },
      { id: "u12-thapelo", st: "thapelo", en: "prayer", af: "gebed", say: "tah-PEH-loh" },
      { id: "u12-rapela", st: "ho rapela", en: "to pray", af: "om te bid", say: "hoh rah-PEH-lah" },
      { id: "u12-pina", st: "pina", en: "song; hymn", af: "lied; gesang", say: "PEE-nah" },
      { id: "u12-bibele", st: "Bibele", en: "Bible", af: "Bybel", say: "bee-BEH-leh" },
      { id: "u12-rapeleng", st: "A re rapeleng", en: "Let us pray", af: "Kom ons bid", say: "ah reh rah-peh-LEH-ng" },
      { id: "u12-bineng", st: "A re bineng", en: "Let us sing", af: "Kom ons sing", say: "ah reh bee-NEH-ng" },
      { id: "u12-lokile", st: "Modimo o lokile", en: "God is good", af: "God is goed", say: "moh-DEE-moh oh loh-KEE-leh" },
      { id: "u12-rerata", st: "Modimo o a re rata", en: "God loves us", af: "God het ons lief", say: "moh-DEE-moh oh ah reh RAH-tah" },
      { id: "u12-leboha", st: "Re a o leboha, Morena", en: "We thank you, Lord", af: "Ons dank U, Here", say: "reh ah oh leh-BOH-hah, moh-REH-nah" },
      { id: "u12-kgotso", st: "Kgotso e be le lona", en: "Peace be with you", af: "Vrede vir julle", say: "KHOH-tsoh eh beh leh LOH-nah" },
    ],
    grammar: [
      {
        title: { en: "'Let us ...': A re ...-eng", af: "'Kom ons ...': A re ...-eng" },
        body: {
          en: "To say 'let us', put A re in front and change the verb's -a to -eng: rapela → A re rapeleng (let us pray), bina → A re bineng (let us sing), ja → A re jeng (let's eat).",
          af: "Om 'kom ons' te sê, sit A re voor en verander die werkwoord se -a na -eng: rapela → A re rapeleng (kom ons bid), bina → A re bineng (kom ons sing), ja → A re jeng (kom ons eet).",
        },
      },
      {
        title: { en: "Morena: Lord and chief", af: "Morena: Here en hoofman" },
        body: {
          en: "Morena is a title of honour. In church it means 'Lord', and in daily life it is also the word for a chief or king.",
          af: "Morena is 'n eretitel. In die kerk beteken dit 'Here', en in die alledaagse lewe is dit ook die woord vir 'n hoofman of koning.",
        },
      },
    ],
    dialogue: {
      title: { en: "After the service", af: "Na die diens" },
      lines: [
        { who: "Mme Puleng", st: "Kgotso, ausi! Ho jwang?", en: "Peace, sister! How's it going?", af: "Vrede, suster! Hoe gaan dit?" },
        { who: "Danika", st: "Kgotso, mme! Ho lokile. Pina e ne e le ntle haholo.", en: "Peace, madam! It's fine. The song was very beautiful.", af: "Vrede, mevrou! Dit gaan goed. Die lied was baie mooi." },
        { who: "Mme Puleng", st: "E, Modimo o lokile!", en: "Yes, God is good!", af: "Ja, God is goed!" },
        { who: "Danika", st: "Amen. Re tla bonana Sontaha!", en: "Amen. See you on Sunday!", af: "Amen. Sien jou Sondag!" },
      ],
    },
    sentences: [
      { st: "A re rapeleng", en: "Let us pray", af: "Kom ons bid" },
      { st: "Modimo o a re rata", en: "God loves us", af: "God het ons lief" },
      { st: "Re a o leboha Morena", en: "We thank you, Lord", af: "Ons dank U, Here" },
    ],
  },
];
