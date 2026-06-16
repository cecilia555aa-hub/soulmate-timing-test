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
    sum.style = item.style || sum.style;
    sum.wish = item.wish || sum.wish;
    sum.season = item.season || sum.season;
    return sum;
  }, { open: 45, ready: 45, chance: 45, calm: 45, style: "陪伴", wish: "理解", season: "某个季节" });

  const normalized = {
    open: clamp(score.open, 0, 100),
    ready: clamp(score.ready, 0, 100),
    chance: clamp(score.chance, 0, 100),
    calm: clamp(score.calm, 0, 100)
  };

  const total = normalized.open * .24 + normalized.ready * .32 + normalized.chance * .28 + normalized.calm * .16;
  const outcome = pickOutcome(total, normalized);

  document.querySelector("#resultTitle").textContent = outcome.title;
  document.querySelector("#resultCopy").textContent = outcome.copy(score.style, score.wish, score.season);
  setMeter("#barOpen", normalized.open);
  setMeter("#barReady", normalized.ready);
  setMeter("#barChance", normalized.chance);
  setMeter("#barCalm", normalized.calm);

  quiz.hidden = true;
  result.hidden = false;
}

function pickOutcome(total, score) {
  if (total >= 86) {
    return {
      title: "也许 1 到 3 个月内就会出现",
      copy: (style, wish, season) => `你的状态非常在线：既愿意靠近，也有能力分辨对方是否真诚。接下来最可能发生的，不是突然天降奇迹，而是在熟人介绍、活动现场或一次自然聊天里，对某个人产生“可以继续”的感觉。请把“${style}”当作识别信号，${season}的你很适合大胆一点。`
    };
  }
  if (total >= 74) {
    return {
      title: "很可能在 3 到 6 个月内遇见",
      copy: (style, wish, season) => `你的关系准备度和机会感都很高，适合的人可能已经在某个半熟的圈子里。接下来请把“${style}”当作识别信号：谁能稳定地回应你，谁就值得多给一次了解机会。${season}的气质会让你更容易被温柔但明确的人吸引。`
    };
  }
  if (total >= 60) {
    return {
      title: "大概率在 6 到 12 个月内出现",
      copy: (style, wish) => `你不是缺少缘分，而是需要更稳定地出现在新场景里。你期待的“${wish}”并不遥远，只要每个月给自己安排一点新的社交入口，关系会从轻松聊天慢慢长出确定感。`
    };
  }
  if (total >= 48) {
    return {
      title: "可能在 12 到 18 个月内靠近",
      copy: (style, wish) => `你已经有想靠近关系的愿望，只是行动和内在准备还没有完全同步。未来一年最关键的不是频繁认识很多人，而是把“${wish}”说清楚，把不合适的人温柔筛掉。等你的节奏更稳定，缘分会更容易留下来。`
    };
  }
  if (total >= 36) {
    return {
      title: "可能在 1 到 2 年内靠近",
      copy: (style, wish) => `你对亲密关系有期待，但还在整理自己的节奏。现在最适合做的不是着急脱单，而是把边界、时间和标准变清楚。当你能自然表达“我想要${wish}”时，真正合适的人会更容易认出你。`
    };
  }
  return {
    title: "先把自己安顿好，缘分会晚一点",
    copy: () => `你现在更需要恢复、沉淀或重新建立生活重心。灵魂伴侣不是来替你修补人生的人，而是你已经慢慢站稳之后，仍然愿意一起向前走的人。给自己一点时间，这不是落后，是蓄力。`
  };
}

function setMeter(selector, value) {
  document.querySelector(selector).style.width = `${clamp(value, 0, 100)}%`;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
