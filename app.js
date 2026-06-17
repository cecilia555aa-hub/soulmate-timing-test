const questions = [
  {
    tag: "基础信息",
    title: "你现在的感情状态更接近哪一种？",
    hint: "这会影响系统对“机会窗口”和“准备度”的判断。",
    answers: [
      ["单身，正在慢慢观察", { chance: 8, ready: 8, open: 6 }],
      ["有暧昧对象，但还不确定", { chance: 14, ready: 4, open: 8 }],
      ["刚结束一段关系", { calm: -8, ready: -10, open: -2 }],
      ["已经在关系里，想确认契合度", { chance: 4, ready: 12, calm: 8 }]
    ]
  },
  {
    tag: "生活节奏",
    title: "最近三个月，你认识新朋友的频率是？",
    hint: "缘分不只靠等待，也和你出现在世界里的频率有关。",
    answers: [
      ["几乎没有新社交", { chance: -12, open: -5 }],
      ["偶尔认识一两个人", { chance: 2, open: 3 }],
      ["每月都有新的圈子或活动", { chance: 14, open: 10 }],
      ["我本来就处在高流动社交里", { chance: 22, open: 8, calm: -2 }]
    ]
  },
  {
    tag: "内在状态",
    title: "当你遇到喜欢的人时，通常会怎么做？",
    hint: "主动性会缩短相遇后的推进时间。",
    answers: [
      ["先观察，确定安全再靠近", { calm: 8, ready: 3 }],
      ["会释放一点信号，看对方回应", { open: 8, chance: 8 }],
      ["我会比较直接地表达兴趣", { open: 14, chance: 12 }],
      ["容易紧张退缩，事后反复想", { open: -8, calm: -6 }]
    ]
  },
  {
    tag: "爱之语言",
    title: "你最容易被哪种表达打动？",
    hint: "这会帮助结果描述你的关系识别方式。",
    answers: [
      ["稳定陪伴和高质量相处", { ready: 10, calm: 8, style: "陪伴" }],
      ["真诚赞美和清楚表达", { open: 8, style: "表达" }],
      ["实际照顾和行动兑现", { ready: 8, calm: 6, style: "行动" }],
      ["礼物、仪式感和被记住", { open: 6, chance: 3, style: "仪式" }]
    ]
  },
  {
    tag: "择偶标准",
    title: "你的理想关系标准现在是？",
    hint: "标准越清晰越能筛选，但过窄也会减少机会。",
    answers: [
      ["我知道底线，也愿意留空间", { ready: 14, calm: 10, chance: 6 }],
      ["标准很多，最好每项都匹配", { ready: 5, chance: -8 }],
      ["看感觉，暂时不想列条件", { open: 10, ready: -2 }],
      ["还在摸索自己真正想要什么", { ready: -6, calm: 2 }]
    ]
  },
  {
    tag: "关系准备",
    title: "如果下个月出现合适的人，你的第一反应会是？",
    hint: "准备度越高，预测时间越靠前。",
    answers: [
      ["可以认真了解，我准备好了", { ready: 20, open: 8 }],
      ["有点期待，但会慢慢来", { ready: 8, calm: 7 }],
      ["可能会慌，我还有很多事没处理", { ready: -12, calm: -4 }],
      ["我现在更想专注自己", { ready: -16, chance: -4 }]
    ]
  },
  {
    tag: "情绪模式",
    title: "你在关系里最常见的担心是？",
    hint: "稳定感影响你能不能看见真正合适的人。",
    answers: [
      ["害怕不被坚定选择", { calm: -9, ready: -3 }],
      ["害怕失去自由和边界", { calm: -4, ready: -4 }],
      ["担心现实条件不允许", { chance: -5, calm: -3 }],
      ["我大多能沟通和调节", { calm: 16, ready: 8 }]
    ]
  },
  {
    tag: "行动习惯",
    title: "你现在会主动为恋爱创造机会吗？",
    hint: "包括参加活动、让朋友介绍、认真使用社交软件等。",
    answers: [
      ["不会，主要顺其自然", { chance: -10 }],
      ["偶尔，但没有持续性", { chance: 2, open: 3 }],
      ["会，我愿意试不同渠道", { chance: 16, open: 10 }],
      ["会，而且我会复盘哪里合适", { chance: 18, ready: 10 }]
    ]
  },
  {
    tag: "时间能量",
    title: "你每周能留给约会和亲密关系的空间是？",
    hint: "现实时间越充足，关系越容易从遇见走向确认。",
    answers: [
      ["几乎没有，我很忙", { chance: -12, ready: -8 }],
      ["有一点，但需要提前安排", { chance: 2, ready: 4 }],
      ["比较稳定，每周都能留时间", { chance: 12, ready: 10 }],
      ["我愿意为合适的人调整节奏", { ready: 15, open: 8 }]
    ]
  },
  {
    tag: "直觉判断",
    title: "你相信“一眼特别”的感觉吗？",
    hint: "这里不是迷信，而是看你如何识别吸引力。",
    answers: [
      ["很相信，感觉来了很明显", { open: 12, chance: 4 }],
      ["相信，但需要时间验证", { ready: 10, calm: 10 }],
      ["不太相信，我更看长期相处", { calm: 12, ready: 8 }],
      ["我容易被感觉带跑", { open: 8, calm: -8 }]
    ]
  },
  {
    tag: "过去经验",
    title: "上一段重要感情给你留下了什么？",
    hint: "经验如果被整理过，会变成更好的选择力。",
    answers: [
      ["更知道自己要什么", { ready: 16, calm: 8 }],
      ["还没完全放下", { ready: -14, calm: -10 }],
      ["有些防备，但正在恢复", { ready: -4, calm: -2 }],
      ["没有明显影响，我状态轻松", { calm: 12, open: 7 }]
    ]
  },
  {
    tag: "近期愿望",
    title: "你希望下一段关系首先带给你什么？",
    hint: "答案会影响最终建议的表达重点。",
    answers: [
      ["安心和稳定", { ready: 10, calm: 12, wish: "稳定" }],
      ["新鲜感和共同探索", { open: 12, chance: 8, wish: "探索" }],
      ["被理解、被看见", { ready: 8, open: 6, wish: "理解" }],
      ["一起成长和规划未来", { ready: 14, calm: 7, wish: "未来" }]
    ]
  },
  {
    tag: "沟通方式",
    title: "当关系里出现误会时，你通常会怎么处理？",
    hint: "修复能力会影响一段关系能不能从心动走向稳定。",
    answers: [
      ["先冷静，再找机会讲清楚", { calm: 12, clarity: 12, ready: 6 }],
      ["会直接问清楚，但语气可能有点急", { initiative: 10, clarity: 6, calm: -3 }],
      ["倾向忍一忍，等对方自己发现", { calm: -4, clarity: -8, initiative: -6 }],
      ["容易陷入猜测，越想越乱", { calm: -12, clarity: -10, ready: -4 }]
    ]
  },
  {
    tag: "边界感",
    title: "你对亲密关系里的个人空间怎么看？",
    hint: "边界越清楚，越容易吸引到节奏匹配的人。",
    answers: [
      ["亲密和独立都重要，我会提前说明", { clarity: 16, calm: 8, ready: 8 }],
      ["希望多黏一点，最好经常确认彼此", { open: 8, calm: -5, clarity: -2 }],
      ["需要很多自由，不喜欢被安排", { clarity: 6, chance: -2, ready: -4 }],
      ["还不太确定自己的舒适距离", { clarity: -10, ready: -6 }]
    ]
  },
  {
    tag: "现实基础",
    title: "你现在的生活状态适合开始一段关系吗？",
    hint: "现实稳定度不是浪漫的反面，它会影响关系能否落地。",
    answers: [
      ["比较稳定，有余力经营关系", { ready: 14, calm: 10, chance: 6 }],
      ["有些忙，但愿意为重要的人调整", { ready: 8, initiative: 8, open: 6 }],
      ["变动很多，暂时只能随缘", { chance: -8, ready: -8, calm: -3 }],
      ["我正在处理压力，亲密关系会让我分心", { ready: -14, calm: -8 }]
    ]
  },
  {
    tag: "表达主动",
    title: "如果你觉得一个人值得了解，你会怎样推进？",
    hint: "主动性越稳定，相遇之后越不容易停在猜测里。",
    answers: [
      ["自然增加互动，给出明确但不压迫的信号", { initiative: 16, open: 10, clarity: 8 }],
      ["会等对方多一点动作，再决定要不要回应", { calm: 6, initiative: -4 }],
      ["我会直接提出见面或更深入聊天", { initiative: 18, chance: 12, open: 8 }],
      ["我常常喜欢但不行动", { initiative: -12, chance: -8, open: -4 }]
    ]
  },
  {
    tag: "选择清晰",
    title: "你判断“合适的人”时，最看重什么？",
    hint: "这会影响结果里对你关系关键词的判断。",
    answers: [
      ["价值观和长期方向一致", { clarity: 14, ready: 12, wish: "未来" }],
      ["相处舒服，情绪自然放松", { calm: 12, ready: 8, wish: "稳定" }],
      ["强烈吸引和聊天火花", { open: 12, chance: 6, wish: "探索" }],
      ["对方是否真正懂我、愿意回应我", { clarity: 8, open: 6, wish: "理解" }]
    ]
  },
  {
    tag: "社交入口",
    title: "你更可能在哪里遇见有缘分的人？",
    hint: "不同入口会改变相遇概率和推进速度。",
    answers: [
      ["朋友介绍或熟人圈层", { chance: 10, calm: 8, clarity: 4 }],
      ["兴趣活动、课程或线下聚会", { chance: 14, open: 8, initiative: 6 }],
      ["工作合作或长期项目里", { ready: 8, clarity: 8, chance: 5 }],
      ["线上平台或社交软件", { chance: 12, initiative: 8, calm: -2 }]
    ]
  },
  {
    tag: "生日区间",
    title: "你的出生季节更接近？",
    hint: "这个选项只用于给结果增加一点个性化氛围。",
    answers: [
      ["春天", { open: 4, season: "春天" }],
      ["夏天", { chance: 4, season: "夏天" }],
      ["秋天", { calm: 4, season: "秋天" }],
      ["冬天", { ready: 4, season: "冬天" }]
    ]
  },
  {
    tag: "最后一题",
    title: "如果缘分需要你先走一步，你愿意吗？",
    hint: "最后一题会给预测一个小小的方向修正。",
    answers: [
      ["愿意，我可以主动发起", { chance: 14, open: 10 }],
      ["愿意，但希望对方也清楚回应", { ready: 8, calm: 8 }],
      ["看情况，我需要很强的确定感", { calm: 4, chance: -4 }],
      ["暂时不太愿意，我怕受伤", { open: -10, ready: -6 }]
    ]
  }
];

const state = {
  index: 0,
  answers: []
};

const intro = document.querySelector("#intro");
const quiz = document.querySelector("#quiz");
const result = document.querySelector("#result");
const questionTitle = document.querySelector("#questionTitle");
const questionHint = document.querySelector("#questionHint");
const questionTag = document.querySelector("#questionTag");
const answersEl = document.querySelector("#answers");
const stepText = document.querySelector("#stepText");
const progressBar = document.querySelector("#progressBar");
const backBtn = document.querySelector("#backBtn");

document.querySelector("#startBtn").addEventListener("click", () => {
  intro.hidden = true;
  quiz.hidden = false;
  renderQuestion();
});

backBtn.addEventListener("click", () => {
  if (state.index === 0) {
    quiz.hidden = true;
    intro.hidden = false;
    return;
  }
  state.index -= 1;
  state.answers.pop();
  renderQuestion();
});

document.querySelector("#restartBtn").addEventListener("click", () => {
  state.index = 0;
  state.answers = [];
  result.hidden = true;
  intro.hidden = false;
});

document.querySelector("#copyBtn").addEventListener("click", async () => {
  const text = `${document.querySelector("#resultTitle").textContent}\n${document.querySelector("#resultCopy").textContent}`;
  await navigator.clipboard.writeText(text);
  document.querySelector("#copyBtn").textContent = "已复制";
  setTimeout(() => document.querySelector("#copyBtn").textContent = "复制结果", 1300);
});

function renderQuestion() {
  const item = questions[state.index];
  questionTag.textContent = item.tag;
  questionTitle.textContent = item.title;
  questionHint.textContent = item.hint;
  stepText.textContent = `${state.index + 1} / ${questions.length}`;
  progressBar.style.width = `${((state.index + 1) / questions.length) * 100}%`;
  answersEl.innerHTML = "";

  item.answers.forEach(([label, score], answerIndex) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.type = "button";
    button.innerHTML = `<strong>${label}</strong>`;
    button.addEventListener("click", () => selectAnswer(answerIndex));
    answersEl.append(button);
  });
}

function selectAnswer(answerIndex) {
  state.answers.push(questions[state.index].answers[answerIndex][1]);
  if (state.index === questions.length - 1) {
    showResult();
    return;
  }
  state.index += 1;
  renderQuestion();
}

function showResult() {
  const score = state.answers.reduce((sum, item) => {
    sum.open += item.open || 0;
    sum.ready += item.ready || 0;
    sum.chance += item.chance || 0;
    sum.calm += item.calm || 0;
    sum.clarity += item.clarity || 0;
    sum.initiative += item.initiative || 0;
    sum.style = item.style || sum.style;
    sum.wish = item.wish || sum.wish;
    sum.season = item.season || sum.season;
    return sum;
  }, {
    open: 45,
    ready: 45,
    chance: 45,
    calm: 45,
    clarity: 45,
    initiative: 45,
    style: "陪伴",
    wish: "理解",
    season: "某个季节"
  });

  const normalized = {
    open: clamp(score.open, 0, 100),
    ready: clamp(score.ready, 0, 100),
    chance: clamp(score.chance, 0, 100),
    calm: clamp(score.calm, 0, 100),
    clarity: clamp(score.clarity, 0, 100),
    initiative: clamp(score.initiative, 0, 100)
  };

  const total =
    normalized.open * .18 +
    normalized.ready * .24 +
    normalized.chance * .20 +
    normalized.calm * .14 +
    normalized.clarity * .14 +
    normalized.initiative * .10;
  const profile = buildProfile(score, normalized);
  const outcome = pickOutcome(total);

  document.querySelector("#resultTitle").textContent = outcome.title;
  document.querySelector("#resultCopy").textContent = outcome.copy(profile);
  setMeter("#barOpen", normalized.open);
  setMeter("#barReady", normalized.ready);
  setMeter("#barChance", normalized.chance);
  setMeter("#barCalm", normalized.calm);
  setMeter("#barClarity", normalized.clarity);
  setMeter("#barInitiative", normalized.initiative);

  quiz.hidden = true;
  result.hidden = false;
}

function buildProfile(raw, score) {
  const labels = {
    open: "开放度",
    ready: "准备度",
    chance: "机会感",
    calm: "稳定感",
    clarity: "清晰度",
    initiative: "主动性"
  };
  const entries = Object.entries(score).sort((a, b) => b[1] - a[1]);
  const strongest = labels[entries[0][0]];
  const softest = labels[entries[entries.length - 1][0]];

  return {
    style: raw.style,
    wish: raw.wish,
    season: raw.season,
    strongest,
    softest
  };
}

function pickOutcome(total) {
  const outcomes = [
    {
      min: 92,
      title: "几乎已经在相遇的路上",
      copy: ({ style, wish, season, strongest, softest }) => `${season}的你现在非常适合进入关系，${strongest}是最明显的优势：你不是单纯期待爱情，而是已经具备把好感推进成真实相处的能力。接下来 1 个月内，缘分很可能出现在熟人介绍、线下活动或一次自然延伸的聊天里。请把“${style}”当作重要识别信号，如果对方能稳定回应你对“${wish}”的期待，就不要只停在观察阶段。${softest}仍然值得留意，它会提醒你在热度很高的时候，也要给自己一点判断空间。`
    },
    {
      min: 86,
      title: "也许 1 到 3 个月内就会出现",
      copy: ({ style, wish, strongest, softest }) => `你的状态很在线，${strongest}正在帮你把缘分从偶然变成可推进的关系。未来 1 到 3 个月，最可能发生的不是突然天降奇迹，而是在一个你本来就会出现的场景里，对某个人产生“可以继续了解”的感觉。遇到让你感到“${wish}”的人时，别只把心动藏在心里，可以给出一点清楚但不压迫的回应。与此同时，${softest}会影响你推进关系的速度，所以不要用猜测代替沟通，也不要因为一时没有完美答案就立刻退回安全区。`
    },
    {
      min: 80,
      title: "大约 2 到 4 个月内会有明显信号",
      copy: ({ style, wish, strongest, softest }) => `你已经很接近一段新关系的入口，${strongest}让你能看见机会，也能在合适的时候靠近。只是${softest}还需要多一点稳定，它可能会让你在暧昧、试探或选择面前变得犹豫。接下来 2 到 4 个月，请减少反复猜测，多看对方是否能用“${style}”回应你。只要你愿意把“${wish}”表达得更清楚，关系就会从模糊的好感，变成更具体的相处可能。`
    },
    {
      min: 74,
      title: "很可能在 3 到 6 个月内遇见",
      copy: ({ style, wish, season, strongest, softest }) => `你的整体节奏不错，${strongest}说明你已经不是被动等待的状态。适合的人可能正在某个半熟的圈子里，比如朋友的朋友、长期活动、工作合作或共同兴趣场景。${season}的气质会让你更容易被温柔但明确的人吸引，尤其是能稳定给出“${style}”的人。未来 3 到 6 个月，关键不是认识越多人越好，而是看谁能让你在“${wish}”这件事上感觉踏实。${softest}偏弱时，记得给关系一点节奏，不要急着用单次互动决定全部答案。`
    },
    {
      min: 68,
      title: "大约 5 到 8 个月内更容易靠近",
      copy: ({ style, wish, strongest, softest }) => `你的${strongest}是很好的加分项，说明你有能力感受到吸引，也能在关系里保留真实的自己。但${softest}会让推进速度慢一点，容易出现“有好感，但不知道下一步怎么走”的情况。未来 5 到 8 个月，最适合做的是让生活里多一点固定的新入口，比如稳定参加活动、接受靠谱介绍，或认真经营一个新的社交渠道。你不需要突然变得很主动，只需要把“我想要${wish}”说得更自然，并观察对方是否能用“${style}”回应你。`
    },
    {
      min: 62,
      title: "大概率在 6 到 10 个月内出现",
      copy: ({ wish, style, strongest, softest }) => `你不是缺少缘分，而是需要更稳定地出现在新场景里。${strongest}代表你已经具备某种关系优势，但${softest}会让机会不容易连续发生，或者发生了也不一定被你接住。未来 6 到 10 个月，可以把目标放小一点：每个月给自己安排一点新的社交入口，每次遇到有好感的人，都多留意对方是否能通过“${style}”展现诚意。你期待的“${wish}”并不遥远，它更像是需要被日常节奏慢慢养出来。`
    },
    {
      min: 56,
      title: "可能在 9 到 12 个月内变清晰",
      copy: ({ wish, style, strongest, softest }) => `你的心里有期待，也不是完全没有机会，${strongest}会在合适的时候帮你靠近别人。只是${softest}让你容易在关键时刻犹豫，可能会把心动拖成观望，或把不确定解读成不合适。接下来 9 到 12 个月，不必急着追求很多机会，先让自己的标准、边界和生活节奏更清楚。当你能自然表达“我想要${wish}”，也能识别对方是否真的给出“${style}”时，真正合适的人会更容易靠近你。`
    },
    {
      min: 50,
      title: "可能在 12 到 15 个月内靠近",
      copy: ({ wish, style, strongest, softest }) => `你已经有想靠近关系的愿望，${strongest}说明你并不封闭，也不是对亲密关系失去期待。只是行动和内在准备还没有完全同步，${softest}会让你在选择面前更谨慎，甚至偶尔错过一些本可以继续了解的人。未来 12 到 15 个月，最关键的不是频繁认识很多人，而是把“${wish}”说清楚，把不合适的人温柔筛掉。等你能稳定判断什么样的“${style}”值得回应，缘分会更容易留下来。`
    },
    {
      min: 44,
      title: "可能在 15 到 18 个月内出现转机",
      copy: ({ wish, style, strongest, softest }) => `你正在整理自己和关系的距离，${softest}是目前最需要照顾的地方。你不是不能遇见喜欢的人，而是遇见之后可能会因为不确定、压力或节奏不稳，难以让关系继续生长。${strongest}仍然是你的支点，可以从这里慢慢恢复信心。未来 15 到 18 个月，适合逐步恢复社交节奏，而不是逼自己立刻进入亲密关系。等你对“${wish}”的需求更笃定，也更能分辨真实的“${style}”，转机会明显很多。`
    },
    {
      min: 38,
      title: "可能在 18 到 24 个月内靠近",
      copy: ({ wish, strongest, softest }) => `你对亲密关系有期待，但还在重建生活重心和安全感。${strongest}说明你身上仍然有能吸引他人的部分，只是${softest}让你暂时不太适合快速进入高强度关系。未来 18 到 24 个月，真正值得做的是把边界、时间、标准和情绪节奏变清楚。你不需要用脱单证明自己很好，当你能轻松说出“我想要${wish}”，也能平静接受别人是否匹配时，好关系会更自然地靠近。`
    },
    {
      min: 32,
      title: "缘分会晚一点，先照顾自己的节奏",
      copy: ({ wish, strongest, softest }) => `你现在不是没有吸引力，${strongest}依然是你很珍贵的关系能力。只是${softest}正在提醒你：别急着把自己放进一段关系里，也别把某个人的出现当成改变生活状态的唯一答案。接下来更适合把注意力放回自己，先把生活、情绪和选择标准安顿好。等你重新感觉到稳定，再去靠近“${wish}”这样的关系，才不会把缘分变成新的消耗。`
    },
    {
      min: 0,
      title: "先把自己安顿好，关系会慢慢来",
      copy: ({ wish }) => `你现在更需要恢复、沉淀或重新建立生活重心。亲密关系当然值得期待，但它不该成为修补疲惫、空缺或不安的唯一方式。比起立刻寻找某个确定的人，你更适合先把自己的节奏找回来：让生活更可控，让情绪更有出口，让标准更贴近真实的你。等你慢慢站稳，再遇见能一起走向“${wish}”的人，关系才会更像陪伴，而不是压力。给自己一点时间，这不是落后，是蓄力。`
    }
  ];

  return outcomes.find((outcome) => total >= outcome.min);
}

function setMeter(selector, value) {
  document.querySelector(selector).style.width = `${clamp(value, 0, 100)}%`;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
