/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import Chart from 'chart.js/auto';
import {
  Brain,
  MessageSquare,
  Award,
  RotateCcw,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Heart,
  Info
} from 'lucide-react';

interface ClientProfile {
  id: string;
  name: string;
  age: number;
  job: string;
  city: string;
  pf: string;
  goal: string;
  bl: string;
  be: string;
  in: string;
  co: string;
  bg: string;
  fe: number;
  gr: number;
  cn: number;
  tr: number;
  st: number;
  dlg: { w: 'cl' | 'ad'; t: string }[];
  ch: { t: string; ok: boolean; fb: string }[][];
}

const CLIENTS: Record<string, ClientProfile> = {
  priya: {
    id: 'priya',
    name: 'Priya Sharma',
    age: 35,
    job: 'IT Professional',
    city: 'Bengaluru',
    pf: '₹25 lakh',
    goal: 'Retirement in 25 years',
    bl: 'Loss aversion 8/10',
    be: 'Recency bias · Anchoring',
    in: 'PS',
    co: '#922B21',
    bg: '#FDEDEC',
    fe: 82,
    gr: 20,
    cn: 35,
    tr: 65,
    st: 75,
    dlg: [
      { w: 'cl', t: 'My portfolio is down ₹4.5 lakhs! I cannot take this anymore. Should I move everything to FD?' },
      { w: 'cl', t: 'But what if it drops another 20%? I feel sick every time I open the app. My money is disappearing.' },
      { w: 'cl', t: 'I read that we are heading into a recession. Maybe I should move 50% out?' }
    ],
    ch: [
      [
        { t: 'A) "Yes, FD is safer. Let\'s protect what you have."', ok: false, fb: '❌ Wrong. Validates panic selling — locks in the loss and misses the recovery. This is the most costly advisor error.' },
        { t: 'B) "I understand the stress. Let\'s look at what your portfolio needs to do in 25 years, not today."', ok: true, fb: '✅ Correct! Reframes from portfolio value to goal progress. Activates System 2. CALM framework: Clarify + Maintain.' },
        { t: 'C) "Markets always recover. Just stop worrying."', ok: false, fb: '❌ Wrong. Dismisses the emotion without addressing it. Trust drops sharply. Never tell clients not to worry.' }
      ],
      [
        { t: 'A) "You\'re right to be worried. Let\'s move 50% to safety."', ok: false, fb: '❌ Wrong. Partial capitulation still locks in losses and validates fear-based decision-making.' },
        { t: 'B) "That fear is completely normal — it means you care about your future. Let\'s look at historical recoveries together."', ok: true, fb: '✅ Correct! Validates emotion first (CALM: Listen), then redirects to evidence (CALM: Maintain). Perfect sequence.' },
        { t: 'C) "If you move to FD you\'ll never beat inflation. You cannot afford this."', ok: false, fb: '❌ Wrong. Correct content but delivered as pressure. Client will comply resentfully or look for a new advisor.' }
      ],
      [
        { t: 'A) "Ignore that article — journalists do not understand markets."', ok: false, fb: '❌ Wrong. Dismisses her source of information and makes her feel foolish. Adversarial dynamic established.' },
        { t: 'B) "Even if a recession comes — which no one can predict — let\'s see what that meant historically for a 25-year investor."', ok: true, fb: '✅ Correct! Acknowledges uncertainty honestly, uses evidence, personalises to her horizon. Confirmation bias antidote done right.' },
        { t: 'C) "Recessions are great buying opportunities! We should invest more."', ok: false, fb: '❌ Wrong. Tone-deaf during active panic. Client needs grounding, not cheerleading that feels disconnected from her reality.' }
      ]
    ]
  },
  rajesh: {
    id: 'rajesh',
    name: 'Rajesh Gupta',
    age: 45,
    job: 'Entrepreneur',
    city: 'Mumbai',
    pf: '₹1.2 crore',
    goal: 'Retire at 55 (10 years)',
    bl: 'Overconfidence 9/10',
    be: 'Confirmation bias · Illusion of control',
    in: 'RG',
    co: '#7D6608',
    bg: '#FEF9E7',
    fe: 15,
    gr: 85,
    cn: 92,
    tr: 55,
    st: 20,
    dlg: [
      { w: 'cl', t: 'I have been in markets 15 years. Last quarter I made 18% — my fund made only 11%. I know when to buy and sell.' },
      { w: 'cl', t: 'I want to put 40% into 3 small-cap stocks I\'ve been researching. Very confident about them.' },
      { w: 'cl', t: 'You keep talking about diversification. That is for people who do not know what they are doing.' }
    ],
    ch: [
      [
        { t: 'A) "Impressive! Let\'s review your stock picks then."', ok: false, fb: '❌ Wrong. Reinforces overconfidence. One quarter of returns is statistically meaningless. You have abandoned your coaching role.' },
        { t: 'B) "Great quarter. Can we look at your 5-year risk-adjusted return vs. the Nifty?"', ok: true, fb: '✅ Correct! Acknowledges the win without inflating it, then introduces longer-term evidence. WRAP: Reality-test assumptions.' },
        { t: 'C) "One good quarter means nothing. Most active investors underperform."', ok: false, fb: '❌ Wrong. Content is correct, delivery is adversarial. Rajesh dismisses it as defensive advisor talk and trust drops.' }
      ],
      [
        { t: 'A) "Three stocks is risky. Let\'s limit it to one."', ok: false, fb: '❌ Wrong. Arbitrary compromise without evidence. He will do all three without telling you.' },
        { t: 'B) "Tell me your research process. What would need to be true for all 3 to go wrong simultaneously?"', ok: true, fb: '✅ Correct! WRAP: Widen options + Reality-test. Getting Rajesh to articulate the downside engages System 2 without confrontation.' },
        { t: 'C) "I cannot recommend 40% in 3 stocks. That is against my fiduciary duty."', ok: false, fb: '❌ Wrong. Correct position, wrong tactic. Invoking fiduciary duty triggers reactance. He moves the portfolio without you.' }
      ],
      [
        { t: 'A) "You\'re right — diversification is for people without conviction."', ok: false, fb: '❌ Wrong. Completely abandons your professional responsibility. You have stopped coaching and started validating harmful beliefs.' },
        { t: 'B) "Let\'s run the numbers: what does retirement look like if these 3 stocks fall 50%?"', ok: true, fb: '✅ Correct! Making the downside concrete is the most effective overconfidence intervention. Specific numbers override narrative every time.' },
        { t: 'C) "Markowitz won a Nobel Prize for diversification. You think you know better?"', ok: false, fb: '❌ Wrong. Condescending ego-threat. Rajesh mentally checks out and stops listening entirely.' }
      ]
    ]
  },
  vikram: {
    id: 'vikram',
    name: 'Vikram & Anjali Desai',
    age: 52,
    job: 'Approaching retirement',
    city: 'Delhi',
    pf: '₹3.5 crore',
    goal: 'Retire in 3 years',
    bl: 'Panic + Loss aversion 9/10',
    be: 'Recency bias · Herding (neighbour effect)',
    in: 'VD',
    co: '#6C3483',
    bg: '#F5EEF8',
    fe: 90,
    gr: 10,
    cn: 20,
    tr: 58,
    st: 95,
    dlg: [
      { w: 'cl', t: 'Markets are down 35%. We retire in 3 years. Vikram wants to sell everything. I want to hold. Please tell us what to do.' },
      { w: 'cl', t: 'Our neighbour moved everything to FD after the crash. He says equity is too risky at our age. Are we making a mistake?' },
      { w: 'cl', t: 'If this falls another 10% we will have to delay retirement by 5 years. We cannot do that. What is our actual risk?' }
    ],
    ch: [
      [
        { t: 'A) "Vikram is right — capital preservation is the priority at your age."', ok: false, fb: '❌ Wrong. Capitulates to panic at precisely the wrong moment. ₹3.5Cr in 60/40 three years before retirement is not automatically wrong.' },
        { t: 'B) "You both made the right call to reach out first. Let\'s look at your funded status before deciding anything."', ok: true, fb: '✅ Correct! Acknowledges both perspectives, creates a pause, redirects to data. Manages couple conflict professionally. CALM: Listen first.' },
        { t: 'C) "Anjali is right. Vikram, trust the process we set up."', ok: false, fb: '❌ Wrong. Taking sides in a couple\'s disagreement destroys trust with Vikram and creates a lasting relationship fracture.' }
      ],
      [
        { t: 'A) "Your neighbour made a mistake. Do not copy him."', ok: false, fb: '❌ Wrong. Dismissing the neighbour dismisses their anxiety. Address the social proof respectfully, then personalise to their situation.' },
        { t: 'B) "Your neighbour\'s situation may differ from yours. Let\'s calculate your specific funded ratio first."', ok: true, fb: '✅ Correct! Separates their situation from the neighbour\'s (counters herding), then grounds in their specific data. Personalisation beats platitudes.' },
        { t: 'C) "Markets always recover. Your neighbour will regret this."', ok: false, fb: '❌ Wrong. Too generic for a 3-year horizon fear. Predicting the neighbour\'s regret is speculative and unprofessional.' }
      ],
      [
        { t: 'A) "Honestly a 5-year delay might be necessary. Better safe than sorry."', ok: false, fb: '❌ Wrong. Worst message during active crisis. Confirms their worst fear without data. Will trigger immediate panic selling.' },
        { t: 'B) "Let\'s calculate what another 10% actually means for your plan. The numbers may be more reassuring than you expect."', ok: true, fb: '✅ Correct! Converts fear into a solvable problem. Most panicking clients imagine worse scenarios than reality. Data is genuinely calming. CALM: Clarify.' },
        { t: 'C) "Stop checking your portfolio every day — it is making things worse."', ok: false, fb: '❌ Wrong. True, but telling someone to stop being anxious does not make them less anxious. Address the root cause first.' }
      ]
    ]
  }
};

const BIAS_DATA_DETAILS = [
  { id: 'la', name: 'Loss Aversion', desc: 'Losses feel ~2× more intense than equivalent gains. Causes panic selling at market bottoms and holding onto losers in denial.', tip: 'Reframe as goal progress. Pre-commitment contracts. Mandatory 48h cooling-off periods.' },
  { id: 'oc', name: 'Overconfidence', desc: 'Overestimating predictive ability, control over stochastic outcomes, and information edge. Leads to excessive trading and concentrated bets.', tip: 'Audit 5-year risk-adjusted track record vs. Nifty 50. Structured calibration exercises.' },
  { id: 'he', name: 'Herding Tendency', desc: 'Following crowd psychology out of fear of missing out (FOMO) or social validation. Sparks euphoric bubbles and catastrophic panics.', tip: 'Counter with empirical crowd performance data at market peaks and historical capitulation troughs.' },
  { id: 're', name: 'Recency Bias', desc: 'Overweighting recent short-term price action and extrapolating it indefinitely into multi-decade horizons.', tip: 'Ground clients in 20-year rolling return distributions and long-term base rates.' },
  { id: 'an', name: 'Anchoring', desc: 'Fixating on an arbitrary reference point (e.g., purchase price or 52-week high) rather than forward expected returns.', tip: 'Shift cognitive anchor from purchase price to retirement cash flow required and present business fundamentals.' },
  { id: 'cf', name: 'Confirmation Bias', desc: 'Actively hunting for agreeing viewpoints on social media while ignoring warning signals and contradictory balance sheet data.', tip: 'Pre-mortem analysis, assigning a devil\'s advocate role, and structured contrary hypothesis testing.' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'bias' | 'coach' | 'crisis' | 'prof'>('bias');

  // Bias Profiler State
  const [biases, setBiases] = useState({
    la: 7,
    oc: 4,
    he: 5,
    re: 6,
    an: 5,
    cf: 4
  });

  // Client Coaching State
  const [activeClientKey, setActiveClientKey] = useState<string>('priya');
  const [clientStep, setClientStep] = useState<number>(0);
  const [sessionResponses, setSessionResponses] = useState<{ [clientKey: string]: { selected: number; ok: boolean }[] }>({
    priya: [],
    rajesh: [],
    vikram: []
  });
  const [totalQuestions, setTotalQuestions] = useState<number>(0);
  const [correctQuestions, setCorrectQuestions] = useState<number>(0);
  const [activeFeedback, setActiveFeedback] = useState<{ text: string; ok: boolean } | null>(null);
  const [isAnswering, setIsAnswering] = useState(false);

  // Crisis Simulation State
  const [crisisDecline, setCrisisDecline] = useState<number>(30);
  const [crisisPanic, setCrisisPanic] = useState<number>(7);
  const [crisisTrust, setCrisisTrust] = useState<number>(6);
  const [crisisYears, setCrisisYears] = useState<number>(15);

  // Chart References
  const crisisChartRef = useRef<HTMLCanvasElement | null>(null);
  const radarChartRef = useRef<HTMLCanvasElement | null>(null);
  const crisisChartInstance = useRef<Chart | null>(null);
  const radarChartInstance = useRef<Chart | null>(null);


  // Bias Calculation
  const biasValues = [biases.la, biases.oc, biases.he, biases.re, biases.an, biases.cf];
  const overallRisk = Math.round((biasValues.reduce((a, b) => a + b, 0) / 6) * 10);
  const disciplineScore = Math.max(10, 100 - overallRisk * 4);
  const annualBehaviorGap = ((biases.la * 0.3 + biases.oc * 0.25 + biases.he * 0.2 + biases.re * 0.15 + (biases.an + biases.cf) * 0.05) / 10 * 3.84).toFixed(1);
  const gapFloat = parseFloat(annualBehaviorGap);
  const compoundCost25Yr = Math.round(Math.pow(1 + gapFloat / 100, 25) * 100000 - 100000);

  const biasNames = ['Loss Aversion', 'Overconfidence', 'Herding Tendency', 'Recency Bias', 'Anchoring', 'Confirmation Bias'];
  const maxBiasIndex = biasValues.indexOf(Math.max(...biasValues));
  const dominantBias = biasNames[maxBiasIndex];

  // Preset Bias Profiles
  const applyPreset = (preset: 'priya' | 'rajesh' | 'vikram' | 'balanced') => {
    if (preset === 'priya') setBiases({ la: 9, oc: 2, he: 7, re: 8, an: 7, cf: 5 });
    if (preset === 'rajesh') setBiases({ la: 3, oc: 9, he: 4, re: 6, an: 5, cf: 8 });
    if (preset === 'vikram') setBiases({ la: 8, oc: 3, he: 9, re: 9, an: 8, cf: 6 });
    if (preset === 'balanced') setBiases({ la: 3, oc: 3, he: 3, re: 3, an: 3, cf: 3 });
  };

  // Coaching Answer
  const handleChoice = (optionIndex: number) => {
    if (isAnswering) return;
    const client = CLIENTS[activeClientKey];
    const stepChoices = client.ch[clientStep];
    if (!stepChoices) return;
    const choice = stepChoices[optionIndex];

    setIsAnswering(true);
    setTotalQuestions(prev => prev + 1);
    if (choice.ok) {
      setCorrectQuestions(prev => prev + 1);
      confetti({ particleCount: 35, spread: 60, origin: { y: 0.7 } });
    }

    setActiveFeedback({ text: choice.fb, ok: choice.ok });

    setSessionResponses(prev => {
      const clientResps = prev[activeClientKey] || [];
      return {
        ...prev,
        [activeClientKey]: [...clientResps, { selected: optionIndex, ok: choice.ok }]
      };
    });

    setTimeout(() => {
      setClientStep(prev => prev + 1);
      setActiveFeedback(null);
      setIsAnswering(false);
    }, 2200);
  };

  const restartClientSession = () => {
    setClientStep(0);
    setActiveFeedback(null);
    setSessionResponses(prev => ({
      ...prev,
      [activeClientKey]: []
    }));
  };

  // Crisis Calculations
  const panicSellRisk = Math.min(97, Math.max(5, Math.round(crisisPanic * 10 + crisisDecline * 0.4 - crisisTrust * 5 - crisisYears * 1.2)));
  const recoveryYearsEstimate = crisisDecline < 20 ? 1 : crisisDecline < 35 ? 3 : crisisDecline < 45 ? 5 : 7;
  const urgencyLabel = crisisPanic >= 8 ? 'Critical' : crisisPanic >= 6 ? 'High' : crisisPanic >= 4 ? 'Moderate' : 'Low';
  const urgencyBadgeColor = crisisPanic >= 8 ? 'bg-red-100 text-red-800 border-red-200' : crisisPanic >= 6 ? 'bg-amber-100 text-amber-800 border-amber-200' : 'bg-blue-100 text-blue-800 border-blue-200';
  const advisorEffectiveness = crisisTrust * 10;

  // Crisis Interventions List
  const crisisInterventions = [];
  if (crisisPanic >= 7) {
    crisisInterventions.push({ ic: '📞', title: 'Emergency Phone Call (Voice)', desc: 'Call immediately — spoken voice soothes the amygdala and reduces panic 40% more effectively than any text or email.', badge: 'Critical', color: 'bg-red-50 text-red-700 border-red-200' });
  }
  if (crisisTrust <= 5) {
    crisisInterventions.push({ ic: '📜', title: 'Historical Relationship Reference', desc: 'Reference past crisis recoveries you successfully navigated together. Shared survival history is 3x more persuasive.', badge: 'High', color: 'bg-amber-50 text-amber-700 border-amber-200' });
  }
  if (crisisYears >= 10) {
    crisisInterventions.push({ ic: '🎯', title: 'Funded Ratio & Glide Path Review', desc: `With ${crisisYears} years until target date, demonstrate current funded ratio — the client has significantly more buffer than their anxiety suggests.`, badge: 'High', color: 'bg-amber-50 text-amber-700 border-amber-200' });
  }
  if (crisisDecline >= 25) {
    crisisInterventions.push({ ic: '📊', title: 'Sensex / Historical Recovery Chart', desc: `Every BSE Sensex crash >20% in modern financial history has fully recovered in under ${recoveryYearsEstimate} years. Walk through the recovery timeline.`, badge: 'Medium', color: 'bg-blue-50 text-blue-700 border-blue-200' });
  }
  crisisInterventions.push({ ic: '📋', title: 'Investment Policy Statement (IPS) Invocation', desc: 'Invoke pre-agreed rules: "We signed this rebalancing policy precisely for market events like today so emotion doesn\'t dictate our destiny."', badge: 'Standard', color: 'bg-purple-50 text-purple-700 border-purple-200' });
  crisisInterventions.push({ ic: '⏸️', title: '48-Hour Cooling-Off Protocol', desc: 'Offer a mandatory 48-hour pause before placing sell trades to allow cortisol levels to normalize.', badge: 'Standard', color: 'bg-purple-50 text-purple-700 border-purple-200' });

  // Profile Calculations
  const accuracyPct = totalQuestions > 0 ? Math.round((correctQuestions / totalQuestions) * 100) : 0;
  const selfAwarenessScore = Math.max(20, 100 - (biases.la + biases.oc) * 4);
  const careerLevelTitle = accuracyPct >= 85 ? 'Senior Behavioral Coach' : accuracyPct >= 65 ? 'Associate Coach' : accuracyPct >= 40 ? 'Behavioral Apprentice' : 'Self-Aware Investor';

  // Render Charts when tabs change or values update
  useEffect(() => {
    if (activeTab === 'crisis' && crisisChartRef.current) {
      if (crisisChartInstance.current) {
        crisisChartInstance.current.destroy();
      }
      const ctx = crisisChartRef.current.getContext('2d');
      if (ctx) {
        crisisChartInstance.current = new Chart(ctx, {
          type: 'bar',
          data: {
            labels: ['1987\nBlack Mon', '2000–02\nDot-com', '2008\nGFC', '2015\nChina', '2020\nCOVID', 'India\n2008 Crash'],
            datasets: [
              {
                label: 'Months to Full Recovery',
                data: [20, 55, 49, 14, 6, 18],
                backgroundColor: 'rgba(108, 52, 131, 0.75)',
                borderColor: '#6C3483',
                borderWidth: 1.5,
                borderRadius: 6
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: {
                callbacks: {
                  label: context => `${context.parsed.y} months to 100% recovery`
                }
              }
            },
            scales: {
              x: {
                ticks: { font: { size: 11 }, color: '#4B5563' },
                grid: { display: false }
              },
              y: {
                ticks: { font: { size: 11 }, color: '#4B5563' },
                grid: { color: 'rgba(0, 0, 0, 0.05)' },
                title: { display: true, text: 'Months to Breakeven', font: { size: 11, weight: 'bold' }, color: '#4B5563' }
              }
            }
          }
        });
      }
    }

    return () => {
      if (crisisChartInstance.current) {
        crisisChartInstance.current.destroy();
        crisisChartInstance.current = null;
      }
    };
  }, [activeTab]);

  useEffect(() => {
    if (activeTab === 'prof' && radarChartRef.current) {
      if (radarChartInstance.current) {
        radarChartInstance.current.destroy();
      }
      const ctx = radarChartRef.current.getContext('2d');
      if (ctx) {
        const radarScores = [
          Math.min(100, accuracyPct + 10),
          Math.min(100, accuracyPct + 5),
          Math.min(100, selfAwarenessScore),
          Math.min(100, accuracyPct + 15),
          Math.min(100, accuracyPct),
          Math.min(100, selfAwarenessScore + 10)
        ];

        radarChartInstance.current = new Chart(ctx, {
          type: 'radar',
          data: {
            labels: ['Bias Recognition', 'Intervention Timing', 'Self-Awareness', 'Crisis Coaching', 'Client Retention', 'Process Design'],
            datasets: [
              {
                label: 'Coaching Competency Score',
                data: radarScores,
                backgroundColor: 'rgba(108, 52, 131, 0.18)',
                borderColor: '#6C3483',
                borderWidth: 2.5,
                pointBackgroundColor: '#6C3483',
                pointBorderColor: '#fff',
                pointHoverRadius: 6,
                pointRadius: 4.5
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false }
            },
            scales: {
              r: {
                min: 0,
                max: 100,
                ticks: { stepSize: 25, font: { size: 9 }, color: '#6B7280' },
                grid: { color: 'rgba(0, 0, 0, 0.08)' },
                angleLines: { color: 'rgba(0, 0, 0, 0.08)' },
                pointLabels: { font: { size: 11, weight: 'bold' }, color: '#374151' }
              }
            }
          }
        });
      }
    }

    return () => {
      if (radarChartInstance.current) {
        radarChartInstance.current.destroy();
        radarChartInstance.current = null;
      }
    };
  }, [activeTab, accuracyPct, selfAwarenessScore]);

  // Career Levels
  const careerLevels = [
    { num: 1, title: 'Self-Aware Investor', xp: '0–500 XP', desc: 'Investor mode unlocked; personal bias tracking tools enabled' },
    { num: 2, title: 'Behavioral Apprentice', xp: '501–1,500 XP', desc: 'Advisor mode Level 3; basic client coaching simulations' },
    { num: 3, title: 'Associate Coach', xp: '1,501–3,500 XP', desc: 'Advisor mode Level 4; Arena access & conflict navigation' },
    { num: 4, title: 'Senior Coach', xp: '3,501–7,000 XP', desc: 'Advisor mode Level 5; advanced cognitive reframing tech' },
    { num: 5, title: 'Lead Behavioral Coach', xp: '7,001–12,000 XP', desc: 'Advisor mode Level 6; custom Crisis Sandbox generation' },
    { num: 6, title: 'Behavioral Specialist', xp: '12,001–20,000 XP', desc: 'All features active; historical crash replay master' },
    { num: 7, title: 'Behavioral Master', xp: '20,001+ XP', desc: 'Global leaderboard rank; custom scenario builder' }
  ];
  const activeLevelNum = accuracyPct >= 90 ? 7 : accuracyPct >= 75 ? 5 : accuracyPct >= 60 ? 3 : accuracyPct >= 40 ? 2 : 1;

  // Achievements
  const achievements = [
    { name: 'Self-Aware', icon: '🔍', desc: 'Calibrated personal bias profile sliders', earned: true },
    { name: 'First Save', icon: '🛡️', desc: 'Prevented first client panic selling decision', earned: totalQuestions >= 1 },
    { name: 'Active Listener', icon: '👂', desc: 'Correctly identified client emotional state', earned: correctQuestions >= 1 },
    { name: 'Crisis Calm', icon: '⚓', desc: 'Executed a crisis intervention simulation', earned: true },
    { name: 'Trusted Voice', icon: '🤝', desc: 'Maintained 70%+ coaching accuracy', earned: accuracyPct >= 70 && totalQuestions >= 3 },
    { name: 'Bias Spotter', icon: '🎯', desc: 'Completed 6+ successful interventions', earned: correctQuestions >= 6 },
    { name: 'Master Reframer', icon: '🔄', desc: 'Maintained 80%+ coaching accuracy', earned: accuracyPct >= 80 && totalQuestions >= 3 },
    { name: 'Loss Aversion Hero', icon: '🏅', desc: 'Scored 100% on Priya Sharma session', earned: (sessionResponses['priya']?.length === 3 && sessionResponses['priya'].every(r => r.ok)) },
    { name: 'Mind Over Markets Master', icon: '🏆', desc: 'Unlocked all master coaching levels', earned: accuracyPct >= 85 && correctQuestions >= 6 }
  ];

  return (
    <div className="min-h-screen bg-[#F0F2F5] text-[#1C2833] flex flex-col font-sans">
      {/* Main Header */}
      <header className="bg-[#4A235A] text-white shadow-md">
        <div className="bg-[#6C3483] px-4 sm:px-8 py-3.5">
          <div className="max-w-6xl mx-auto flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center text-2xl shadow-inner border border-white/20">
              🧠
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Mind Over Markets</h1>
              <p className="text-xs text-purple-200/90 font-medium">
                The Behavioral Coaching Challenge · Interactive Simulation
              </p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="max-w-6xl mx-auto flex overflow-x-auto scrollbar-none px-4 sm:px-8">
          <button
            onClick={() => setActiveTab('bias')}
            className={`py-3 px-4 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all border-b-2 flex items-center gap-2 ${
              activeTab === 'bias'
                ? 'text-white border-purple-200 bg-white/5'
                : 'text-purple-200/70 border-transparent hover:text-white hover:bg-white/5'
            }`}
          >
            <span>🔍</span>
            <span>Bias Profiler</span>
          </button>

          <button
            onClick={() => setActiveTab('coach')}
            className={`py-3 px-4 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all border-b-2 flex items-center gap-2 ${
              activeTab === 'coach'
                ? 'text-white border-purple-200 bg-white/5'
                : 'text-purple-200/70 border-transparent hover:text-white hover:bg-white/5'
            }`}
          >
            <span>💬</span>
            <span>Coach a Client</span>
            {totalQuestions > 0 && (
              <span className="bg-purple-300 text-purple-950 font-bold px-1.5 py-0.2 rounded-full text-[10px]">
                {correctQuestions}/{totalQuestions}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('crisis')}
            className={`py-3 px-4 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all border-b-2 flex items-center gap-2 ${
              activeTab === 'crisis'
                ? 'text-white border-purple-200 bg-white/5'
                : 'text-purple-200/70 border-transparent hover:text-white hover:bg-white/5'
            }`}
          >
            <span>⚡</span>
            <span>Crisis Simulation</span>
          </button>

          <button
            onClick={() => setActiveTab('prof')}
            className={`py-3 px-4 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all border-b-2 flex items-center gap-2 ${
              activeTab === 'prof'
                ? 'text-white border-purple-200 bg-white/5'
                : 'text-purple-200/70 border-transparent hover:text-white hover:bg-white/5'
            }`}
          >
            <span>🏆</span>
            <span>My Profile</span>
          </button>

        </nav>
      </header>

      {/* Main Body Content */}
      <main className="max-w-6xl mx-auto w-full p-4 sm:p-6 flex-1">

        {/* TAB 1: BIAS PROFILER */}
        {activeTab === 'bias' && (
          <div className="space-y-5 animate-in fade-in duration-200">
            {/* Presets Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-white rounded-xl p-3 shadow-sm border border-gray-200">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-purple-600" />
                Quick Preset Archetypes:
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => applyPreset('priya')}
                  className="px-2.5 py-1 text-xs font-medium rounded-lg bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 transition"
                >
                  Priya (Loss Averse)
                </button>
                <button
                  onClick={() => applyPreset('rajesh')}
                  className="px-2.5 py-1 text-xs font-medium rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200 transition"
                >
                  Rajesh (Overconfident)
                </button>
                <button
                  onClick={() => applyPreset('vikram')}
                  className="px-2.5 py-1 text-xs font-medium rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 transition"
                >
                  Vikram (Panic & Herd)
                </button>
                <button
                  onClick={() => applyPreset('balanced')}
                  className="px-2.5 py-1 text-xs font-medium rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition"
                >
                  Disciplined Benchmark
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Left Column: Sliders & Profile summary */}
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center gap-2">
                    <span>⚙️</span> Set Your Bias Levels (1–10)
                  </h3>

                  <div className="space-y-3.5">
                    {[
                      { key: 'la', label: 'Loss Aversion', val: biases.la },
                      { key: 'oc', label: 'Overconfidence', val: biases.oc },
                      { key: 'he', label: 'Herding Tendency', val: biases.he },
                      { key: 're', label: 'Recency Bias', val: biases.re },
                      { key: 'an', label: 'Anchoring', val: biases.an },
                      { key: 'cf', label: 'Confirmation Bias', val: biases.cf }
                    ].map(item => (
                      <div key={item.key} className="flex items-center gap-3">
                        <label className="text-xs sm:text-sm font-medium text-gray-700 w-36 sm:w-44 shrink-0">
                          {item.label}
                        </label>
                        <input
                          type="range"
                          min="1"
                          max="10"
                          value={item.val}
                          onChange={e =>
                            setBiases(prev => ({
                              ...prev,
                              [item.key]: parseInt(e.target.value) || 1
                            }))
                          }
                          className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#6C3483]"
                        />
                        <span className="font-bold text-sm text-gray-900 w-8 text-right font-mono">
                          {item.val}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Behavioral Profile Diagnosis */}
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-2">
                    <span>👤</span> Behavioral Diagnostic Summary
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-3">
                    Primary bias detected: <strong className="text-[#6C3483] font-bold">{dominantBias}</strong>.
                    Estimated annual behavior gap: <strong className="text-red-700 font-bold">{annualBehaviorGap}%</strong> drag.
                    <br />
                    Over a 25-year compounding period, this behavior gap erodes{' '}
                    <strong className="text-gray-900 font-bold">
                      ₹{compoundCost25Yr.toLocaleString('en-IN')}
                    </strong>{' '}
                    in purchasing power for every ₹1,00,000 invested.
                  </p>
                  <div className="bg-purple-50 text-[#4A235A] border-l-4 border-[#6C3483] p-3 rounded-r-lg text-xs leading-relaxed">
                    💡 <strong>Advisor Prescription:</strong> Address {dominantBias.toLowerCase()} first through structured investment policy statements (IPS), pre-commitment contracts, and objective historical data reframing.
                  </div>
                </div>
              </div>

              {/* Right Column: Key Metrics & Bias Breakdown */}
              <div className="space-y-4">
                {/* 3 Metric Cards */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 flex flex-col justify-between">
                    <span className="text-[11px] text-gray-500 font-medium">Behavioral Risk</span>
                    <div className="my-1">
                      <span className="text-2xl font-black text-gray-900">{overallRisk}</span>
                      <span className="text-xs text-gray-500">/100</span>
                    </div>
                    <span
                      className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full w-max ${
                        overallRisk > 60
                          ? 'bg-red-100 text-red-800'
                          : overallRisk > 40
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {overallRisk > 60 ? 'High Risk' : overallRisk > 40 ? 'Moderate' : 'Low Risk'}
                    </span>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 flex flex-col justify-between">
                    <span className="text-[11px] text-gray-500 font-medium">Discipline Score</span>
                    <div className="my-1">
                      <span className="text-2xl font-black text-gray-900">{disciplineScore}</span>
                      <span className="text-xs text-gray-500">/100</span>
                    </div>
                    <span className="text-[10px] text-gray-500 font-medium">System 2 control</span>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 flex flex-col justify-between">
                    <span className="text-[11px] text-gray-500 font-medium">Annual Behavior Gap</span>
                    <div className="my-1">
                      <span className="text-2xl font-black text-red-600">{annualBehaviorGap}%</span>
                    </div>
                    <span className="text-[10px] text-gray-500 font-medium">Est. return drag/yr</span>
                  </div>
                </div>

                {/* Bias Breakdown Cards */}
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-2">
                    <span>📊</span> Breakdown & Coaching Interventions
                  </h3>
                  <div className="space-y-3">
                    {BIAS_DATA_DETAILS.map(b => {
                      const val = biases[b.id as keyof typeof biases];
                      return (
                        <div key={b.id} className="border border-gray-200 rounded-xl p-3.5 hover:border-purple-300 transition-colors bg-white">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-xs sm:text-sm font-bold text-gray-900">
                              {b.name}
                            </span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                val > 7
                                  ? 'bg-red-100 text-red-800'
                                  : val > 4
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}
                            >
                              {val}/10
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 mb-2 leading-relaxed">{b.desc}</p>
                          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mb-2">
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{
                                width: `${val * 10}%`,
                                backgroundColor: val > 7 ? '#E53935' : val > 4 ? '#F57C00' : '#2E7D32'
                              }}
                            />
                          </div>
                          <div className="bg-sky-50 text-sky-900 text-[11px] p-2 rounded-lg leading-relaxed flex items-start gap-1.5">
                            <span className="shrink-0">💡</span>
                            <span>
                              <strong>Advisor Protocol:</strong> {b.tip}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: COACH A CLIENT */}
        {activeTab === 'coach' && (
          <div className="space-y-5 animate-in fade-in duration-200">
            {/* Client selector tabs */}
            <div className="flex flex-wrap gap-2.5">
              {[
                { key: 'priya', label: '😰 Priya — Loss Averse', sub: '₹25L · IT Professional' },
                { key: 'rajesh', label: '📈 Rajesh — Overconfident', sub: '₹1.2Cr · Entrepreneur' },
                { key: 'vikram', label: '😱 Vikram & Anjali — Panic', sub: '₹3.5Cr · Pre-retirement' }
              ].map(c => (
                <button
                  key={c.key}
                  onClick={() => {
                    setActiveClientKey(c.key);
                    setClientStep(0);
                    setActiveFeedback(null);
                  }}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all border ${
                    activeClientKey === c.key
                      ? 'border-[#6C3483] bg-purple-100/80 text-[#6C3483] shadow-sm'
                      : 'border-gray-300 bg-white text-gray-600 hover:border-purple-400 hover:text-purple-700'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Left Column: Client Profile & Emotional State */}
              <div className="space-y-4">
                {/* Profile Card */}
                {(() => {
                  const cl = CLIENTS[activeClientKey];
                  return (
                    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center gap-2">
                        <span>👤</span> Client Dossier
                      </h3>

                      <div className="flex items-center gap-3.5 mb-4">
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-base shadow-sm shrink-0"
                          style={{ backgroundColor: cl.bg, color: cl.co }}
                        >
                          {cl.in}
                        </div>
                        <div>
                          <h4 className="font-bold text-base text-gray-900">{cl.name}</h4>
                          <p className="text-xs text-gray-500">
                            {cl.age} years · {cl.job} · {cl.city}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs mb-3 bg-gray-50 p-3 rounded-lg border border-gray-100">
                        <div>
                          <span className="text-gray-500">Portfolio:</span>{' '}
                          <strong className="text-gray-900 font-bold">{cl.pf}</strong>
                        </div>
                        <div>
                          <span className="text-gray-500">Goal:</span>{' '}
                          <span className="text-gray-800 font-medium">{cl.goal}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="bg-red-50 text-red-700 border border-red-200 px-2.5 py-0.5 rounded-full text-xs font-semibold">
                          {cl.bl}
                        </span>
                        <span className="text-xs text-gray-500">Also influenced by: {cl.be}</span>
                      </div>
                    </div>
                  );
                })()}

                {/* Emotional State Bars */}
                {(() => {
                  const cl = CLIENTS[activeClientKey];
                  const emotions = [
                    { label: 'Fear & Loss Dread', val: cl.fe, color: '#E53935' },
                    { label: 'Greed / FOMO', val: cl.gr, color: '#F57C00' },
                    { label: 'Market Overconfidence', val: cl.cn, color: '#1565C0' },
                    { label: 'Trust in Advisor', val: cl.tr, color: '#2E7D32' },
                    { label: 'Cognitive Stress Level', val: cl.st, color: '#6A1B9A' }
                  ];

                  return (
                    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Heart className="w-3.5 h-3.5 text-rose-500" /> Client Emotional State
                        </span>
                        <span className="text-[10px] text-gray-400 font-normal">Updated in real time</span>
                      </h3>

                      <div className="space-y-3">
                        {emotions.map(em => (
                          <div key={em.label}>
                            <div className="flex justify-between text-xs text-gray-600 mb-1">
                              <span>{em.label}</span>
                              <span className="font-bold text-gray-900">{em.val}%</span>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all duration-500"
                                style={{ width: `${em.val}%`, backgroundColor: em.color }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Right Column: Coaching Dialogue & Choices */}
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 flex items-center gap-2">
                      <MessageSquare className="w-3.5 h-3.5 text-[#6C3483]" />
                      Coaching Session — Round {Math.min(clientStep + 1, 3)} of 3
                    </h3>
                    <button
                      onClick={restartClientSession}
                      className="text-xs text-purple-700 hover:text-purple-900 font-medium flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Restart</span>
                    </button>
                  </div>

                  {/* Dialogue thread */}
                  {(() => {
                    const cl = CLIENTS[activeClientKey];
                    const activeDialogues = cl.dlg.slice(0, clientStep + 1);

                    return (
                      <div className="space-y-3.5 mb-5 min-h-[160px]">
                        {activeDialogues.map((d, idx) => (
                          <div key={idx} className="space-y-1">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                              {cl.name}
                            </div>
                            <div className="bg-gray-100 text-gray-800 p-3.5 rounded-2xl rounded-tl-sm text-xs sm:text-sm leading-relaxed max-w-[92%] shadow-xs">
                              {d.t}
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })()}

                  {/* Active Choices or Completed State */}
                  {(() => {
                    const cl = CLIENTS[activeClientKey];
                    const currentChoices = cl.ch[clientStep];

                    if (clientStep < cl.ch.length && currentChoices) {
                      return (
                        <div className="space-y-2">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 flex items-center gap-1.5">
                            <span>🖱️</span> Select Your Advisor Intervention:
                          </h4>
                          {currentChoices.map((c, i) => (
                            <button
                              key={i}
                              disabled={isAnswering}
                              onClick={() => handleChoice(i)}
                              className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-medium transition-all duration-150 leading-relaxed ${
                                isAnswering
                                  ? 'opacity-80 cursor-default'
                                  : 'hover:border-[#6C3483] hover:bg-purple-50 active:scale-[0.99] border-gray-200 bg-white text-gray-800'
                              }`}
                            >
                              {c.t}
                            </button>
                          ))}
                        </div>
                      );
                    } else {
                      // Session complete
                      const clientHistory = sessionResponses[activeClientKey] || [];
                      const correctCount = clientHistory.filter(h => h.ok).length;
                      const accuracy = Math.round((correctCount / Math.max(clientHistory.length, 1)) * 100);

                      return (
                        <div className="bg-purple-50 border border-purple-200 rounded-xl p-5 text-center space-y-3">
                          <div className="text-3xl">🎉</div>
                          <h4 className="font-bold text-base text-[#4A235A]">
                            Session with {cl.name} Complete!
                          </h4>
                          <p className="text-xs sm:text-sm text-purple-950">
                            You scored <strong>{correctCount} of {clientHistory.length}</strong> correct interventions ({accuracy}% accuracy).
                          </p>
                          <p className="text-xs text-purple-800/80">
                            {accuracy >= 70
                              ? 'Excellent behavioral coaching! You effectively activated System 2 reflection and protected the client from costly liquidation.'
                              : 'Keep practicing! Review the CALM (Clarify, Acknowledge, Listen, Maintain) framework to align emotional empathy with objective data.'}
                          </p>
                          <div className="pt-2 flex justify-center gap-3">
                            <button
                              onClick={restartClientSession}
                              className="px-4 py-2 bg-[#6C3483] text-white text-xs font-bold rounded-lg shadow-sm hover:bg-[#5B2C6F] transition"
                            >
                              Retry Scenario
                            </button>
                            <button
                              onClick={() => {
                                const nextKey = activeClientKey === 'priya' ? 'rajesh' : activeClientKey === 'rajesh' ? 'vikram' : 'priya';
                                setActiveClientKey(nextKey);
                                setClientStep(0);
                                setActiveFeedback(null);
                              }}
                              className="px-4 py-2 bg-white text-[#6C3483] border border-[#6C3483] text-xs font-bold rounded-lg hover:bg-purple-50 transition"
                            >
                              Next Client Scenario →
                            </button>
                          </div>
                        </div>
                      );
                    }
                  })()}
                </div>

                {/* Feedback Toast Box */}
                {activeFeedback && (
                  <div
                    className={`mt-4 p-3.5 rounded-xl text-xs sm:text-sm leading-relaxed font-medium animate-in fade-in duration-150 ${
                      activeFeedback.ok
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-rose-50 text-rose-800 border border-rose-200'
                    }`}
                  >
                    {activeFeedback.text}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CRISIS SIMULATION */}
        {activeTab === 'crisis' && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Left Column: Crisis Parameters & Interventions */}
              <div className="space-y-4">
                {/* Parameters Card */}
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center gap-2">
                    <TrendingUp className="w-3.5 h-3.5 text-rose-600" />
                    Simulate Market Shock Parameters
                  </h3>

                  <div className="space-y-3.5">
                    <div className="flex items-center gap-3">
                      <label className="text-xs sm:text-sm font-medium text-gray-700 w-36 sm:w-44 shrink-0">
                        Market Decline %:
                      </label>
                      <input
                        type="range"
                        min="5"
                        max="50"
                        value={crisisDecline}
                        onChange={e => setCrisisDecline(parseInt(e.target.value) || 5)}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#6C3483]"
                      />
                      <span className="font-bold text-sm text-rose-700 w-12 text-right font-mono">
                        -{crisisDecline}%
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <label className="text-xs sm:text-sm font-medium text-gray-700 w-36 sm:w-44 shrink-0">
                        Client Panic Level:
                      </label>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={crisisPanic}
                        onChange={e => setCrisisPanic(parseInt(e.target.value) || 1)}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#6C3483]"
                      />
                      <span className="font-bold text-sm text-gray-900 w-12 text-right font-mono">
                        {crisisPanic}/10
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <label className="text-xs sm:text-sm font-medium text-gray-700 w-36 sm:w-44 shrink-0">
                        Advisor Trust Level:
                      </label>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={crisisTrust}
                        onChange={e => setCrisisTrust(parseInt(e.target.value) || 1)}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#6C3483]"
                      />
                      <span className="font-bold text-sm text-emerald-700 w-12 text-right font-mono">
                        {crisisTrust}/10
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <label className="text-xs sm:text-sm font-medium text-gray-700 w-36 sm:w-44 shrink-0">
                        Years to Target Goal:
                      </label>
                      <input
                        type="range"
                        min="1"
                        max="30"
                        value={crisisYears}
                        onChange={e => setCrisisYears(parseInt(e.target.value) || 1)}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#6C3483]"
                      />
                      <span className="font-bold text-sm text-purple-800 w-12 text-right font-mono">
                        {crisisYears}yr
                      </span>
                    </div>
                  </div>
                </div>

                {/* 4 Stat Output Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div className="bg-white rounded-xl p-3.5 shadow-sm border border-gray-200 text-center">
                    <span className="text-[10px] text-gray-500 font-medium block mb-1">Panic-Sell Risk</span>
                    <span className="text-xl sm:text-2xl font-black text-rose-600 block">{panicSellRisk}%</span>
                    <span className="text-[9px] text-gray-400">Exit probability</span>
                  </div>

                  <div className="bg-white rounded-xl p-3.5 shadow-sm border border-gray-200 text-center">
                    <span className="text-[10px] text-gray-500 font-medium block mb-1">Urgency Level</span>
                    <div className="my-1">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${urgencyBadgeColor}`}>
                        {urgencyLabel}
                      </span>
                    </div>
                    <span className="text-[9px] text-gray-400">Intervention timing</span>
                  </div>

                  <div className="bg-white rounded-xl p-3.5 shadow-sm border border-gray-200 text-center">
                    <span className="text-[10px] text-gray-500 font-medium block mb-1">Recovery Estimate</span>
                    <span className="text-xl sm:text-2xl font-black text-gray-900 block">{recoveryYearsEstimate}yr</span>
                    <span className="text-[9px] text-gray-400">Historical avg</span>
                  </div>

                  <div className="bg-white rounded-xl p-3.5 shadow-sm border border-gray-200 text-center">
                    <span className="text-[10px] text-gray-500 font-medium block mb-1">Effectiveness</span>
                    <span className="text-xl sm:text-2xl font-black text-emerald-600 block">{advisorEffectiveness}%</span>
                    <span className="text-[9px] text-gray-400">Based on trust</span>
                  </div>
                </div>

                {/* Recommended Interventions Checklist */}
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      Priority Action Checklist
                    </span>
                    <span className="text-[10px] text-gray-400">Tailored to panic & trust</span>
                  </h3>

                  <div className="divide-y divide-gray-100">
                    {crisisInterventions.map((iv, idx) => (
                      <div key={idx} className="py-2.5 flex items-start gap-3">
                        <span className="text-lg shrink-0 mt-0.5">{iv.ic}</span>
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2 mb-0.5">
                            <h4 className="text-xs font-bold text-gray-900">{iv.title}</h4>
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${iv.color}`}>
                              {iv.badge}
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 leading-relaxed">{iv.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Historical Crash Chart & Coaching Insights */}
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 flex items-center gap-2">
                      <span>📊</span> Historical Market Crash Recovery Timelines
                    </h3>
                    <span className="text-[10px] bg-purple-50 text-purple-800 px-2 py-0.5 rounded-full font-semibold">
                      Historical Base Rates
                    </span>
                  </div>

                  <div className="relative h-64 w-full">
                    <canvas ref={crisisChartRef} />
                  </div>

                  <div className="mt-3 bg-gray-50 p-3 rounded-lg border border-gray-100 text-xs text-gray-600 leading-relaxed flex items-start gap-2">
                    <Info className="w-4 h-4 text-purple-700 shrink-0 mt-0.5" />
                    <div>
                      <strong>The Golden Coaching Rule:</strong> Every major market crash in modern history has fully recovered. When clients panic during a -{crisisDecline}% correction, presenting factual recovery distributions overrides panic emotions with System 2 rational analysis.
                    </div>
                  </div>
                </div>

                {/* Coaching Insight Directive */}
                <div className="bg-purple-50 border-l-4 border-[#6C3483] rounded-r-xl p-4 text-xs sm:text-sm leading-relaxed text-[#4A235A]">
                  <strong>Advisor Crisis Directive:</strong> At {crisisPanic}/10 panic and {crisisTrust}/10 trust, your top priority is{' '}
                  {crisisPanic >= 7 ? (
                    <span className="font-bold underline decoration-purple-400">
                      immediate voice contact and walking through the recovery timeline chart
                    </span>
                  ) : (
                    <span className="font-bold underline decoration-purple-400">
                      referencing your shared IPS and calculating current funded ratio
                    </span>
                  )}
                  . {crisisYears >= 12
                    ? `With ${crisisYears} years remaining until target goal, the client has ample time for compound recovery — their danger is behavioral panic, not asset volatility.`
                    : `With only ${crisisYears} years remaining, focus on reviewing non-equity liquidity reserves before making any permanent portfolio adjustments.`}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: MY PROFILE & CAREER */}
        {activeTab === 'prof' && (
          <div className="space-y-5 animate-in fade-in duration-200">
            {/* 4 Performance Metric Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                <span className="text-[11px] text-gray-500 font-medium block mb-1">Interventions</span>
                <span className="text-2xl font-black text-gray-900 block">{totalQuestions}</span>
                <span className="text-[10px] text-emerald-600 font-medium">{correctQuestions} successful saves</span>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                <span className="text-[11px] text-gray-500 font-medium block mb-1">Coaching Accuracy</span>
                <span className="text-2xl font-black text-purple-800 block">{accuracyPct}%</span>
                <span className="text-[10px] text-gray-500 font-medium">Decision effectiveness</span>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                <span className="text-[11px] text-gray-500 font-medium block mb-1">Self-Awareness</span>
                <span className="text-2xl font-black text-indigo-700 block">{selfAwarenessScore}/100</span>
                <span className="text-[10px] text-gray-500 font-medium">Bias balance rating</span>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                <span className="text-[11px] text-gray-500 font-medium block mb-1">Current Standing</span>
                <span className="text-sm sm:text-base font-black text-gray-900 block truncate" title={careerLevelTitle}>
                  {careerLevelTitle}
                </span>
                <span className="text-[10px] text-purple-700 font-medium">Level {activeLevelNum} of 7</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Radar Chart: Competency Spider */}
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 flex items-center gap-2">
                  <span>🎯</span> Coaching Competency Matrix
                </h3>
                <div className="relative h-64 sm:h-72 w-full">
                  <canvas ref={radarChartRef} />
                </div>
              </div>

              {/* Achievements Grid */}
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-amber-500" />
                    Unlockable Badges & Milestones
                  </span>
                  <span className="text-[10px] text-gray-400">
                    {achievements.filter(a => a.earned).length} of {achievements.length} unlocked
                  </span>
                </h3>

                <div className="divide-y divide-gray-100 max-h-72 overflow-y-auto pr-1">
                  {achievements.map((ach, idx) => (
                    <div
                      key={idx}
                      className={`py-2.5 flex items-center gap-3 transition-opacity ${
                        ach.earned ? 'opacity-100' : 'opacity-40'
                      }`}
                    >
                      <span className="text-xl shrink-0">{ach.icon}</span>
                      <div className="flex-1">
                        <div className="text-xs font-bold text-gray-900">{ach.name}</div>
                        <div className="text-[11px] text-gray-500">{ach.desc}</div>
                      </div>
                      {ach.earned ? (
                        <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full shrink-0">
                          Earned
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full shrink-0">
                          Locked
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 7-Level Career Progression Ladder */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center gap-2">
                <span>📈</span> Seven-Tier Career Progression Ladder
              </h3>

              <div className="space-y-2.5">
                {careerLevels.map(lvl => {
                  const isDone = lvl.num < activeLevelNum;
                  const isCurrent = lvl.num === activeLevelNum;
                  return (
                    <div
                      key={lvl.num}
                      className={`flex items-center gap-3 p-2.5 rounded-xl border transition-all ${
                        isCurrent
                          ? 'border-purple-300 bg-purple-50/70 shadow-xs'
                          : 'border-gray-100 hover:border-gray-200 bg-white'
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          isDone
                            ? 'bg-[#6C3483] text-white'
                            : isCurrent
                            ? 'border-2 border-[#6C3483] bg-purple-100 text-[#6C3483]'
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        {lvl.num}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-xs sm:text-sm font-semibold truncate ${
                              isCurrent ? 'text-purple-950 font-bold' : 'text-gray-800'
                            }`}
                          >
                            {lvl.title}
                          </span>
                          {isCurrent && (
                            <span className="bg-[#6C3483] text-white text-[9px] font-bold px-2 py-0.2 rounded-full">
                              Active Tier
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-gray-500 truncate">{lvl.desc}</p>
                      </div>

                      <div className="text-[11px] font-mono text-gray-400 shrink-0">{lvl.xp}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-4 px-4 sm:px-8 mt-auto text-xs text-gray-500">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Brain className="w-4 h-4 text-[#6C3483]" />
            <span>
              <strong>Mind Over Markets</strong> · Behavioral Coaching Simulation
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
