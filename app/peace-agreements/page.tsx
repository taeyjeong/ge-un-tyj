import Link from 'next/link';
import DatasetTabs from '../../components/DatasetTabs';
import {navigationCountries} from '../../lib/navigation';
import {lastUpdated} from '../../lib/project-log';
export const metadata={title:'Projects · GE / UN Data',description:'Data science projects on women at the table. Peace agreements: which agreements mention women, and does it matter who is at the table (PA-X, PADD, CFR)? International organizations: what makes an organization more likely to choose a woman as its head (GWL Voices)? Diplomacy: for one ambassador posting, how likely is it that a woman was sent (GenDip)? Education: does acceptance of wife-beating fall with education, and does the gap between women and men shrink (DHS)?'};
const B='/peace-agreements/';
interface Part{id:string;label:string;data:string;question:string;intro:string;finding:string;slides:string;notebook:string;downloads:{href:string;label:string;external?:boolean}[];note?:string}
const PARTS:Part[]=[
 {id:'part-1',label:'Part 1',data:'PA-X',question:'Which peace agreements mention women?',
  intro:'2,257 peace agreements signed from 1990 to 2025. Decision trees, a random forest and gradient boosting predict whether an agreement includes provisions on women, girls or gender from when and where it was signed, the stage of the peace process, the type of conflict and who signed it.',
  finding:'The stage of the peace process matters most: 58.9% of comprehensive agreements mention women, compared with 10.8% of ceasefires. The year comes next, with a clear rise after UN Resolution 1325 (2000).',
  slides:B+'gender-provisions-in-peace-agreements.html',notebook:B+'gender-provisions-in-peace-agreements.ipynb',
  downloads:[{href:B+'gender-provisions-in-peace-agreements.csv',label:'PA-X data (CSV, 3.6 MB)'}],
  note:'Slide 7 has the full interactive decision tree: drag to move around and hold Ctrl while scrolling to zoom.'},
 {id:'part-2a',label:'Part 2a',data:'PA-X + PADD',question:'In comprehensive peace agreements, does it matter what role women hold?',
  intro:'The Peace Agreement Delegate Dataset (Good, American Political Science Review, 2025) names every person in 116 comprehensive agreements, with their role and coded gender. It joins PA-X exactly on the agreement ID.',
  finding:'When a woman signed, 80% of agreements mention women: about three times the odds of agreements naming no women. Women present without signing made no clear difference.',
  slides:B+'women-signatories-in-comprehensive-agreements.html',notebook:B+'women-signatories-in-comprehensive-agreements.ipynb',
  downloads:[{href:B+'women-signatories-in-comprehensive-agreements.csv',label:'Joined data (CSV, 119 agreements)'},{href:B+'padd-agreement-level.csv',label:'PADD agreements (CSV)'},{href:B+'padd-delegate-level.csv',label:'PADD delegates (CSV, 4 MB)'}]},
 {id:'part-2b',label:'Part 2b',data:'PA-X + CFR',question:'Does the link between women negotiators and gender provisions depend on the type of agreement?',
  intro:'The Council on Foreign Relations records women’s share of negotiators in 73 major peace processes across all stages. It has no download, so its 73 pages were read on 22 Nov 2026 and matched to PA-X by hand.',
  finding:'No clear link in either type. Women were about 11% of negotiators whether or not the agreement mentioned women; comprehensive deals nearly all mention women regardless.',
  slides:B+'women-negotiators-and-gender-provisions.html',notebook:B+'women-negotiators-and-gender-provisions.ipynb',
  downloads:[{href:B+'women-negotiators-and-gender-provisions.csv',label:'Joined data (CSV, 33 agreements)'},{href:B+'cfr-womens-participation-73-processes.csv',label:'CFR data (CSV, 73 processes)'},{href:B+'cfr-to-pax-match.csv',label:'CFR → PA-X matches (CSV)'},{href:B+'cfr-pages-collected.html',label:'All 73 CFR pages collected ↗',external:true}]},
];
const G='/women-heads-of-international-organizations/';
const GWL_STEPS=[['step01_question','1 · Question'],['step02_data','2 · Data'],['step03_clean','3 · Clean'],['step04_dictionary','4 · Columns'],['step05_explore','5 · Explore'],['step06_label','6 · Label'],['step07_baseline','7 · Baseline'],['step08_split','8 · Split'],['step09_model','9 · Model'],['step10_test','10 · Test'],['step11_interpret','11 · Interpret'],['step12_report','12 · The answer']];
const D='/women-in-diplomacy/';
const DIP_STEPS=[['1','Title'],['2','Roadmap'],['3','1 · Question'],['7','5 · Explore'],['16','6 · Label'],['17','7 · Baseline'],['18','8 · Honesty rules'],['19','9 · Models'],['21','10 · Test'],['23','11 · Interpret'],['25','11b · By country'],['26','12 · Findings'],['28','13 · Post history']];
const E='/education-and-attitudes-to-violence/';
const EDU_REPORTS=[['education-gradient','Q1 · Does acceptance fall with education?'],['gender-gap','Q2 · Does the gender gap shrink?']];
const updated=new Date(lastUpdated+'T12:00:00Z').toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'});
export default async function Page({searchParams}:{searchParams:Promise<{countries?:string|string[]}>}){
 const params=await searchParams;const selected=navigationCountries(params.countries);
 return <><header><Link className="brand" href="/">GE<span> / UN DATA</span></Link><span>PROJECTS</span></header><main className="project-log"><DatasetTabs active="/peace-agreements" countries={selected}/>
  <div className="eyebrow">DATA SCIENCE PROJECTS · PEACE AGREEMENTS · INTERNATIONAL ORGANIZATIONS · DIPLOMACY · EDUCATION</div>
  <h1>Women at the table: in peace agreements, at the head of international organizations and in diplomacy</h1>
  <p className="intro">Four data science projects: three on women at the table, and one on how education relates to attitudes about violence at home. Each has its slides or report, a Jupyter notebook or report to download, and a summary of what the data shows.</p>
  <p className="project-updated">Last updated {updated} · <Link href="/project-log">Project log: questions, data issues & decisions →</Link> · <Link href="/ask-history">Questions people asked the AI →</Link></p>
  <nav className="log-jump" aria-label="Projects and parts">{PARTS.map(p=><a key={p.id} href={'#'+p.id}>Peace agreements · {p.label}</a>)}<a href="#international-organizations">International organizations · GWL Voices</a><a href="#diplomacy">Diplomacy · GenDip</a><a href="#education">Education · DHS</a></nav>
  <section id="peace-agreements" className="project-part" aria-labelledby="peace-agreements-h">
   <div className="eyebrow">PROJECT 1 · A THREE-PART PROJECT · PA-X · PADD · CFR</div>
   <h2 id="peace-agreements-h">Which peace agreements mention women, and does it matter who is at the table?</h2>
   <p className="project-part-intro">Each part adds one dataset and asks a question the previous part couldn’t. Every part has its slides, a Jupyter notebook to download, and its data.</p>
  </section>
  {PARTS.map(p=><section key={p.id} id={p.id} className="project-part" aria-labelledby={p.id+'-h'}>
   <div className="eyebrow">{p.label.toUpperCase()} · {p.data}</div>
   <h2 id={p.id+'-h'}>{p.question}</h2>
   <p className="project-part-intro">{p.intro}</p>
   <p className="project-finding"><strong>Finding:</strong> {p.finding}</p>
   <div className="project-actions"><a className="button" href={p.slides} target="_blank" rel="noopener">Open slides full screen ↗</a><a className="button secondary" href={p.notebook} download>Download the notebook (.ipynb)</a>{p.downloads.map(d=>d.external?<a key={d.href} className="button secondary" href={d.href} target="_blank" rel="noopener">{d.label}</a>:<a key={d.href} className="button secondary" href={d.href} download>{d.label}</a>)}</div>
   <div className="project-slides"><iframe src={p.slides} title={`${p.label}: ${p.question} Slides`} loading="lazy"/></div>
   <p className="project-note">Click the slides, then use ← → to move between them. Every slide links to its notebook; put it in the same folder as the CSVs (including the part 1 PA-X CSV) to run it.{p.note?' '+p.note:''}</p>
  </section>)}
  <section id="international-organizations" className="project-part" aria-labelledby="international-organizations-h">
   <div className="eyebrow">PROJECT 2 · GWL VOICES · OWID · WHOGOV · WORLD BANK · V-DEM</div>
   <h2 id="international-organizations-h">When an international organization chooses a new head, what makes it more likely to choose a woman?</h2>
   <p className="project-part-intro">GWL Voices lists every head of 62 international organizations from 1909 to 2026: 639 heads, only 3 of the 234 before 1985 women. The 383 heads chosen from 1985 on are joined to facts about their home country and to how each organization picks its head. A Firth logistic regression learns from 1985–2014 and is then tested once on the 109 heads chosen in 2015–2026.</p>
   <p className="project-finding"><strong>Finding:</strong> Two things matter most: when the choice is made, and who makes it. The odds of a woman roughly double every decade. For a head chosen in 2020, the chance is about 58% when the UN Secretary-General appoints and 24% when member countries elect. Home-country measures add little once those two are accounted for. On the unseen years the model ranks a woman above a man 69% of the time, and it still expects too few women (32% vs 39%).</p>
   <div className="project-actions"><a className="button" href={G+'slides/index.html'} target="_blank" rel="noopener">Open all 12 decks full screen ↗</a><a className="button secondary" href={G+'women-heads-of-international-organizations.ipynb'} download>Download the notebook (.ipynb)</a><a className="button secondary" href={G+'women-heads-of-international-organizations-report.md'} download>Download the report (.md)</a></div>
   <nav className="log-jump" aria-label="Steps of the international organizations project">{GWL_STEPS.map(([f,l])=><a key={f} href={G+'slides/'+f+'.html'} target="gwl-slides">{l}</a>)}</nav>
   <div className="project-slides"><iframe name="gwl-slides" src={G+'slides/step12_report.html'} title="International organizations: what makes a woman more likely to be chosen as head? Slides" loading="lazy"/></div>
   <p className="project-note">The slides open on step 12, the answer. Pick a step above to switch decks, and scroll inside the slides to move through a deck. The notebook shows every step’s tables and charts; it re-runs the project’s Python scripts, which aren’t included in the download.</p>
  </section>
  <section id="diplomacy" className="project-part" aria-labelledby="diplomacy-h">
   <div className="eyebrow">PROJECT 3 · GENDIP · WORLD BANK · V-DEM · IPU · IDEA · QAROT · GWL VOICES</div>
   <h2 id="diplomacy-h">For one ambassador posting, how likely is it that a woman was sent?</h2>
   <p className="project-part-intro">GenDip (Towns &amp; Niklasson, University of Gothenburg) lists every bilateral ambassador with their gender in snapshot years from 1968 to 2024. Women went from 5.9% of the world’s ambassadors in 1998 to 23.4% in 2024. The 68,921 postings from 1998 on are joined to facts about the sending and receiving countries, always from the year before the list. Logistic regression and XGBoost are chosen with walk-forward validation, then tested once on the 9,391 postings of 2024.</p>
   <p className="project-finding"><strong>Finding:</strong> Who gets sent is mostly continuity. In 2024, posts last held by a woman went to a woman 57% of the time, against 15% for posts last held by a man; the sending country’s habit comes next. With those two clues the model ranks a woman’s posting above a man’s 78% of the time (habit alone: 70%). Democracy and region add a little; women in parliament and quota laws barely matter for who is sent abroad. The model misses countries that change course quickly.</p>
   <div className="project-actions"><a className="button" href={D+'slides/index.html'} target="_blank" rel="noopener">Open slides full screen ↗</a><a className="button secondary" href={D+'women-in-diplomacy-report.md'} download>Download the report (.md)</a></div>
   <nav className="log-jump" aria-label="Steps of the diplomacy project">{DIP_STEPS.map(([n,l])=><a key={n} href={D+'slides/index.html#'+n} target="diplomacy-slides">{l}</a>)}</nav>
   <div className="project-slides"><iframe name="diplomacy-slides" src={D+'slides/index.html'} title="Diplomacy: how likely is it that a woman was sent as ambassador? Slides" loading="lazy"/></div>
   <p className="project-note">Click the slides, then use ← → to move between them, or pick a step above. Each slide has Show details buttons for the numbers behind it.</p>
  </section>
  <section id="education" className="project-part" aria-labelledby="education-h">
   <div className="eyebrow">PROJECT 4 · A TWO-QUESTION PROJECT · DHS · VIOLENCE AGAINST WOMEN &amp; GIRLS (KAGGLE)</div>
   <h2 id="education-h">Does education change who accepts a husband hitting his wife?</h2>
   <p className="project-part-intro">The Demographic and Health Surveys (DHS) ask women and men whether a husband is justified in hitting or beating his wife for reasons such as burning the food or going out without telling him. A Kaggle extract gives the share who agree for 70 countries, one survey each from 2000 to 2018, broken down by education, age, residence, employment and marital status. For each country a slope is fitted across the four education levels, on percentage points and on the logit scale, then tested across countries with sign and Wilcoxon tests and a pooled regression.</p>
   <p className="project-finding"><strong>Q1 finding:</strong> Women’s agreement falls with education in all 69 countries with enough data, by a median 9 points per level (about 45% lower odds per step). Most of the drop comes with higher education: 47% → 42% → 35% → 15% in the median country. Indonesia, the Maldives and Timor-Leste are the exceptions, almost flat.<br/><strong>Q2 finding:</strong> In 54 countries with data for both, women agree more than men at low education in 43, and women’s agreement falls faster with education in 78% of them. The gap shrinks in relative terms too (from 1.8× to 1.3× the odds), but it often reverses rather than closing: in Tanzania women go from 26 points above men to 2 below. Where men start higher, as in Jordan, the same faster drop for women makes the gap wider.</p>
   <div className="project-actions"><a className="button" href={E+'education-gradient.html'} target="_blank" rel="noopener">Open Q1 report full screen ↗</a><a className="button" href={E+'gender-gap.html'} target="_blank" rel="noopener">Open Q2 report full screen ↗</a><a className="button secondary" href={E+'education-gradient.ipynb'} download>Download Q1 notebook (.ipynb)</a><a className="button secondary" href={E+'gender-gap.ipynb'} download>Download Q2 notebook (.ipynb)</a></div>
   <nav className="log-jump" aria-label="Questions of the education project">{EDU_REPORTS.map(([f,l])=><a key={f} href={E+f+'.html'} target="education-report">{l}</a>)}</nav>
   <div className="project-slides"><iframe name="education-report" src={E+'education-gradient.html'} title="Education and attitudes to violence at home: notebook reports" loading="lazy"/></div>
   <p className="project-note">The report opens on question 1; pick a question above to switch, and scroll inside it. Each report is the full notebook: code, tables, charts and a findings section with caveats. These are associations, not causes: education goes along with wealth and living in a city, which this country-level data can’t separate. To re-run a notebook, put the Kaggle CSV in a <code>data</code> folder next to it as <code>vawg.csv</code>.</p>
  </section>
  <p className="project-updated" style={{marginTop:40}}><Link href="/project-log">Project log →</Link> Questions considered, data sources, every data issue found and how it was handled, and dated updates. Last updated {updated}.</p>
  <footer><p>Peace agreements data: PA-X Peace Agreements Database, Version 10, University of Edinburgh (peaceagreements.org) · Peace Agreement Delegate Dataset 1.0, E. Good, Harvard Dataverse (doi:10.7910/DVN/MBMU7F), CC0 · Council on Foreign Relations, Women’s Participation in Peace Processes (cfr.org).<br/>International organizations data: GWL Voices, Women in Multilateralism · Our World in Data (from V-Dem) · WhoGov v4.0 (Nyrup & Bramwell) · World Bank, World Development Indicators and Women, Business and the Law · V-Dem v16.<br/>Diplomacy data: GenDip dataset v. August 2025, Towns &amp; Niklasson, University of Gothenburg · World Bank, World Development Indicators · V-Dem v16 · IPU Parline · International IDEA gender quotas database · QAROT · GWL Voices.<br/>Education data: Demographic and Health Surveys (DHS) Program, attitudes toward wife beating, via the Kaggle dataset “Violence Against Women &amp; Girls”.</p><p>Independent explorer.<br/>Not affiliated with the data publishers.</p></footer>
 </main></>;
}
