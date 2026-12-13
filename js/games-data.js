/* Questions for "The rarest answer".
   Each answer is "points|name/another way to say it". Points = how rare I think that answer is (0 to 100).
   The lists are my own estimates, not a real survey, and they are not complete: anything not here scores 0. */
(function () {
  "use strict";
  var Q = [
    { cat: "inside things", q: "Name a part inside an iPhone.", a: [
      "5|battery", "8|screen/display", "10|camera/cameras/lens", "12|speaker/speakers", "15|volume button/power button/side button/buttons/volume buttons",
      "18|sim card/sim/sim tray/sim card tray", "20|screws/screw", "20|charging port/lightning port/usb c port/usb-c port/charger port/port", "22|motherboard/logic board/main board",
      "25|microphone/mic", "28|chip/processor/cpu/a-series chip/a17/a16/soc", "35|home button", "38|memory/ram", "40|antenna/antennas", "42|storage/flash storage/nand/memory chip",
      "50|taptic engine/vibration motor/vibrator/haptic motor/haptic engine", "55|face id/true depth camera/truedepth camera/truedepth", "60|gyroscope/gyro/wifi chip/wi-fi chip/bluetooth chip/wifi antenna",
      "62|accelerometer", "65|proximity sensor", "70|wireless charging coil/charging coil/coil/magsafe magnet/magnets/magnet", "75|ambient light sensor/light sensor",
      "78|flex cable/ribbon cable/cable/flex cables/lidar/lidar scanner", "80|magnetometer/compass/nfc chip/nfc", "85|barometer", "90|dot projector/infrared camera/flood illuminator", "92|baseband modem/baseband/modem/power management chip/pmic"
    ] },
    { cat: "books", q: "Name one of Albert Camus's books.", a: [
      "4|the stranger/stranger/the outsider/outsider/letranger/l'etranger", "12|the plague/plague", "30|the fall/fall", "35|the myth of sisyphus/myth of sisyphus/sisyphus",
      "55|caligula", "65|the rebel/rebel", "78|a happy death/happy death", "80|the misunderstanding/misunderstanding", "82|the first man/first man", "85|exile and the kingdom/exile and kingdom",
      "85|summer in algiers/nuptials/betwixt and between", "88|notebooks/carnets", "90|the just assassins/just assassins/the just/the adulterous woman", "90|state of siege/the state of siege",
      "92|resistance rebellion and death/lyrical and critical essays/lyrical and critical", "95|create dangerously/neither victims nor executioners/letters to a german friend"
    ] },
    { cat: "books", q: "Name a book by Dostoevsky.", a: [
      "3|crime and punishment", "8|the brothers karamazov/brothers karamazov", "18|the idiot/idiot", "20|notes from underground/notes from the underground",
      "45|demons/the possessed/possessed/devils/the devils", "50|the gambler/gambler", "55|white nights", "75|the double/double", "78|poor folk/poor people",
      "82|the house of the dead/notes from the house of the dead/house of the dead", "85|the adolescent/a raw youth/raw youth", "90|a gentle creature/the meek one/gentle creature",
      "90|the eternal husband/eternal husband", "90|the insulted and humiliated/the humiliated and insulted/humiliated and insulted", "92|a writers diary/writers diary",
      "96|the landlady/landlady", "97|netochka nezvanova/the village of stepanchikovo/stepanchikovo", "98|uncles dream/an unpleasant predicament/bobok/the crocodile"
    ] },
    { cat: "books", q: "Name something written by Franz Kafka.", a: [
      "3|the metamorphosis/metamorphosis", "6|the trial/trial", "15|the castle/castle", "55|letter to his father/letter to father", "60|a hunger artist/hunger artist",
      "62|in the penal colony/penal colony", "70|amerika/america/the man who disappeared/the stoker", "75|the judgment/the judgement", "80|a country doctor/country doctor",
      "82|before the law", "88|a report to an academy/report to an academy", "90|the burrow/burrow/the great wall of china/josephine the singer", "95|investigations of a dog/description of a struggle/contemplation/the hunter gracchus"
    ] },
    { cat: "books", q: "Name a character in The Master and Margarita.", a: [
      "5|margarita", "6|the master/master", "15|woland/the devil/professor woland", "18|pontius pilate/pilate", "20|behemoth/the cat/begemot", "28|berlioz/mikhail berlioz",
      "30|koroviev/fagot/korovyov", "30|ivan bezdomny/ivan homeless/ivan/ivan nikolayevich ponyrev", "35|yeshua/yeshua ha-nozri/yeshua ha-notsri/jesus", "40|azazello",
      "55|hella/gella", "65|stepan likhodeyev/styopa/stepa likhodeyev/styopa likhodeyev", "70|natasha/judas/judas of kerioth", "80|matthew levi/levi matvei",
      "82|varenukha/ivan varenukha", "88|rimsky/grigory rimsky", "90|afranius/nikanor ivanovich bosoy/bosoy", "92|bengalsky/georges bengalsky/aloysius mogarych/mogarych", "96|maximilian poplavsky/poplavsky/nikolai ivanovich"
    ] },
    { cat: "anime", q: "Name a character from Dandadan.", a: [
      "5|okarun/ken takakura/takakura", "6|momo ayase/momo", "20|aira shiratori/aira", "25|turbo granny/turbogranny/granny", "30|serpo", "35|jiji/jin enjoji/enjoji",
      "42|seiko ayase/seiko/momos grandmother/momos grandma", "55|evil eye", "60|acrobatic silky/silky", "62|flatwoods monster/flatwoods", "70|dover demon/mantis shrimp"
    ] },
    { cat: "places", q: "Name a famous landmark in Paris.", a: [
      "3|eiffel tower/the eiffel tower", "6|louvre/the louvre/louvre museum", "8|notre dame/notre-dame/notre dame cathedral", "10|arc de triomphe/the arc de triomphe",
      "15|champs elysees/champs-elysees/the champs elysees", "20|sacre coeur/sacre-coeur/sacre coeur basilica", "25|moulin rouge", "28|montmartre", "40|musee dorsay/musee d'orsay/orsay",
      "45|pompidou centre/pompidou center/centre pompidou/the pompidou", "50|pantheon/the pantheon/catacombs/the catacombs", "55|luxembourg gardens/jardin du luxembourg/place de la concorde/concorde/tuileries/tuileries garden",
      "60|palais garnier/opera garnier/opera house/pont des arts", "62|pere lachaise/pere-lachaise", "65|les invalides/invalides", "70|sainte chapelle/sainte-chapelle/la defense/pont neuf",
      "75|grand palais", "78|pont alexandre iii/shakespeare and company", "80|palais royal", "82|conciergerie", "85|musee rodin/rodin museum", "88|fondation louis vuitton", "90|petit palais"
    ] },
    { cat: "places", q: "Name one of the 26 cantons of Switzerland.", a: [
      "3|zurich", "5|bern/berne", "6|geneva/geneve", "15|vaud", "20|ticino", "22|lucerne/luzern", "25|valais/wallis/basel-stadt/basel stadt/basel", "30|graubunden/grisons/graubuenden",
      "35|st gallen/st. gallen/saint gallen/sankt gallen", "40|fribourg/freiburg", "45|neuchatel/aargau", "50|schwyz/zug", "55|thurgau", "60|solothurn", "62|jura", "65|uri",
      "70|schaffhausen", "75|basel-landschaft/basel landschaft/basel country", "82|glarus", "85|nidwalden/obwalden", "92|appenzell ausserrhoden", "94|appenzell innerrhoden"
    ] },
    { cat: "computers", q: "Name a part inside a computer.", a: [
      "4|cpu/processor", "6|ram/memory", "8|motherboard", "10|gpu/graphics card/graphics processor/video card", "12|hard drive/ssd/hard disk/hdd/storage/disk", "20|fan/fans/cooling fan",
      "25|power supply/psu/power unit", "40|heatsink/heat sink/cooler", "50|sound card", "55|network card/wifi card/ethernet card/nic", "60|optical drive/cd drive/disc drive/dvd drive/cables/cable",
      "70|capacitor/capacitors/chipset/bios chip/bios", "78|pcie slot/pci slot", "85|cmos battery/sata cable/clock battery/coin battery", "88|thermal paste", "90|vrm/voltage regulator", "95|northbridge/southbridge"
    ] },
    { cat: "computers", q: "Name a programming language.", a: [
      "3|python", "4|javascript/js", "5|java", "8|c++/cpp/c plus plus", "8|c", "10|c#/c sharp", "20|php", "22|swift", "25|ruby/typescript", "28|go/golang", "30|scratch",
      "35|rust", "38|kotlin", "40|sql", "45|r", "55|lua/perl/bash/shell", "60|dart/assembly/matlab/asm", "62|visual basic/vb", "68|scala", "70|haskell/lisp/cobol/pascal",
      "72|julia", "75|fortran", "85|elixir", "88|clojure/erlang", "90|prolog/ada/f#/f sharp/smalltalk", "92|ocaml", "94|zig/racket", "95|brainfuck/elm", "96|nim", "97|crystal/forth", "98|apl"
    ] },
    { cat: "art", q: "Name an art material or medium.", a: [
      "3|pencil/pencils", "5|pen", "8|watercolour/watercolor/watercolours/watercolors", "10|charcoal", "12|oil paint/oils/oil/crayon/crayons", "15|ink/acrylic/acrylics/acrylic paint/marker/markers",
      "20|pastel/pastels/chalk", "25|felt tip/felt tips/spray paint", "40|oil pastel/oil pastels/gel pen/collage", "45|fineliner/fineliners/fine liner", "50|ballpoint/biro", "55|gouache",
      "60|tempera/alcohol markers/alcohol marker", "70|airbrush", "75|copic/copic markers", "78|pastel pencil/pastel pencils", "80|conte/conte crayon/carbon pencil/linocut", "85|etching/watercolour pencil/watercolor pencil",
      "88|sepia", "90|ink wash/lithography", "95|encaustic/sanguine/silverpoint", "96|scratchboard"
    ] },
    { cat: "trains", q: "Name a famous train.", a: [
      "6|hogwarts express", "8|orient express/the orient express/thomas the tank engine/thomas", "10|eurostar", "12|flying scotsman/polar express/the polar express", "15|bullet train/shinkansen",
      "25|tgv", "30|trans-siberian/trans siberian/trans-siberian express", "40|maglev/jacobite", "45|ice", "50|intercity 125/hst", "55|mallard", "60|glacier express/pendolino",
      "65|rocket/stephensons rocket/venice simplon-orient-express/simplon orient express", "70|royal scot/rocky mountaineer", "75|bernina express", "80|blue train/caledonian sleeper/tokaido shinkansen", "82|the ghan/ghan/golden arrow",
      "85|indian pacific", "90|brighton belle", "95|super chief/danube express"
    ] },
    { cat: "music", q: "Name a song by Sade.", a: [
      "3|smooth operator", "12|by your side", "14|no ordinary love", "15|your love is king", "20|the sweetest taboo/sweetest taboo", "45|cherish the day", "50|hang on to your love",
      "55|is it a crime/kiss of life", "60|paradise/soldier of love", "62|love is stronger than pride", "70|when am i going to make a living/king of sorrow", "75|jezebel", "80|pearls"
    ] },
    { cat: "music", q: "Name a song by Chase Atlantic.", a: [
      "4|swim", "14|into it", "25|friends", "30|consume", "38|heaven and back", "40|okay", "45|church/slow down", "55|falling", "60|drugs and money/drugs & money", "65|cassie", "72|triggered/her"
    ] }    ,
    { cat: "kickboxing", q: "Name a kickboxing or Muay Thai technique.", a: [
      "5|jab", "8|cross/straight/straight punch", "10|hook/left hook/right hook/roundhouse kick/roundhouse/round kick", "12|uppercut", "20|knee/knee strike", "25|low kick/leg kick/elbow/elbow strike",
      "30|teep/front kick/push kick", "35|head kick/high kick", "40|body shot/body kick/liver shot", "45|clinch/counter/counter punch", "50|switch kick", "55|spinning back kick/overhand/overhand right",
      "60|axe kick/slip/hook kick", "65|check/checking a kick/kick check", "70|parry/sweep/shin block/block", "75|bob and weave/bobbing and weaving", "78|feint", "80|superman punch/cut kick",
      "82|flying knee/jumping knee", "85|spinning backfist/oblique kick/backfist", "92|question mark kick"
    ] },
    { cat: "books", q: "Name a Gothic novel.", a: [
      "3|frankenstein", "4|dracula", "15|wuthering heights/jekyll and hyde/dr jekyll and mr hyde/strange case of dr jekyll and mr hyde", "20|jane eyre", "25|the picture of dorian gray/picture of dorian gray/dorian gray/the phantom of the opera/phantom of the opera",
      "40|rebecca", "50|the fall of the house of usher", "55|the castle of otranto/castle of otranto/the turn of the screw/turn of the screw/interview with the vampire", "58|the haunting of hill house/haunting of hill house",
      "60|the mysteries of udolpho/mysteries of udolpho/udolpho", "65|carmilla", "70|the monk/northanger abbey/the woman in white/mexican gothic", "88|the italian", "90|melmoth the wanderer/melmoth",
      "92|uncle silas", "94|vathek", "95|the old english baron", "96|wieland"
    ] },
    { cat: "books", q: "Name a book by George Orwell.", a: [
      "3|1984/nineteen eighty-four/nineteen eighty four/animal farm", "40|down and out in paris and london", "45|homage to catalonia", "55|the road to wigan pier/road to wigan pier",
      "62|burmese days", "70|shooting an elephant", "75|keep the aspidistra flying", "78|politics and the english language", "82|coming up for air", "85|a clergymans daughter/clergymans daughter/why i write"
    ] },
    { cat: "books", q: "Name a book by Aldous Huxley.", a: [
      "3|brave new world", "40|the doors of perception/doors of perception", "50|island", "70|brave new world revisited", "75|point counter point", "78|eyeless in gaza", "80|heaven and hell",
      "82|crome yellow", "85|antic hay", "88|the perennial philosophy/perennial philosophy", "90|after many a summer", "92|ape and essence/those barren leaves", "96|time must have a stop/the genius and the goddess"
    ] },
    { cat: "books", q: "Name a work by Oscar Wilde.", a: [
      "3|the picture of dorian gray/picture of dorian gray/dorian gray", "6|the importance of being earnest/importance of being earnest", "30|the happy prince/happy prince", "35|lady windermeres fan",
      "40|an ideal husband/ideal husband/the selfish giant/selfish giant", "45|salome", "50|the canterville ghost/canterville ghost", "55|a woman of no importance/woman of no importance", "60|de profundis/the ballad of reading gaol/ballad of reading gaol",
      "70|the nightingale and the rose/nightingale and the rose", "82|lord arthur saviles crime", "88|a house of pomegranates/the star-child/the star child", "90|the decay of lying/the soul of man under socialism", "92|the remarkable rocket", "95|vera/the duchess of padua"
    ] },
    { cat: "books", q: "Name a famous Russian writer.", a: [
      "3|tolstoy/leo tolstoy", "4|dostoevsky/dostoyevsky/fyodor dostoevsky", "8|chekhov/anton chekhov", "10|pushkin/alexander pushkin", "15|gogol/nikolai gogol", "30|solzhenitsyn", "35|nabokov/pasternak",
      "40|bulgakov/mikhail bulgakov/turgenev", "50|lermontov", "55|gorky/maxim gorky", "60|akhmatova/anna akhmatova", "70|mayakovsky", "78|tsvetaeva/brodsky", "80|goncharov", "82|sholokhov",
      "85|yesenin/zamyatin/bunin/mandelstam/krylov", "90|leskov/babel/strugatsky/pelevin", "92|platonov/grossman/kharms", "94|bely/shalamov", "95|sorokin", "96|ilf and petrov/karamzin", "98|ulitskaya/saltykov-shchedrin/garshin"
    ] },
    { cat: "books", q: "Name a French writer or philosopher.", a: [
      "4|camus/albert camus", "5|victor hugo/hugo", "8|sartre/jean-paul sartre", "10|voltaire/jules verne/verne", "12|descartes", "15|dumas/alexandre dumas", "18|saint-exupery/antoine de saint-exupery", "20|proust/moliere/rousseau",
      "25|flaubert", "28|de beauvoir/simone de beauvoir/beauvoir", "30|balzac/zola/baudelaire", "40|maupassant", "45|rimbaud", "50|montesquieu/foucault/pascal", "55|diderot/stendhal/montaigne", "60|la fontaine",
      "62|colette", "65|verlaine/derrida", "70|duras/houellebecq/gide/cocteau/rabelais/racine", "75|genet/ionesco/corneille", "78|barthes", "80|mallarme/apollinaire", "82|celine", "85|perec/sagan", "90|queneau", "94|yourcenar", "98|echenoz"
    ] },
    { cat: "science", q: "Name a part of the brain.", a: [
      "8|frontal lobe/cerebellum", "10|cortex/cerebral cortex", "12|hippocampus/amygdala", "15|cerebrum", "18|temporal lobe", "20|brainstem/brain stem", "25|parietal lobe/occipital lobe", "30|prefrontal cortex",
      "35|hypothalamus/thalamus", "40|corpus callosum/motor cortex", "42|visual cortex", "45|pituitary gland/pituitary", "50|medulla/medulla oblongata/limbic system", "55|pons/pineal gland", "62|basal ganglia/brocas area",
      "70|wernickes area", "72|somatosensory cortex", "75|midbrain", "85|cingulate cortex/insula/striatum/olfactory bulb", "90|nucleus accumbens/substantia nigra", "94|fornix/putamen/caudate/caudate nucleus", "96|septum", "97|globus pallidus"
    ] },
    { cat: "trains", q: "Name a part of a steam locomotive.", a: [
      "8|engine", "10|boiler/funnel/chimney/smokestack/wheels/wheel", "15|cab/driving wheels/driving wheel", "22|coal/brake/brakes", "25|firebox/tender", "30|piston/pistons/whistle/headlamp/headlight/water tank", "40|cylinder/cylinders",
      "45|connecting rod", "55|coupling rod/cowcatcher/pilot", "60|buffer/buffers/bogie", "65|regulator/smokebox", "70|safety valve/valve gear", "72|steam dome/dome", "78|injector", "82|sandbox/sand box", "85|crosshead/boiler tubes/tubes/firedoor/fire door/reverser/reversing lever",
      "88|superheater", "90|eccentric/blast pipe/blastpipe/lubricator", "92|cylinder cock/cylinder cocks", "94|walschaerts valve gear/walschaerts"
    ] },
    { cat: "art", q: "Name a famous painting.", a: [
      "2|mona lisa/the mona lisa", "4|starry night/the starry night", "8|the scream/scream", "12|the last supper/last supper", "15|girl with a pearl earring", "20|the persistence of memory/persistence of memory", "25|the birth of venus/birth of venus/guernica/sunflowers/the kiss",
      "30|the great wave/the great wave off kanagawa/great wave off kanagawa", "35|water lilies", "40|the night watch/night watch", "45|american gothic", "55|las meninas/nighthawks/impression sunrise/liberty leading the people", "60|the garden of earthly delights/garden of earthly delights",
      "65|wanderer above the sea of fog", "70|ophelia/the school of athens/school of athens/the treachery of images", "75|the hay wain/hay wain", "78|saturn devouring his son/les demoiselles davignon/the son of man/son of man", "80|a sunday afternoon on the island of la grande jatte/la grande jatte/the raft of the medusa/raft of the medusa",
      "82|the arnolfini portrait/arnolfini portrait", "85|the lady of shalott/lady of shalott", "88|the fighting temeraire/fighting temeraire/bal du moulin de la galette", "90|black square", "92|composition viii"
    ] },
    { cat: "art", q: "Name a famous artist.", a: [
      "3|van gogh/vincent van gogh/picasso/pablo picasso/da vinci/leonardo da vinci/leonardo", "5|monet/claude monet", "8|dali/salvador dali/michelangelo", "10|rembrandt", "12|frida kahlo/kahlo/warhol/andy warhol", "15|banksy",
      "20|klimt/gustav klimt", "25|munch/edvard munch/matisse/renoir", "28|vermeer", "30|caravaggio/degas/manet", "35|hokusai/turner", "38|gauguin", "40|magritte/goya/pollock/jackson pollock/basquiat/cezanne", "45|bosch/hieronymus bosch/toulouse-lautrec/chagall",
      "50|kandinsky/mondrian/constable", "55|egon schiele/schiele/francis bacon/modigliani/georgia okeeffe/hopper/edward hopper/yayoi kusama/kusama/hockney/seurat", "60|rothko", "65|bruegel", "70|mucha/alphonse mucha/lucian freud/sargent",
      "80|artemisia gentileschi/gentileschi/rossetti/millais", "82|redon/odilon redon", "85|de chirico/giorgio de chirico/hilma af klint/af klint/waterhouse", "90|gustave moreau/moreau/paula rego", "92|beksinski/leonora carrington/kathe kollwitz/kollwitz", "94|remedios varo/varo"
    ] },
    { cat: "anime", q: "Name an anime.", a: [
      "3|naruto", "4|one piece/dragon ball/dragon ball z", "5|attack on titan/pokemon", "6|death note/demon slayer", "8|my hero academia", "10|jujutsu kaisen", "12|bleach", "15|chainsaw man/fullmetal alchemist/fullmetal alchemist brotherhood",
      "20|spy x family/one punch man/spirited away/tokyo ghoul/hunter x hunter/sword art online", "25|neon genesis evangelion/evangelion/haikyuu/sailor moon/howls moving castle/fairy tail", "28|black clover", "30|cowboy bebop/your name/princess mononoke",
      "35|tokyo revengers", "40|dandadan/dr stone/kikis delivery service", "45|steins gate/steins;gate/akira/blue lock", "48|re zero/rezero", "50|berserk/frieren/oshi no ko/fruits basket", "55|monster/ghost in the shell/mob psycho 100/trigun/cyberpunk edgerunners/samurai champloo",
      "60|vinland saga/kaiju no 8", "65|violet evergarden/bocchi the rock/ouran high school host club", "75|perfect blue", "78|flcl/hells paradise/made in abyss", "80|paprika/nana", "85|mushishi", "88|serial experiments lain/lain/paranoia agent/ping pong the animation", "90|ergo proxy", "96|texhnolyze"
    ] },
    { cat: "places", q: "Name a city in France.", a: [
      "2|paris", "8|marseille", "10|lyon/nice", "15|toulouse/bordeaux", "25|strasbourg/nantes/lille/cannes", "30|montpellier", "38|calais", "40|grenoble/dijon/avignon/saint-tropez/saint tropez", "45|rennes", "50|reims/rouen/aix-en-provence/aix en provence",
      "55|annecy/orleans", "60|nimes/la rochelle/chamonix", "62|le havre/toulon/tours/metz", "65|le mans/lourdes", "68|nancy/brest", "70|saint-etienne/saint etienne/angers/amiens/caen/biarritz/carcassonne/colmar/dunkirk/dunkerque",
      "75|arles", "78|limoges/clermont-ferrand/clermont ferrand", "80|perpignan/besancon", "85|poitiers/mulhouse", "90|troyes/albi", "96|cahors/tarbes", "97|rodez"
    ] },
    { cat: "computers", q: "Name a Linux or terminal command.", a: [
      "5|ls/cd", "8|sudo", "12|rm", "15|cp/mv/mkdir/cat", "20|grep", "25|chmod/pwd", "28|touch/echo", "30|man/git", "32|ssh", "38|nano", "40|find/tar/curl/wget/vim/apt", "45|ps/kill/top", "55|head/tail",
      "60|chown", "62|history", "70|df/du/whoami/sort/htop", "78|awk/sed/diff", "80|wc/which", "82|ln/uniq/systemctl", "85|xargs/uname", "88|cut/dd", "90|tee/crontab/journalctl", "92|tr/lsblk", "94|nohup"
    ] },
    { cat: "computers", q: "Name an HTML tag.", a: [
      "5|div/p/paragraph", "8|a/html/anchor", "10|img/h1", "12|span/body", "15|ul/li/head", "18|title", "20|table/form/input/button", "25|script", "30|style/br", "35|link", "40|meta/nav/header/footer/strong", "45|em/hr",
      "50|section", "55|article/svg/label", "60|main/video/select", "62|aside/iframe/textarea/code", "65|audio", "70|canvas/pre", "75|blockquote", "78|figure", "82|details", "84|summary", "85|figcaption/picture", "88|dialog",
      "90|template/source/progress/abbr/time", "92|fieldset/mark", "94|legend/meter", "95|track/datalist", "96|slot", "99|wbr"
    ] }
  ];

  window.AP = window.AP || {};
  window.AP.rare = Q.map(function (r) {
    return { cat: r.cat, q: r.q, a: r.a.map(function (s) { var p = s.split("|"); return { score: +p[0], names: p[1].split("/") }; }) };
  });
})();
