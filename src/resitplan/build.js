const fs=require("fs");
const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell,WidthType,ShadingType,BorderStyle,LevelFormat,AlignmentType,ExternalHyperlink,Footer}=require("docx");
const F="Cambria", NAVY="14294B", TEAL="1F7A8C";
const r=(t,o={})=>new TextRun({text:t,font:F,size:24,...o});
const p=(kids,o={})=>new Paragraph({children:Array.isArray(kids)?kids:[r(kids)],spacing:{after:60},...o});
const h=(t)=>new Paragraph({children:[r(t,{bold:true,size:28,color:TEAL})],spacing:{before:160,after:60},keepNext:true});
const link=(u)=>new ExternalHyperlink({link:"https://"+u,children:[r(u,{color:TEAL,underline:{}})]});
const b=(kids,ref="bul")=>new Paragraph({children:Array.isArray(kids)?kids:[r(kids)],numbering:{reference:ref,level:0},spacing:{after:40}});
const bd={style:BorderStyle.SINGLE,size:4,color:"BFC8D6"};
const cell=(kids,w,fill)=>new TableCell({width:{size:w,type:WidthType.DXA},borders:{top:bd,bottom:bd,left:bd,right:bd},
  shading:fill?{type:ShadingType.CLEAR,color:"auto",fill}:undefined,margins:{top:50,bottom:50,left:100,right:100},
  children:[new Paragraph({children:Array.isArray(kids)?kids:[r(kids)]})]});
const rows=[["Morning","Timed application practice: one or two practice sets, about 1 minute per question."],
["Late morning","Fix your misses. Find the slide, then write one line on why your answer lost."],
["Afternoon","Reread only the lectures you missed and talk through their Socratic questions. Then take the next week's practice set."],
["Evening","Light recall only: Kahoot, flashcards, your notes. Save the hard sets for the morning."],
["Before bed","Pick three misses from today to check first thing tomorrow."]];
const W1=1900,W2=8180;
const table=new Table({width:{size:W1+W2,type:WidthType.DXA},columnWidths:[W1,W2],rows:
 rows.map(([a,c])=>new TableRow({cantSplit:true,children:[cell([r(a,{bold:true,color:NAVY})],W1,"EAF2F4"),cell(c,W2)]}))});
const kids=[
 new Paragraph({children:[r("Resit Week Plan: Systems 4",{bold:true,size:40,color:NAVY})],spacing:{after:40}}),
 p([r("Dr. Renae Azziz, Board Review Strategist, SGU SVM",{italics:true,color:TEAL})],{spacing:{after:120}}),
 p("You know more than your score shows. Most resit misses come from choosing a good answer when the question wanted the best one, so this plan puts application practice first and rereading second."),
 h("1. Test first, then read"),
 b([r("Before you reread a week, take its practice set: "),link("svmsgu.github.io/T4-Weekly-Practice")]),
 b("Use your score by lecture. Reread the lectures where you missed questions, then answer their Socratic Study Questions out loud without notes. Skim the rest."),
 b([r("When a module's weeks are done, take its module exam: "),link("svmsgu.github.io/T4-Practice-Exams")]),
 h("2. Your daily routine"),
 table,
 h("3. On every question"),
 b("Read the last line of the stem first, then cover the options and predict the answer.","num"),
 b("Down to two? Name the one word in the stem that breaks the tie.","num"),
 b("If the stem describes an image, capnogram, or ECG, sketch it before you look at the options.","num"),
 b("Keep your first answer unless a specific clue in the stem proves it wrong. Star every answer you change.","num"),
 h("4. Keep a miss log"),
 p("Tag every miss, and after two days count the tags. The biggest pile tells you where to spend your time."),
 b([r("Didn't know it: ",{bold:true}),r("reread that lecture.")]),
 b([r("Misread it: ",{bold:true}),r("read the last line first.")]),
 b([r("Picked second best: ",{bold:true}),r("use the step 3 tie-breaker and that lecture's Socratic questions.")]),
 b([r("Changed my answer: ",{bold:true}),r("keep your first answer unless the stem proves it wrong.")]),
 h("5. Mix it up at the end"),
 p([r("In the last few days, take the Resit Mock Exam (two timed blocks of 65, like the real exam), then the Described, Not Shown set and the Weekend Case Practice sets. All are linked here: "),link("svmsgu.github.io/T4-Weekly-Practice/resit.html"),r(". The night before, do a light review and sleep.")]),
 
 h("Take care of yourself"),
 p("This week is hard. Eat, sleep, and take a short break every 90 minutes. If you need to talk it through, stop by my office. SGU's counseling services are there for you too."),
];
const doc=new Document({creator:"Dr. Renae Azziz",lastModifiedBy:"Dr. Renae Azziz",title:"Resit Week Plan",
 styles:{default:{document:{run:{font:F,size:24}}}},
 numbering:{config:[{reference:"bul",levels:[{level:0,format:LevelFormat.BULLET,text:"•",alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:360,hanging:260}}}}]},
  {reference:"num",levels:[{level:0,format:LevelFormat.DECIMAL,text:"%1.",alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:360,hanging:300}}}}]}]},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1000,bottom:900,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(buf=>fs.writeFileSync("raw.docx",buf));
