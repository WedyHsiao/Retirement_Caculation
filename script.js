const defaults = {
  currentAge: 35,
  retirementAge: 65,
  lifeExpectancy: 92,
  currentSavings: 850000,
  monthlySalary: 85000,
  monthlyContribution: 30000,
  returnBefore: 6.5,
  returnAfter: 4,
  monthlyPension: 30000,
  inflation: 2.5,
  livingExpense: 45000,
  entertainmentExpense: 12000,
  utilitiesExpense: 8000,
  mortgageMonthlyPayment: 35000,
  mortgageYearsRemaining: 30,
  preRetirementTax: 120000,
  landTax: 12000,
  houseTax: 18000,
  carInsurance: 22000,
  fuelTax: 7200,
  licenseTax: 11230,
};

const selectDefaults = {
  asiaTripStyle: "moderate",
  longHaulTripStyle: "moderate",
};

const travelCosts = {
  asiaTripStyle: {
    minimal: 30000,
    moderate: 70000,
    luxury: 150000,
  },
  longHaulTripStyle: {
    minimal: 90000,
    moderate: 180000,
    luxury: 350000,
  },
};

const ids = Object.keys(defaults);
const selectIds = Object.keys(selectDefaults);
const form = document.querySelector("#planForm");
const resetBtn = document.querySelector("#resetBtn");
const exportBtn = document.querySelector("#exportBtn");
const canvas = document.querySelector("#balanceChart");
const ctx = canvas.getContext("2d");
const languageButtons = document.querySelectorAll("[data-lang]");

let currentLanguage = "en";

const translations = {
  en: {
    pageTitle: "Retirement Planner",
    chartLabel: "Retirement balance projection chart",
    resetLabel: "Reset values",
    exportReport: "Export report",
    reportTitle: "Retirement Planning Report",
    reportGeneratedAt: "Generated at",
    reportInputs: "Inputs",
    reportResults: "Results",
    reportConclusion: "Conclusion",
    reportYears: "years",
    reportPercent: "%",
    calculationProcess: "Calculation method and process",
    calculationItem: "Item",
    calculationFormula: "Formula",
    calculationResult: "Current result",
    calcTimeline: "Retirement timeline",
    calcTimelineFormula: "Retirement age - current age; life expectancy - retirement age",
    calcSavingsGrowth: "Projected assets at retirement",
    calcSavingsGrowthFormula: "Current savings compounded monthly before retirement + monthly contributions compounded monthly",
    calcAnnualExpense: "First-year retirement expense",
    calcAnnualExpenseFormula: "(Monthly fixed expenses x 12 + annual fixed expenses + two trips) inflated to retirement year + remaining mortgage",
    calcPension: "First-year pension income",
    calcPensionFormula: "Monthly pension x 12, inflated to retirement year",
    calcWithdrawal: "First-year portfolio withdrawal",
    calcWithdrawalFormula: "Max(0, first-year retirement expense - first-year pension income)",
    calcNeed: "Estimated required retirement fund",
    calcNeedFormula: "Present value of monthly withdrawals through retirement, discounted by retirement return",
    calcSurplus: "Surplus / gap",
    calcSurplusFormula: "Projected assets at retirement - estimated required retirement fund",
    calcTarget: "Required monthly saving or investing",
    calcTargetFormula: "Monthly contribution needed for current savings to reach the required fund by retirement",
    calcPreCashflow: "Pre-retirement annual cash flow",
    calcPreCashflowFormula: "Annual salary - taxes - fixed expenses - trips - mortgage - planned investing",
    eyebrow: "Retirement Planner",
    headline: "Build a retirement plan that survives the numbers.",
    profile: "Profile",
    currentAge: "Current age",
    retirementAge: "Retirement age",
    lifeExpectancy: "Life expectancy",
    ageNotice: "For calculation, retirement age must be after current age, and life expectancy must be after retirement age.",
    moneyToday: "Money Today",
    currentSavings: "Current savings",
    monthlySalary: "Monthly salary before retirement",
    monthlyContribution: "Monthly contribution",
    returnBefore: "Annual return before retirement",
    returnAfter: "Annual return in retirement",
    retirementIncome: "Retirement Income",
    monthlyPension: "Monthly pension / Social Security",
    inflation: "Inflation",
    monthlyExpenses: "Monthly Fixed Expenses",
    livingExpense: "Living expenses",
    entertainmentExpense: "Entertainment",
    utilitiesExpense: "Utilities, gas, internet",
    mortgagePlan: "Mortgage",
    mortgageMonthlyPayment: "Monthly mortgage payment",
    mortgageYearsRemaining: "Mortgage years remaining",
    annualExpenses: "Annual Fixed Expenses",
    preRetirementTax: "Annual tax before retirement",
    landTax: "Land value tax",
    houseTax: "House tax",
    carInsurance: "Car insurance",
    fuelTax: "Fuel tax",
    licenseTax: "License tax",
    travelPlan: "Travel Plan",
    asiaTripStyle: "Asia trip style",
    longHaulTripStyle: "Europe / Americas trip style",
    asiaMinimalTrip: "Minimal - NT$30,000",
    asiaModerateTrip: "Moderate - NT$70,000",
    asiaLuxuryTrip: "Luxury - NT$150,000",
    longHaulMinimalTrip: "Minimal - NT$90,000",
    longHaulModerateTrip: "Moderate - NT$180,000",
    longHaulLuxuryTrip: "Luxury - NT$350,000",
    projectedAtRetirement: "Projected at retirement",
    estimatedNeed: "Estimated need",
    surplusGap: "Surplus / gap",
    monthlyTarget: "Monthly target",
    monthlyTargetCopy: "Estimated monthly saving needed from now until retirement.",
    firstYearWithdrawal: "First-year withdrawal",
    firstYearWithdrawalCopy: "Amount your portfolio may need to cover after pension income.",
    firstYearExpense: "First-year expenses",
    firstYearExpenseCopy: "Monthly costs, annual bills, two planned trips, and any remaining mortgage.",
    preRetirementCashflow: "Pre-retirement cash flow",
    preRetirementCashflowCopy: "Annual salary after taxes, expenses, trips, mortgage, and planned investing.",
    planConfidence: "Plan confidence",
    planConfidenceCopy: "Simple score comparing projected assets against modeled need.",
    conclusionLabel: "Conclusion",
    conclusionOnTrack: "Your current monthly investing is enough for this retirement plan. Keep at least {target} per month invested or saved until retirement.",
    conclusionShortfall: "To complete this retirement plan, save or invest {target} per month before retirement. You are currently short by {gap} per month, which is estimated to cover the retirement-time gap of {retirementGap}.",
    onTrack: "On track",
    needsAttention: "Needs attention",
    retirement: "Retirement",
  },
  zh: {
    pageTitle: "退休財務規劃",
    chartLabel: "退休資產餘額預估圖",
    resetLabel: "重設數值",
    exportReport: "匯出報告",
    reportTitle: "退休財務規劃報告",
    reportGeneratedAt: "產生時間",
    reportInputs: "輸入設定",
    reportResults: "試算結果",
    reportConclusion: "結論",
    reportYears: "年",
    reportPercent: "%",
    calculationProcess: "計算方式與過程",
    calculationItem: "項目",
    calculationFormula: "計算方式",
    calculationResult: "目前結果",
    calcTimeline: "退休時間軸",
    calcTimelineFormula: "退休年齡 - 目前年齡；預期壽命 - 退休年齡",
    calcSavingsGrowth: "退休時預估資產",
    calcSavingsGrowthFormula: "目前存款按退休前月報酬複利成長 + 每月投入金額按月累積",
    calcAnnualExpense: "退休第一年支出",
    calcAnnualExpenseFormula: "(每月固定開銷 x 12 + 每年固定支出 + 兩趟旅費) 膨脹到退休年度 + 剩餘房貸",
    calcPension: "退休第一年退休金收入",
    calcPensionFormula: "每月退休金 x 12，並膨脹到退休年度",
    calcWithdrawal: "退休第一年投資組合提領",
    calcWithdrawalFormula: "Max(0, 退休第一年支出 - 退休第一年退休金收入)",
    calcNeed: "預估所需退休資金",
    calcNeedFormula: "退休期間每月提領金額，依退休後報酬率折現加總",
    calcSurplus: "剩餘 / 缺口",
    calcSurplusFormula: "退休時預估資產 - 預估所需退休資金",
    calcTarget: "每月需存或投資金額",
    calcTargetFormula: "使目前存款與每月投入在退休時達到所需資金的每月投入金額",
    calcPreCashflow: "退休前年現金流",
    calcPreCashflowFormula: "年薪 - 稅金 - 固定開銷 - 旅費 - 房貸 - 預計投資",
    eyebrow: "退休財務規劃",
    headline: "用清楚的數字，規劃更安心的退休生活。",
    profile: "個人資料",
    currentAge: "目前年齡",
    retirementAge: "退休年齡",
    lifeExpectancy: "預期壽命",
    ageNotice: "計算時，退休年齡必須大於目前年齡，預期壽命必須大於退休年齡。",
    moneyToday: "目前資產",
    currentSavings: "目前存款",
    monthlySalary: "退休前每月薪資收入",
    monthlyContribution: "每月投入金額",
    returnBefore: "退休前年化報酬率",
    returnAfter: "退休後年化報酬率",
    retirementIncome: "退休收入",
    monthlyPension: "每月退休金 / 社會保險",
    inflation: "通貨膨脹率",
    monthlyExpenses: "每月固定開銷",
    livingExpense: "生活費",
    entertainmentExpense: "娛樂費",
    utilitiesExpense: "水電瓦斯網路費",
    mortgagePlan: "房貸設定",
    mortgageMonthlyPayment: "每月房貸金額",
    mortgageYearsRemaining: "房貸剩餘繳款年數",
    annualExpenses: "每年固定支出",
    preRetirementTax: "退休前每年稅金",
    landTax: "地價稅",
    houseTax: "房屋稅",
    carInsurance: "車險",
    fuelTax: "燃料稅",
    licenseTax: "牌照稅",
    travelPlan: "年度旅費",
    asiaTripStyle: "亞洲線旅遊等級",
    longHaulTripStyle: "歐美線旅遊等級",
    asiaMinimalTrip: "極簡遊 - NT$30,000",
    asiaModerateTrip: "中等遊 - NT$70,000",
    asiaLuxuryTrip: "豪華遊 - NT$150,000",
    longHaulMinimalTrip: "極簡遊 - NT$90,000",
    longHaulModerateTrip: "中等遊 - NT$180,000",
    longHaulLuxuryTrip: "豪華遊 - NT$350,000",
    projectedAtRetirement: "退休時預估資產",
    estimatedNeed: "預估所需資金",
    surplusGap: "剩餘 / 缺口",
    monthlyTarget: "每月目標",
    monthlyTargetCopy: "從現在到退休，每月預估需要儲蓄的金額。",
    firstYearWithdrawal: "退休第一年提領",
    firstYearWithdrawalCopy: "扣除退休金收入後，投資組合可能需要負擔的金額。",
    firstYearExpense: "退休第一年支出",
    firstYearExpenseCopy: "包含每月固定開銷、年度稅費、兩趟旅費，以及退休後仍需繳的房貸。",
    preRetirementCashflow: "退休前年現金流",
    preRetirementCashflowCopy: "年薪扣除稅金、固定開銷、旅費、房貸與預計投資後的金額。",
    planConfidence: "規劃信心",
    planConfidenceCopy: "以預估資產與所需資金比較得出的簡易分數。",
    conclusionLabel: "結論",
    conclusionOnTrack: "目前每月投入已足夠完成這份退休計畫。退休前請維持每月至少存下或投資 {target}。",
    conclusionShortfall: "若要完成這份退休計畫，退休前每個月需要存下或投資 {target}。以目前設定來看，每月還差 {gap}，這筆每月差額預估可補足退休時約 {retirementGap} 的總缺口。",
    onTrack: "進度良好",
    needsAttention: "需要調整",
    retirement: "退休",
  },
};

const outputs = {
  retirementBalance: document.querySelector("#retirementBalance"),
  estimatedNeed: document.querySelector("#estimatedNeed"),
  surplusGap: document.querySelector("#surplusGap"),
  targetContribution: document.querySelector("#targetContribution"),
  firstWithdrawal: document.querySelector("#firstWithdrawal"),
  firstYearExpense: document.querySelector("#firstYearExpense"),
  preRetirementCashflow: document.querySelector("#preRetirementCashflow"),
  confidenceScore: document.querySelector("#confidenceScore"),
  conclusionAmount: document.querySelector("#conclusionAmount"),
  conclusionText: document.querySelector("#conclusionText"),
  calculationRows: document.querySelector("#calculationRows"),
  ageNotice: document.querySelector("#ageNotice"),
  statusPill: document.querySelector("#statusPill"),
};

const money = new Intl.NumberFormat("zh-TW", {
  style: "currency",
  currency: "TWD",
  maximumFractionDigits: 0,
});

function readInputs() {
  const values = ids.reduce((currentValues, id) => {
    currentValues[id] = Number(document.querySelector(`#${id}`).value) || 0;
    return currentValues;
  }, {});

  selectIds.forEach((id) => {
    values[id] = document.querySelector(`#${id}`).value;
  });

  return values;
}

function normalizePlanValues(values) {
  const normalized = { ...values };
  const minimumRetirementAge = normalized.currentAge + 1;
  let adjustedAges = false;

  if (normalized.retirementAge < minimumRetirementAge) {
    normalized.retirementAge = minimumRetirementAge;
    adjustedAges = true;
  }

  if (normalized.lifeExpectancy <= normalized.retirementAge) {
    normalized.lifeExpectancy = normalized.retirementAge + 1;
    adjustedAges = true;
  }

  return { values: normalized, adjustedAges };
}

function monthlyRate(annualPercent) {
  return Math.pow(1 + annualPercent / 100, 1 / 12) - 1;
}

function annualExpenseBeforePension(values) {
  const monthlyTotal =
    values.livingExpense + values.entertainmentExpense + values.utilitiesExpense;
  const annualFixed =
    values.landTax + values.houseTax + values.carInsurance + values.fuelTax + values.licenseTax;
  const travelTotal =
    travelCosts.asiaTripStyle[values.asiaTripStyle] +
    travelCosts.longHaulTripStyle[values.longHaulTripStyle];

  return monthlyTotal * 12 + annualFixed + travelTotal;
}

function monthlyMortgagePaymentAtMonth(values, monthFromNow) {
  const mortgageMonthsRemaining = Math.max(0, values.mortgageYearsRemaining * 12);
  return monthFromNow <= mortgageMonthsRemaining ? values.mortgageMonthlyPayment : 0;
}

function firstYearMortgageTotal(values, startMonthFromNow) {
  let total = 0;

  for (let month = startMonthFromNow; month < startMonthFromNow + 12; month += 1) {
    total += monthlyMortgagePaymentAtMonth(values, month);
  }

  return total;
}

function annualPreRetirementCashflow(values) {
  const annualSalary = values.monthlySalary * 12;
  const annualLivingExpenses =
    (values.livingExpense + values.entertainmentExpense + values.utilitiesExpense) * 12;
  const travelTotal =
    travelCosts.asiaTripStyle[values.asiaTripStyle] +
    travelCosts.longHaulTripStyle[values.longHaulTripStyle];
  const annualInvesting = values.monthlyContribution * 12;
  const firstYearMortgage = firstYearMortgageTotal(values, 1);

  return annualSalary - values.preRetirementTax - annualLivingExpenses - travelTotal - firstYearMortgage - annualInvesting;
}

function projectPlan(values) {
  const yearsToRetire = Math.max(0, values.retirementAge - values.currentAge);
  const retirementYears = Math.max(0, values.lifeExpectancy - values.retirementAge);
  const monthlyBefore = monthlyRate(values.returnBefore);
  const monthlyAfter = monthlyRate(values.returnAfter);
  const monthlyInflation = monthlyRate(values.inflation);
  const points = [];

  let balance = values.currentSavings;
  points.push({ age: values.currentAge, balance, phase: "saving" });

  for (let month = 1; month <= yearsToRetire * 12; month += 1) {
    balance = balance * (1 + monthlyBefore) + values.monthlyContribution;
    if (month % 12 === 0) {
      points.push({
        age: values.currentAge + month / 12,
        balance,
        phase: "saving",
      });
    }
  }

  const retirementBalance = balance;
  const inflatedAnnualExpenseBeforeMortgage =
    annualExpenseBeforePension(values) * Math.pow(1 + values.inflation / 100, yearsToRetire);
  const firstRetirementMonthFromNow = yearsToRetire * 12 + 1;
  const firstRetirementYearMortgage = firstYearMortgageTotal(values, firstRetirementMonthFromNow);
  const inflatedAnnualExpense = inflatedAnnualExpenseBeforeMortgage + firstRetirementYearMortgage;
  const inflatedAnnualPension =
    values.monthlyPension * 12 * Math.pow(1 + values.inflation / 100, yearsToRetire);
  let monthlyExpenseBeforeMortgage = inflatedAnnualExpenseBeforeMortgage / 12;
  let monthlyPension = inflatedAnnualPension / 12;
  let firstWithdrawal = 0;

  let estimatedNeed = 0;
  for (let month = 1; month <= retirementYears * 12; month += 1) {
    const monthFromNow = yearsToRetire * 12 + month;
    const mortgagePayment = monthlyMortgagePaymentAtMonth(values, monthFromNow);
    const portfolioWithdrawal = Math.max(0, monthlyExpenseBeforeMortgage + mortgagePayment - monthlyPension);

    if (month <= 12) {
      firstWithdrawal += portfolioWithdrawal;
    }

    estimatedNeed += portfolioWithdrawal / Math.pow(1 + monthlyAfter, month);
    monthlyExpenseBeforeMortgage *= 1 + monthlyInflation;
    monthlyPension *= 1 + monthlyInflation;
  }

  monthlyExpenseBeforeMortgage = inflatedAnnualExpenseBeforeMortgage / 12;
  monthlyPension = inflatedAnnualPension / 12;
  balance = retirementBalance;

  for (let month = 1; month <= retirementYears * 12; month += 1) {
    const monthFromNow = yearsToRetire * 12 + month;
    const mortgagePayment = monthlyMortgagePaymentAtMonth(values, monthFromNow);
    const portfolioWithdrawal = Math.max(0, monthlyExpenseBeforeMortgage + mortgagePayment - monthlyPension);

    balance = balance * (1 + monthlyAfter) - portfolioWithdrawal;
    monthlyExpenseBeforeMortgage *= 1 + monthlyInflation;
    monthlyPension *= 1 + monthlyInflation;
    if (month % 12 === 0) {
      points.push({
        age: values.retirementAge + month / 12,
        balance,
        phase: "retirement",
      });
    }
  }

  const neededContribution = solveContribution(values, estimatedNeed);
  const surplus = retirementBalance - estimatedNeed;
  const confidence = estimatedNeed === 0 ? 100 : Math.max(0, Math.min(100, (retirementBalance / estimatedNeed) * 100));
  const preRetirementCashflow = annualPreRetirementCashflow(values);
  const details = {
    yearsToRetire,
    retirementYears,
    firstRetirementYearMortgage,
    baseAnnualExpense: annualExpenseBeforePension(values),
    inflatedAnnualExpenseBeforeMortgage,
    inflatedAnnualExpense,
    inflatedAnnualPension,
  };

  return {
    points,
    retirementBalance,
    estimatedNeed,
    surplus,
    neededContribution,
    firstWithdrawal,
    firstYearExpense: inflatedAnnualExpense,
    preRetirementCashflow,
    confidence,
    details,
  };
}

function solveContribution(values, target) {
  const months = Math.max(1, (values.retirementAge - values.currentAge) * 12);
  const monthlyBefore = monthlyRate(values.returnBefore);
  const futureSavings = values.currentSavings * Math.pow(1 + monthlyBefore, months);

  if (target <= futureSavings) {
    return 0;
  }

  if (monthlyBefore === 0) {
    return (target - futureSavings) / months;
  }

  const annuityFactor = (Math.pow(1 + monthlyBefore, months) - 1) / monthlyBefore;
  return (target - futureSavings) / annuityFactor;
}

function drawChart(result, values) {
  const text = translations[currentLanguage];
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.max(1, Math.round(rect.width * dpr));
  canvas.height = Math.max(1, Math.round(rect.height * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const width = rect.width;
  const height = rect.height;
  const pad = { top: 26, right: 24, bottom: 42, left: 64 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const balances = result.points.map((point) => point.balance);
  const minBalance = Math.min(0, ...balances);
  const maxBalance = Math.max(1000, ...balances);
  const ageStart = values.currentAge;
  const ageEnd = Math.max(values.lifeExpectancy, values.retirementAge + 1);

  ctx.clearRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(22, 33, 31, 0.12)";
  ctx.lineWidth = 1;
  ctx.fillStyle = "#66736f";
  ctx.font = "12px Inter, system-ui, sans-serif";

  for (let i = 0; i <= 4; i += 1) {
    const y = pad.top + (plotH / 4) * i;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();

    const value = maxBalance - ((maxBalance - minBalance) / 4) * i;
    ctx.fillText(shortMoney(value), 12, y + 4);
  }

  const xForAge = (age) => pad.left + ((age - ageStart) / (ageEnd - ageStart)) * plotW;
  const yForBalance = (balance) =>
    pad.top + ((maxBalance - balance) / (maxBalance - minBalance || 1)) * plotH;

  const retirementX = xForAge(values.retirementAge);
  ctx.fillStyle = "rgba(199, 149, 44, 0.14)";
  ctx.fillRect(retirementX, pad.top, width - pad.right - retirementX, plotH);
  ctx.fillStyle = "#805f16";
  ctx.fillText(text.retirement, retirementX + 8, pad.top + 18);

  const gradient = ctx.createLinearGradient(0, pad.top, 0, height - pad.bottom);
  gradient.addColorStop(0, "rgba(15, 107, 85, 0.28)");
  gradient.addColorStop(1, "rgba(15, 107, 85, 0)");

  ctx.beginPath();
  result.points.forEach((point, index) => {
    const x = xForAge(point.age);
    const y = yForBalance(point.balance);
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.lineTo(xForAge(result.points.at(-1).age), height - pad.bottom);
  ctx.lineTo(pad.left, height - pad.bottom);
  ctx.closePath();
  ctx.fillStyle = gradient;
  ctx.fill();

  ctx.beginPath();
  result.points.forEach((point, index) => {
    const x = xForAge(point.age);
    const y = yForBalance(point.balance);
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = result.surplus >= 0 ? "#0f6b55" : "#db6a4a";
  ctx.lineWidth = 4;
  ctx.lineJoin = "round";
  ctx.stroke();

  ctx.fillStyle = "#66736f";
  ctx.font = "12px Inter, system-ui, sans-serif";
  [ageStart, values.retirementAge, ageEnd].forEach((age) => {
    const x = xForAge(age);
    ctx.fillText(String(Math.round(age)), Math.min(width - 45, Math.max(4, x - 10)), height - 16);
  });
}

function shortMoney(value) {
  const sign = value < 0 ? "-" : "";
  const absolute = Math.abs(value);
  if (absolute >= 1_000_000) return `${sign}NT$${(absolute / 1_000_000).toFixed(1)}M`;
  if (absolute >= 1_000) return `${sign}NT$${Math.round(absolute / 1_000)}K`;
  return `${sign}NT$${Math.round(absolute)}`;
}

function render() {
  const rawValues = readInputs();
  const { values, adjustedAges } = normalizePlanValues(rawValues);

  const result = projectPlan(values);
  outputs.ageNotice.textContent = adjustedAges ? translations[currentLanguage].ageNotice : "";
  outputs.retirementBalance.textContent = money.format(result.retirementBalance);
  outputs.estimatedNeed.textContent = money.format(result.estimatedNeed);
  outputs.surplusGap.textContent = money.format(result.surplus);
  outputs.surplusGap.style.color = result.surplus >= 0 ? "#0f6b55" : "#db6a4a";
  outputs.targetContribution.textContent = money.format(result.neededContribution);
  outputs.firstWithdrawal.textContent = money.format(result.firstWithdrawal);
  outputs.firstYearExpense.textContent = money.format(result.firstYearExpense);
  outputs.preRetirementCashflow.textContent = money.format(result.preRetirementCashflow);
  outputs.preRetirementCashflow.style.color = result.preRetirementCashflow >= 0 ? "#0f6b55" : "#db6a4a";
  outputs.confidenceScore.textContent = `${Math.round(result.confidence)}%`;
  const monthlyGap = Math.max(0, result.neededContribution - values.monthlyContribution);
  outputs.conclusionAmount.textContent = money.format(result.neededContribution);
  outputs.conclusionText.textContent = translateConclusion(result.neededContribution, monthlyGap, Math.abs(result.surplus));
  outputs.statusPill.textContent =
    result.surplus >= 0 ? translations[currentLanguage].onTrack : translations[currentLanguage].needsAttention;
  outputs.statusPill.classList.toggle("warning", result.surplus < 0);
  renderCalculationRows(values, result);

  drawChart(result, values);

  return { values, result };
}

function renderCalculationRows(values, result) {
  const text = translations[currentLanguage];
  const monthlyFixed = values.livingExpense + values.entertainmentExpense + values.utilitiesExpense;
  const annualFixed =
    values.landTax + values.houseTax + values.carInsurance + values.fuelTax + values.licenseTax;
  const travelTotal =
    travelCosts.asiaTripStyle[values.asiaTripStyle] +
    travelCosts.longHaulTripStyle[values.longHaulTripStyle];
  const rows = [
    [
      text.calcTimeline,
      text.calcTimelineFormula,
      `${result.details.yearsToRetire} ${text.reportYears} / ${result.details.retirementYears} ${text.reportYears}`,
    ],
    [
      text.calcSavingsGrowth,
      text.calcSavingsGrowthFormula,
      `${money.format(values.currentSavings)} -> ${money.format(result.retirementBalance)}`,
    ],
    [
      text.calcAnnualExpense,
      text.calcAnnualExpenseFormula,
      `${money.format(monthlyFixed)} x 12 + ${money.format(annualFixed)} + ${money.format(travelTotal)} = ${money.format(result.details.baseAnnualExpense)}; ${money.format(result.details.inflatedAnnualExpenseBeforeMortgage)} + ${money.format(result.details.firstRetirementYearMortgage)} = ${money.format(result.firstYearExpense)}`,
    ],
    [
      text.calcPension,
      text.calcPensionFormula,
      `${money.format(values.monthlyPension)} x 12 -> ${money.format(result.details.inflatedAnnualPension)}`,
    ],
    [
      text.calcWithdrawal,
      text.calcWithdrawalFormula,
      `${money.format(result.firstYearExpense)} - ${money.format(result.details.inflatedAnnualPension)} = ${money.format(result.firstWithdrawal)}`,
    ],
    [
      text.calcNeed,
      text.calcNeedFormula,
      money.format(result.estimatedNeed),
    ],
    [
      text.calcSurplus,
      text.calcSurplusFormula,
      `${money.format(result.retirementBalance)} - ${money.format(result.estimatedNeed)} = ${money.format(result.surplus)}`,
    ],
    [
      text.calcTarget,
      text.calcTargetFormula,
      money.format(result.neededContribution),
    ],
    [
      text.calcPreCashflow,
      text.calcPreCashflowFormula,
      `${money.format(values.monthlySalary * 12)} - ${money.format(values.preRetirementTax)} - ${money.format(monthlyFixed * 12)} - ${money.format(travelTotal)} - ${money.format(firstYearMortgageTotal(values, 1))} - ${money.format(values.monthlyContribution * 12)} = ${money.format(result.preRetirementCashflow)}`,
    ],
  ];

  outputs.calculationRows.innerHTML = rows
    .map(
      ([label, formula, value]) =>
        `<tr><th>${escapeHtml(label)}</th><td>${escapeHtml(formula)}</td><td>${escapeHtml(value)}</td></tr>`,
    )
    .join("");
}

function translateConclusion(target, gap, retirementGap) {
  const text = translations[currentLanguage];
  const template = gap === 0 ? text.conclusionOnTrack : text.conclusionShortfall;

  return template
    .replace("{target}", money.format(target))
    .replace("{gap}", money.format(gap))
    .replace("{retirementGap}", money.format(retirementGap));
}

function exportReport() {
  const { values, result } = render();
  const text = translations[currentLanguage];
  const monthlyGap = Math.max(0, result.neededContribution - values.monthlyContribution);
  const conclusion = translateConclusion(result.neededContribution, monthlyGap, Math.abs(result.surplus));
  const reportDate = new Intl.DateTimeFormat(currentLanguage === "zh" ? "zh-TW" : "en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date());

  const inputRows = [
    [text.currentAge, values.currentAge],
    [text.retirementAge, values.retirementAge],
    [text.lifeExpectancy, values.lifeExpectancy],
    [text.currentSavings, money.format(values.currentSavings)],
    [text.monthlySalary, money.format(values.monthlySalary)],
    [text.monthlyContribution, money.format(values.monthlyContribution)],
    [text.returnBefore, `${values.returnBefore}${text.reportPercent}`],
    [text.returnAfter, `${values.returnAfter}${text.reportPercent}`],
    [text.monthlyPension, money.format(values.monthlyPension)],
    [text.inflation, `${values.inflation}${text.reportPercent}`],
    [text.livingExpense, money.format(values.livingExpense)],
    [text.entertainmentExpense, money.format(values.entertainmentExpense)],
    [text.utilitiesExpense, money.format(values.utilitiesExpense)],
    [text.mortgageMonthlyPayment, money.format(values.mortgageMonthlyPayment)],
    [text.mortgageYearsRemaining, `${values.mortgageYearsRemaining} ${text.reportYears}`],
    [text.preRetirementTax, money.format(values.preRetirementTax)],
    [text.landTax, money.format(values.landTax)],
    [text.houseTax, money.format(values.houseTax)],
    [text.carInsurance, money.format(values.carInsurance)],
    [text.fuelTax, money.format(values.fuelTax)],
    [text.licenseTax, money.format(values.licenseTax)],
    [text.asiaTripStyle, tripLabel("asia", values.asiaTripStyle)],
    [text.longHaulTripStyle, tripLabel("longHaul", values.longHaulTripStyle)],
  ];

  const resultRows = [
    [text.projectedAtRetirement, money.format(result.retirementBalance)],
    [text.estimatedNeed, money.format(result.estimatedNeed)],
    [text.surplusGap, money.format(result.surplus)],
    [text.monthlyTarget, money.format(result.neededContribution)],
    [text.firstYearWithdrawal, money.format(result.firstWithdrawal)],
    [text.firstYearExpense, money.format(result.firstYearExpense)],
    [text.preRetirementCashflow, money.format(result.preRetirementCashflow)],
    [text.planConfidence, `${Math.round(result.confidence)}%`],
  ];

  const html = `<!doctype html>
<html lang="${currentLanguage === "zh" ? "zh-Hant" : "en"}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(text.reportTitle)}</title>
  <style>
    body { margin: 0; padding: 32px; background: #f6f4ee; color: #16211f; font-family: Arial, "Microsoft JhengHei", sans-serif; }
    main { max-width: 980px; margin: 0 auto; background: #fff; border: 1px solid #dadbd2; border-radius: 8px; padding: 28px; }
    h1 { margin: 0 0 8px; font-size: 32px; }
    .meta { margin: 0 0 24px; color: #66736f; }
    h2 { margin: 26px 0 12px; font-size: 18px; color: #0a4739; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 10px 12px; border-bottom: 1px solid #dadbd2; text-align: left; vertical-align: top; }
    th { width: 45%; color: #66736f; font-weight: 700; }
    .conclusion { margin-top: 24px; padding: 18px; border-radius: 8px; background: #edf4ef; border: 1px solid rgba(15, 107, 85, 0.22); }
    .amount { display: block; margin-bottom: 8px; color: #0a4739; font-size: 34px; font-weight: 800; }
    @media print { body { background: #fff; padding: 0; } main { border: 0; } }
  </style>
</head>
<body>
  <main>
    <h1>${escapeHtml(text.reportTitle)}</h1>
    <p class="meta">${escapeHtml(text.reportGeneratedAt)}: ${escapeHtml(reportDate)}</p>
    <h2>${escapeHtml(text.reportInputs)}</h2>
    ${tableMarkup(inputRows)}
    <h2>${escapeHtml(text.reportResults)}</h2>
    ${tableMarkup(resultRows)}
    <section class="conclusion">
      <span class="amount">${escapeHtml(money.format(result.neededContribution))}</span>
      <p>${escapeHtml(conclusion)}</p>
    </section>
  </main>
</body>
</html>`;

  downloadFile(html, `retirement-report-${new Date().toISOString().slice(0, 10)}.html`, "text/html");
}

function tripLabel(region, style) {
  const keyPrefix = region === "asia" ? "asia" : "longHaul";
  const styleName = style.charAt(0).toUpperCase() + style.slice(1);
  const translationKey = `${keyPrefix}${styleName}Trip`;

  return translations[currentLanguage][translationKey];
}

function tableMarkup(rows) {
  return `<table>${rows
    .map(([label, value]) => `<tr><th>${escapeHtml(label)}</th><td>${escapeHtml(String(value))}</td></tr>`)
    .join("")}</table>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function downloadFile(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function setLanguage(language) {
  currentLanguage = language;
  const text = translations[language];

  document.documentElement.lang = language === "zh" ? "zh-Hant" : "en";
  document.title = text.pageTitle;
  canvas.setAttribute("aria-label", text.chartLabel);
  resetBtn.setAttribute("aria-label", text.resetLabel);
  resetBtn.setAttribute("title", text.resetLabel);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = text[element.dataset.i18n];
  });

  languageButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === language);
  });

  render();
}

form.addEventListener("input", render);
form.addEventListener("change", render);
resetBtn.addEventListener("click", () => {
  ids.forEach((id) => {
    document.querySelector(`#${id}`).value = defaults[id];
  });
  selectIds.forEach((id) => {
    document.querySelector(`#${id}`).value = selectDefaults[id];
  });
  render();
});
languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});
exportBtn.addEventListener("click", exportReport);
window.addEventListener("resize", render);

setLanguage(currentLanguage);
