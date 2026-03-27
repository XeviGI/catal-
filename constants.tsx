
import { Competency, Cycle } from './types';

export const CATEGORY_TAGS = [
  'Comprensió oral', 'Expressió oral', 'Comprensió lectora', 'Expressió escrita', 'Literatura', 'Gramàtica', 'Ortografia', 'Projecte', 'Altres'
];

export const LLENGUA_CS_COMPETENCIES: Competency[] = [
  {
    id: 'CE1',
    title: 'Competència específica 1: Prendre consciència de la diversitat lingüística i cultural a partir del reconeixement de les llengües de l’alumnat i la realitat plurilingüe i pluricultural per afavorir la transferència lingüística, identificar i rebutjar estereotips i prejudicis lingüístics i culturals i valorar aquesta diversitat com a font de riquesa cultural.',
    description: 'Prendre consciència de la diversitat lingüística i cultural a partir del reconeixement de les llengües de l’alumnat i la realitat plurilingüe i pluricultural per afavorir la transferència lingüística, identificar i rebutjar estereotips i prejudicis lingüístics i culturals i valorar aquesta diversitat com a font de riquesa cultural.',
    color: 'bg-blue-100 text-blue-800',
    criteria: [
      { id: '1.1', description: 'Identificar les diferents llengües de l’entorn, inclosa la llengua de signes, i les seves variants dialectals, a través de la descripció i interpretació de les característiques fonamentals de les del seu entorn geogràfic, així com alguns trets dels dialectes i llengües familiars de l’alumnat.' },
      { id: '1.2', description: 'Detectar i rebutjar, amb autonomia creixent i en contextos diversos, prejudicis i estereotips lingüístics, de gènere i culturals freqüents.' },
      { id: '1.3', description: 'Descriure, analitzar i valorar la pluralitat lingüística del món com a font de riquesa cultural, a partir de l’observació i comprensió de la realitat.' }
    ]
  },
  {
    id: 'CE2',
    title: 'Competència específica 2: Comprendre i interpretar textos orals i multimodals, i identificar el sentit general i la informació més rellevant, valorant, de manera progressivament autònoma, aspectes formals i de contingut bàsics per construir coneixement, formar-se opinió i eixamplar les possibilitats de gaudi i lleure.',
    description: 'Comprendre i interpretar textos orals i multimodals, i identificar el sentit general i la informació més rellevant, valorant, de manera progressivament autònoma, aspectes formals i de contingut bàsics per construir coneixement, formar-se opinió i eixamplar les possibilitats de gaudi i lleure.',
    color: 'bg-emerald-100 text-emerald-800',
    criteria: [
      { id: '2.1', description: 'Extreure i interpretar informació rellevant de produccions orals i multimodals formals provinents de diferents mitjans i situacions.' },
      { id: '2.2', description: 'Reconèixer en produccions orals i multimodals formals les idees principals i les secundàries, els missatges explícits i implícits, valorar-ne el contingut i la forma (elements no verbals).' }
    ]
  },
  {
    id: 'CE3',
    title: 'Competència específica 3: Produir textos orals i multimodals amb coherència, claredat i registre adequats, atenent les convencions pròpies dels diferents gèneres discursius, i participar en interaccions orals variades, amb autonomia, per expressar idees, sentiments, emocions i conceptes, construir coneixement i establir vincles personals.',
    description: 'Produir textos orals i multimodals amb coherència, claredat i registre adequats, atenent les convencions pròpies dels diferents gèneres discursius, i participar en interaccions orals variades, amb autonomia, per expressar idees, sentiments, emocions i conceptes, construir coneixement i establir vincles personals.',
    color: 'bg-amber-100 text-amber-800',
    criteria: [
      { id: '3.1', description: 'Produir textos orals i multimodals de manera autònoma, coherent i fluida, amb preparació prèvia, en contextos formals senzills amb adequació de l’entonació, el to de veu i el gest a la situació i ús correcte de recursos verbals i no verbals amb suports audiovisuals.' },
      { id: '3.2', description: 'Participar en interaccions orals espontànies i reglades, i respectar les normes de la cortesia lingüística, integrant en el propi discurs les opinions i punts de vista dels altres participants, i utilitzant el registre adequat i aplicant estratègies d\'escolta activa i de gestió conversacional.' }
    ]
  },
  {
    id: 'CE4',
    title: 'Competència específica 4: Comprendre i interpretar textos escrits i multimodals, reconeixent el sentit global, les idees principals i la informació implícita i explícita, i realitzant, de manera progressivament autònoma, reflexions elementals sobre aspectes formals i de contingut, per construir coneixement, i respondre a necessitats i interessos comunicatius diversos.',
    description: 'Comprendre i interpretar textos escrits i multimodals, reconeixent el sentit global, les idees principals i la informació implícita i explícita, i realitzant, de manera progressivament autònoma, reflexions elementals sobre aspectes formals i de contingut, per construir coneixement, i respondre a necessitats i interessos comunicatius diversos.',
    color: 'bg-rose-100 text-rose-800',
    criteria: [
      { id: '4.1', description: 'Llegir tot tipus de textos de manera silenciosa i en veu alta amb bona fluïdesa (velocitat, precisió en el reconeixement de les paraules, ritme, fraseig i entonació).' },
      { id: '4.2', description: 'Comprendre textos escrits i multimodals progressivament complexos, a través de la identificació del sentit global i la informació rellevant, amb l’ajuda d\'elements gràfics, textuals i paratextuals, utilitzant l’estructura i el format de cada gènere textual, i també estratègies bàsiques de comprensió, més enllà de la interpretació literal.' },
      { id: '4.3', description: 'Valorar, de manera acompanyada, el contingut i aspectes formals i paratextuals en textos escrits i multimodals, avaluant la seva qualitat, la fiabilitat i la seva idoneïtat en funció del propòsit de lectura.' }
    ]
  },
  {
    id: 'CE5',
    title: 'Competència específica 5: Produir textos escrits i multimodals, amb adequació, coherència i cohesió, i aplicant estratègies elementals de planificació, redacció, revisió, correcció i edició, amb regulació dels iguals i autoregulació progressivament autònoma i atenent les convencions pròpies del gènere discursiu triat, per construir coneixement i donar resposta de manera informada, eficaç i creativa a demandes comunicatives concretes.',
    description: 'Produir textos escrits i multimodals, amb adequació, coherència i cohesió, i aplicant estratègies elementals de planificació, redacció, revisió, correcció i edició, amb regulació dels iguals i autoregulació progressivament autònoma i atenent les convencions pròpies del gènere discursiu triat, per construir coneixement i donar resposta de manera informada, eficaç i creativa a demandes comunicatives concretes.',
    color: 'bg-cyan-100 text-cyan-800',
    criteria: [
      { id: '5.1', description: 'Redactar textos escrits i multimodals, de tipus divers, amb suports puntuals, a través de la selecció del model discursiu que millor respongui a cada situació comunicativa, progressant en l\'ús de les normes gramaticals i ortogràfiques bàsiques, amb adequació, coherència, cohesió i correcció lingüística.' },
      { id: '5.2', description: 'Aplicar estratègies de planificació, redacció, revisió i edició de textos, de forma autònoma, amb ús de bastides si s’escau, de manera individual o grupal.' }
    ]
  },
  {
    id: 'CE6',
    title: 'Competència específica 6: Cercar, seleccionar i contrastar informació procedent de diverses fonts, de forma planificada i de manera progressivament autònoma, avaluant la seva fiabilitat, reconeixent alguns riscos de manipulació i desinformació, i adoptant un punt de vista personal i respectuós amb la propietat intel·lectual, per transformar aquesta informació en coneixement i comunicar-la de manera creativa.',
    description: 'Cercar, seleccionar i contrastar informació procedent de diverses fonts, de forma planificada i de manera progressivament autònoma, avaluant la seva fiabilitat, reconeixent alguns riscos de manipulació i desinformació, i adoptant un punt de vista personal i respectuós amb la propietat intel·lectual, per transformar aquesta informació en coneixement i comunicar-la de manera creativa.',
    color: 'bg-orange-100 text-orange-800',
    criteria: [
      { id: '6.1', description: 'Aplicar estratègies de cerca d’informació (localització, selecció i contrast) en diferents fonts, incloses les digitals, sobre temes d’interès personal, ecològic i social, de forma progressivament autònoma, a la xarxa i a les biblioteques, valorant-ne críticament el resultat.' },
      { id: '6.2', description: 'Comunicar de forma creativa i respectant els drets de la propietat intel·lectual, els resultats d\'un procés d\'investigació senzill, individual o grupal, sobre temes d’interès personal, ecològic i social que incloguin els Objectius de Desenvolupament Sostenible.' },
      { id: '6.3', description: 'Adoptar hàbits d\'ús crític, segur, sostenible i saludable de les tecnologies digitals, de forma progressivament autònoma, en relació amb la fiabilitat i la verificació de les fonts, la credibilitat de la informació i la comunicació a l’entorn immediat i a la xarxa.' }
    ]
  },
  {
    id: 'CE7',
    title: 'Competència específica 7: Seleccionar i llegir de manera autònoma obres diverses com a font de plaer i coneixement, configurant un itinerari lector que s\'enriqueixi progressivament pel que fa a diversitat, complexitat i qualitat de les obres, i compartir experiències de lectura, per construir la pròpia identitat lectora i gaudir de la dimensió social de la lectura.',
    description: 'Seleccionar i llegir de manera autònoma obres diverses com a font de plaer i coneixement, configurant un itinerari lector que s\'enriqueixi progressivament pel que fa a diversitat, complexitat i qualitat de les obres, i compartir experiències de lectura, per construir la pròpia identitat lectora i gaudir de la dimensió social de la lectura.',
    color: 'bg-indigo-100 text-indigo-800',
    criteria: [
      { id: '7.1', description: 'Llegir de manera autònoma textos de diversos autors i autores que s\'adeqüin als seus gustos i interessos, seleccionats amb criteri propi, progressant en la construcció de la seva identitat lectora.' },
      { id: '7.2', description: 'Compartir lectures per mitjà de recomanacions, presentacions i a partir d’interaccions orals, per mitjans analògics i digitals, mitjançant la biblioteca d’aula i de centre, per expressar gustos i interessos, valorar les obres de forma crítica i sentir-se membre d’una comunitat lectora.' }
    ]
  },
  {
    id: 'CE8',
    title: 'Competència específica 8: Llegir, interpretar i analitzar, de manera progressivament autònoma, obres o fragments literaris adequats, establint relacions entre ells i identificant el gènere literari i les seves convencions fonamentals, per reconèixer la literatura com a manifestació artística i font de plaer, coneixement i inspiració per a la creació de textos d’intenció literària.',
    description: 'Llegir, interpretar i analitzar, de manera progressivament autònoma, obres o fragments literaris adequats, establint relacions entre ells i identificant el gènere literari i les seves convencions fonamentals, per reconèixer la literatura com a manifestació artística i font de plaer, coneixement i inspiració per a la creació de textos d’intenció literària.',
    color: 'bg-fuchsia-100 text-fuchsia-800',
    criteria: [
      { id: '8.1', description: 'Escoltar i llegir de manera acompanyada textos literaris adequats a la seva edat, d’autors i autores reconeguts, relacionant-los en funció dels temes i aspectes elementals del gènere literari, i interpretantlos, valorant-los i relacionant-los amb altres manifestacions artístiques i culturals de manera progressivament autònoma.' },
      { id: '8.2', description: 'Produir, de manera progressivament autònoma, textos individuals o col·lectius amb intenció literària, emprant diversitat de recursos literaris de manera original, en diferents suports, i complementant-los amb altres llenguatges artístics.' }
    ]
  },
  {
    id: 'CE9',
    title: 'Competència específica 9: Reflexionar de forma guiada sobre el llenguatge i reconèixer i usar els repertoris lingüístics personals, a partir de processos de comprensió i producció de textos orals, escrits, utilitzant la terminologia elemental adequada, per iniciar-se en el desenvolupament de la consciència lingüística i millorar les destreses en la posada en pràctica d’aquests processos.',
    description: 'Reflexionar de forma guiada sobre el llenguatge i reconèixer i usar els repertoris lingüístics personals, a partir de processos de comprensió i producció de textos orals, escrits, utilitzant la terminologia elemental adequada, per iniciar-se en el desenvolupament de la consciència lingüística i millorar les destreses en la posada en pràctica d’aquests processos.',
    color: 'bg-pink-100 text-pink-800',
    criteria: [
      { id: '9.1', description: 'Formular generalitzacions sobre aspectes bàsics del funcionament de la llengua de manera acompanyada, formulant hipòtesis i buscant exemples similars i contraris, a partir de l’experimentació amb les paraules, els enunciats i els textos, en un procés acompanyat de producció o comprensió de textos en contextos significatius.' },
      { id: '9.2', description: 'Revisar i millorar els textos propis i aliens i esmenar alguns problemes de comprensió i producció, de manera progressivament autònoma, a partir de la reflexió metalingüística i usant la terminologia bàsica adequada.' }
    ]
  },
  {
    id: 'CE10',
    title: 'Competència específica 10: Utilitzar un llenguatge no discriminatori i desterrar els abusos de poder a traves de la paraula, per afavorir un ús eficaç, ètic i democràtic del llenguatge, i posar al servei de la convivència democràtica, la resolució dialogada dels conflictes i la igualtat de drets de totes les persones, les propies pràctiques comunicatives.',
    description: 'Utilitzar un llenguatge no discriminatori i desterrar els abusos de poder a traves de la paraula, per afavorir un ús eficaç, ètic i democràtic del llenguatge, i posar al servei de la convivència democràtica, la resolució dialogada dels conflictes i la igualtat de drets de totes les persones, les propies pràctiques comunicatives.',
    color: 'bg-teal-100 text-teal-800',
    criteria: [
      { id: '10.1', description: 'Rebutjar els usos lingüístics discriminatoris i els abusos de poder a través de la paraula identificats mitjançant la reflexió grupal acompanyada sobre diferents aspectes, verbals i no verbals, que regeixen la comunicació, tenint en compte la perspectiva de gènere.' },
      { id: '10.2', description: 'Utilitzar, amb l’acompanyament i planificació necessaris, estratègies bàsiques per a la deliberació argumentada i la gestió dialogada de conflictes, proposant solucions creatives.' }
    ]
  }
];

export const AREAS = ['Llengua Catalana', 'Matemàtiques', 'Medi Natural', 'Medi Social', 'Llengua Castellana', 'Anglès', 'Educació Física', 'Educació Artística', 'Valors'];

export const TRIMESTERS = [
  { id: 1, name: '1r Trimestre' },
  { id: 2, name: '2n Trimestre' },
  { id: 3, name: '3r Trimestre' }
];

export const COMPETENCIES_DATA: Record<Cycle, Competency[]> = {
  'CS': LLENGUA_CS_COMPETENCIES
};

export const GAS_SCRIPT_TEMPLATE = `
/**
 * PONT DE CONNEXIÓ LLENGUA CATALANA (v4 - Unificat)
 * Llegeix la llista d'alumnes de la pestanya 'Alumnes' (Columna A).
 * Escriu les dades d'avaluació a 'Notas_Activitats' i 'Graella_Competencies'.
 */

function doGet(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Alumnes");
  
  if (!sheet) {
    return ContentService.createTextOutput(JSON.stringify({
      error: "No s'ha trobat la pestanya 'Alumnes'. Crea-la per importar els noms.",
      students: []
    })).setMimeType(ContentService.MimeType.JSON);
  }
  
  var values = sheet.getDataRange().getValues();
  var students = [];
  
  for (var i = 1; i < values.length; i++) {
    var name = values[i][0];
    if (name && name.toString().trim() !== "") {
      students.push({
        id: "sheet-" + i, 
        name: name.toString().trim()
      });
    }
  }
  
  return ContentService.createTextOutput(JSON.stringify({students: students}))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var logSheet = ss.getSheetByName("LOGS") || ss.insertSheet("LOGS");
  
  try {
    var payload = e.postData.contents;
    var data = JSON.parse(payload);
    
    // 1. PESTANYA QUADERN DE NOTES
    var sheetNotes = ss.getSheetByName("Notas_Activitats") || ss.insertSheet("Notas_Activitats");
    sheetNotes.clear();
    
    var headerNotes = ["Alumne/a", "NOTA FINAL"];
    data.activities.forEach(function(act) {
      headerNotes.push(act.unit + " | " + act.name);
    });
    sheetNotes.appendRow(headerNotes);
    
    var rowsNotes = data.students.map(function(student) {
      var row = [student.name, data.calculatedFinals[student.id]];
      data.activities.forEach(function(act) {
        var grade = data.grades.find(function(g) { 
          return g.studentId === student.id && g.activityId === act.id;
        });
        row.push(grade ? grade.value : "");
      });
      return row;
    });
    if (rowsNotes.length > 0) sheetNotes.getRange(2, 1, rowsNotes.length, headerNotes.length).setValues(rowsNotes);

    // 2. PESTANYA GRAELLA COMPETÈNCIES (0-4)
    var sheetComp = ss.getSheetByName("Graella_Competencies") || ss.insertSheet("Graella_Competencies");
    sheetComp.clear();
    
    var headerComp = ["Alumne/a", "Trimestre", "Àrea"];
    var critIds = [];
    data.assessments.forEach(function(a) { if (critIds.indexOf(a.criterionId) === -1) critIds.push(a.criterionId); });
    critIds.sort();
    critIds.forEach(function(id) { headerComp.push("Crit. " + id); });
    sheetComp.appendRow(headerComp);
    
    var rowsComp = [];
    data.students.forEach(function(student) {
      [1, 2, 3].forEach(function(trim) {
        var row = [student.name, "T" + trim, "Llengua Catalana"];
        var hasData = false;
        critIds.forEach(function(cId) {
          var val = data.assessments.find(function(a) { 
            return a.studentId === student.id && a.criterionId === cId && a.trimester === trim; 
          });
          row.push(val ? val.grade : "");
          if (val) hasData = true;
        });
        if (hasData) rowsComp.push(row);
      });
    });
    
    if (rowsComp.length > 0) sheetComp.getRange(2, 1, rowsComp.length, headerComp.length).setValues(rowsComp);

    return ContentService.createTextOutput(JSON.stringify({status: "success"}))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    logSheet.appendRow([new Date(), "ERROR: " + err.toString()]);
    return ContentService.createTextOutput(JSON.stringify({status: "error", message: err.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
`;
