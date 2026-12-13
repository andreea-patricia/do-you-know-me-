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
    ] }
  ];

  window.AP = window.AP || {};
  window.AP.rare = Q.map(function (r) {
    return { cat: r.cat, q: r.q, a: r.a.map(function (s) { var p = s.split("|"); return { score: +p[0], names: p[1].split("/") }; }) };
  });
})();
