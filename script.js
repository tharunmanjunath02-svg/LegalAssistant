function findLaw() {
  const text = document.getElementById("userInput").value.toLowerCase();
  const output = document.getElementById("output");
  const box = document.getElementById("resultBox");

  if (!text) {
    alert("Please describe the issue.");
    return;
  }

  box.classList.remove("hidden");

  const articles = new Set();
  const sections = new Set();
  const explanations = [];

  // Explanation generator (guarantees 5–6 lines)
  function explain(core, domain) {
    return [
      core,
      `The issue falls within the domain of ${domain} under Indian law.`,
      `Indian constitutional jurisprudence emphasizes protection in such matters.`,
      `Courts examine intent, impact, and legality while deciding such cases.`,
      `Any unreasonable restriction or abuse may attract constitutional scrutiny.`,
      `Hence, relevant legal provisions apply to safeguard individual rights.`
    ];
  }

  const rules = [

    // 1. Discrimination
    {
      keywords: ["caste","religion","race","colour","color","gender","biased","inequality","untouchability","tribe","minority"],
      articles: ["Article 14","Article 15","Article 17"],
      sections: ["IPC 504"],
      explanation: explain("Discrimination violates equality before law.","equality and non-discrimination")
    },

    // 2. Freedom of Speech
    {
      keywords: ["speech","expression","media","press","journalist","opinion","tweet","post","censorship","ban"],
      articles: ["Article 19(1)(a)"],
      sections: ["IPC 499","IPC 500"],
      explanation: explain("Freedom of speech is a fundamental democratic right.","free expression")
    },

    // 3. Right to Privacy
    {
      keywords: ["privacy","phone","data","surveillance","tracking","camera","recording","leak","personal data"],
      articles: ["Article 21 (Right to Privacy)"],
      sections: ["IT Act 2000"],
      explanation: explain("Right to privacy is protected as part of personal liberty.","informational autonomy")
    },

    // 4. Personal Liberty / Illegal Arrest
    {
      keywords: ["arrest","detention","custody","police","jail","lockup","illegal arrest","confined"],
      articles: ["Article 21","Article 22"],
      sections: ["CrPC Arrest Provisions"],
      explanation: explain("Personal liberty cannot be deprived without lawful procedure.","life and liberty")
    },

    // 5. Police Misconduct
    {
      keywords: ["police brutality","custodial","beaten","torture","misconduct","abuse of power"],
      articles: ["Article 21"],
      sections: ["IPC 330","IPC 331"],
      explanation: explain("Police excess violates human dignity and rule of law.","state accountability")
    },

    // 6. Women Safety
    {
      keywords: ["woman","female","sexual","harassment","molestation","stalking","eve teasing","outraging modesty"],
      articles: ["Article 14","Article 21"],
      sections: ["IPC 354","POSH Act"],
      explanation: explain("Women have a right to dignity and bodily integrity.","gender justice")
    },

    // 7. Workplace Harassment
    {
      keywords: ["workplace","office","boss","colleague","posh","employment harassment"],
      articles: ["Article 14","Article 21"],
      sections: ["POSH Act"],
      explanation: explain("Safe working environment is a constitutional requirement.","employment dignity")
    },

    // 8. Ragging
    {
      keywords: ["ragging","college","senior","junior","hostel","campus","humiliate"],
      articles: ["Article 21"],
      sections: ["UGC Anti-Ragging Regulations"],
      explanation: explain("Ragging violates dignity and mental well-being of students.","educational safety")
    },

    // 9. Criminal Intimidation
    {
      keywords: ["threat","threatened","intimidate","blackmail","coerce","fear"],
      articles: [],
      sections: ["IPC 506"],
      explanation: explain("Threatening behaviour attracts criminal liability.","personal security")
    },

    // 10. Assault / Physical Harm
    {
      keywords: ["hit","beat","assault","attack","injured","violence"],
      articles: ["Article 21"],
      sections: ["IPC 323","IPC 324"],
      explanation: explain("Physical harm violates bodily integrity.","physical safety")
    },

    // 11. Cyber Crime
    {
      keywords: ["online","cyber","hack","fake profile","impersonation","phishing","scam"],
      articles: ["Article 19","Article 21"],
      sections: ["IT Act 2000"],
      explanation: explain("Cyber crimes affect privacy and reputation.","digital safety")
    },

    // 12. Defamation
    {
      keywords: ["defame","false allegation","reputation","character assassination"],
      articles: ["Article 19"],
      sections: ["IPC 499","IPC 500"],
      explanation: explain("Reputation is protected as part of dignity.","reputational rights")
    },

    // 13. Freedom of Religion
    {
      keywords: ["religion","temple","mosque","church","faith","religious practice"],
      articles: ["Article 25"],
      sections: [],
      explanation: explain("Freedom of religion is constitutionally guaranteed.","religious liberty")
    },

    // 14. Child Rights
    {
      keywords: ["child","minor","juvenile","child labour","abuse","underage"],
      articles: ["Article 21A","Article 24"],
      sections: ["Juvenile Justice Act"],
      explanation: explain("Children are entitled to special protection.","child welfare")
    },

    // 15. Right to Education
    {
      keywords: ["education","school admission","fees","denied admission"],
      articles: ["Article 21A"],
      sections: [],
      explanation: explain("Education is a fundamental right for children.","educational access")
    },

    // 16. Freedom of Assembly
    {
      keywords: ["protest","rally","demonstration","assembly","gathering"],
      articles: ["Article 19(1)(b)"],
      sections: [],
      explanation: explain("Peaceful assembly is constitutionally protected.","democratic participation")
    },

    // 17. Property Rights
    {
      keywords: ["property","land","house","eviction","acquisition"],
      articles: ["Article 300A"],
      sections: [],
      explanation: explain("Property cannot be deprived without authority of law.","property rights")
    },

    // 18. Environmental Protection
    {
      keywords: ["pollution","environment","forest","river","waste","climate"],
      articles: ["Article 21","Article 48A"],
      sections: ["Environment Protection Act"],
      explanation: explain("Clean environment is part of right to life.","environmental justice")
    },

    // 19. Consumer Rights
    {
      keywords: ["consumer","fraud","defective","service","product","refund"],
      articles: [],
      sections: ["Consumer Protection Act"],
      explanation: explain("Consumers are protected against unfair trade practices.","consumer welfare")
    },

    // 20. Electoral Rights
    {
      keywords: ["vote","election","ballot","campaign","polling"],
      articles: ["Article 326"],
      sections: ["Representation of People Act"],
      explanation: explain("Voting rights are central to democracy.","electoral integrity")
    },

    // 21. Freedom of Movement
    {
      keywords: ["travel","movement","restricted","curfew","blocked"],
      articles: ["Article 19(1)(d)"],
      sections: [],
      explanation: explain("Citizens have freedom of movement.","personal mobility")
    },

    // 22. Right Against Exploitation
    {
      keywords: ["bonded labour","forced labour","trafficking","exploitation"],
      articles: ["Article 23"],
      sections: ["IPC 370"],
      explanation: explain("Exploitation is constitutionally prohibited.","human dignity")
    },

    // 23. Healthcare Negligence
    {
      keywords: ["hospital","doctor","medical negligence","treatment denied"],
      articles: ["Article 21"],
      sections: [],
      explanation: explain("Healthcare is part of right to life.","medical responsibility")
    },

    // 24. Government Accountability
    {
      keywords: ["government failure","public authority","corruption","misuse of power"],
      articles: ["Article 14"],
      sections: ["Prevention of Corruption Act"],
      explanation: explain("State actions must be fair and accountable.","rule of law")
    },

    // 25. Freedom of Trade
    {
      keywords: ["business","trade","license","ban business","shutdown"],
      articles: ["Article 19(1)(g)"],
      sections: [],
      explanation: explain("Citizens have freedom to carry on trade.","economic liberty")
    },

    // 26. Right to Information
    {
      keywords: ["information","rti","government data","records"],
      articles: ["Article 19"],
      sections: ["RTI Act"],
      explanation: explain("Transparency is essential for democracy.","right to know")
    },

    // 27. Contempt / Judiciary
    {
      keywords: ["court","judge","contempt","judicial order"],
      articles: ["Article 129"],
      sections: ["Contempt of Courts Act"],
      explanation: explain("Judicial authority must be respected.","judicial independence")
    },

    // 28. Prisoner Rights
    {
      keywords: ["prisoner","jail rights","inmate","custody abuse"],
      articles: ["Article 21"],
      sections: [],
      explanation: explain("Prisoners retain basic human rights.","custodial justice")
    },

    // 29. Freedom from Arbitrary Action
    {
      keywords: ["arbitrary","unfair","without reason","no notice"],
      articles: ["Article 14"],
      sections: [],
      explanation: explain("State action must be non-arbitrary.","administrative fairness")
    },

    // 30. Right to Dignity
    {
      keywords: ["humiliation","insult","mental torture","harassed"],
      articles: ["Article 21"],
      sections: ["IPC 504"],
      explanation: explain("Human dignity is intrinsic to right to life.","personal dignity")
    }

  ];

  let matched = false;

  rules.forEach(rule => {
    if (rule.keywords.some(k => text.includes(k))) {
      matched = true;
      rule.articles.forEach(a => articles.add(a));
      rule.sections.forEach(s => sections.add(s));
      rule.explanation.forEach(e => explanations.push(e));
    }
  });

  if (!matched) {
    explanations.push(
      "The issue may involve legal concerns but lacks sufficient details.",
      "Indian law requires factual clarity to identify specific violations.",
      "Multiple legal domains may be involved depending on circumstances.",
      "Legal analysis depends on intent, impact, and procedure.",
      "Further information would enable precise legal mapping."
    );
  }

  output.innerHTML = `
    <h4>1. Relevant Indian Constitutional Articles Violated</h4>
    <ul>${[...articles].map(a => `<li>${a}</li>`).join("")}</ul>

    <h4>2. Applicable IPC Sections / Special Acts</h4>
    <ul>${[...sections].map(s => `<li>${s}</li>`).join("")}</ul>

    <h4>3. Explanation</h4>
    <ul>${explanations.map(e => `<li>${e}</li>`).join("")}</ul>

    <p><b>Disclaimer:</b> This system provides legal information for educational purposes only.</p>
  `;
}
