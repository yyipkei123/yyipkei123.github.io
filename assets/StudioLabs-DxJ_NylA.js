import{$t as e,B as t,Ct as n,G as r,H as i,Ht as a,I as o,It as s,J as c,Jt as l,K as u,Kt as d,L as f,Lt as p,Mt as m,O as h,Pt as g,Q as _,R as v,S as y,St as ee,Tt as te,U as ne,V as re,Vt as b,W as ie,Wt as ae,X as x,Y as oe,Zt as se,_ as S,_t as ce,a as C,b as le,bt as w,c as ue,d as de,en as fe,f as T,g as pe,h as E,i as me,l as he,lt as D,m as ge,n as _e,o as ve,p as ye,q as O,r as k,rn as be,s as A,t as j,tn as xe,u as Se,ut as M,x as Ce,xt as we,z as Te}from"./challenges-7POfA4P9.js";import{A as N,B as Ee,D as P,M as De,N as Oe,O as F,T as I,V as ke,c as L,d as Ae,f as je,j as Me,k as R,l as Ne,m as Pe,n as Fe,p as Ie,s as Le,t as Re,u as ze,w as Be}from"./index-CM_JYtAt.js";import{t as Ve}from"./challengeJourney-ChM2DjUh.js";import{C as He,D as Ue,E as We,O as Ge,S as Ke,T as qe,_ as Je,b as z,d as Ye,f as Xe,g as B,h as Ze,l as Qe,m as $e,p as et,u as tt,v as nt,w as rt,x as it,y as at}from"./sampleLayouts-Dlc-rm4W.js";import{t as ot}from"./ResilientImg-BWmoOq-Y.js";var V=be(xe(),1),H=ae();function st({spec:e,provenance:t=!0}){let n=a(),{lang:r}=b(),i=t=>e.unit===`hkd`?`HK$${t.toLocaleString(`en-HK`)}`:t.toLocaleString(r===`zh`?`zh-HK`:`en`),o=e.rows.map(e=>e.values.reduce((e,t)=>e+t,0)),s=Math.max(...o,1);return(0,H.jsxs)(`figure`,{className:`chart-spec`,"aria-label":n(e.title),children:[(0,H.jsxs)(`figcaption`,{children:[(0,H.jsx)(`strong`,{children:n(e.title)}),(0,H.jsxs)(`span`,{children:[n(e.kind),` · `,n(e.axis)]})]}),(0,H.jsx)(`ul`,{className:`chart-legend`,"aria-hidden":`true`,children:e.series.map((e,t)=>(0,H.jsxs)(`li`,{children:[(0,H.jsx)(`i`,{className:`tone-${t}`}),n(e.label)]},e.key))}),(0,H.jsx)(`div`,{className:`chart-bars`,"aria-hidden":`true`,children:e.rows.map((t,r)=>(0,H.jsxs)(`div`,{className:`chart-row`,children:[(0,H.jsx)(`span`,{className:`chart-label`,children:n(t.label)}),(0,H.jsx)(`span`,{className:`chart-track`,children:t.values.map((t,n)=>t>0&&(0,H.jsx)(`span`,{className:`chart-seg tone-${n}`,style:{width:`${t/s*100}%`},children:e.unit===`count`?t:``},n))}),(0,H.jsx)(`span`,{className:`chart-total`,children:i(o[r])})]},t.label.en))}),(0,H.jsx)(`div`,{className:`table-scroll`,tabIndex:0,role:`region`,"aria-label":n({zh:`圖表數據`,en:`Chart data`}),children:(0,H.jsxs)(`table`,{className:`data chart-data`,children:[(0,H.jsx)(`thead`,{children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{scope:`col`,children:n({zh:`類別`,en:`Category`})}),e.series.map(e=>(0,H.jsx)(`th`,{scope:`col`,children:n(e.label)},e.key)),(0,H.jsx)(`th`,{scope:`col`,children:n({zh:`合計`,en:`Total`})})]})}),(0,H.jsx)(`tbody`,{children:e.rows.map((e,t)=>(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{scope:`row`,children:n(e.label)}),e.values.map((e,t)=>(0,H.jsx)(`td`,{children:e?i(e):`—`},t)),(0,H.jsx)(`td`,{children:i(o[t])})]},e.label.en))})]})}),(0,H.jsx)(`p`,{className:`fine`,children:n(e.footnote)}),t&&(0,H.jsx)(`p`,{className:`fine chart-provenance`,children:n(Ae)})]})}var U={zh:`個人練習 · 時間自定`,en:`Individual practice · no time limit`},W=(e,t)=>({zh:e,en:t}),ct=[...Te,{id:`hacks`,title:p.hacksTitle,slot:U,goal:W(`選一項日常工作，寫一段下次做同類工作時也用得上的提示詞。`,`Choose an office task and write a prompt you could use the next time you do it.`),steps:[W(`選一項工作，查看附上的虛構資料。`,`Choose a task and read its fictional sample input.`),W(`寫清楚給誰看、要寫甚麼，以及哪幾項要由人核對。`,`Say who will read the result, what you need and what a colleague should check.`)],check:[W(`提供的資料是否足夠完成工作？`,`Does the supplied material contain enough information for the task?`),W(`能否只用貼上的文字完成？`,`Can someone use the prompt with pasted text alone?`),W(`是否說明哪些內容需要人手核對？`,`Does the prompt say what needs human review?`)]},{id:`clinic`,title:p.clinicTitle,slot:U,goal:W(`試改一句模糊的提示詞，再比較工作坊範例。`,`Rewrite a vague request and compare it with a workshop example.`),steps:[W(`選一句提示詞，先想想你希望同事收到甚麼。`,`Choose a prompt and decide what you want back.`),W(`加上資料來源、格式和必須保留的細節，再跟範例比較。`,`Add the source, the format and any details that must stay. Compare your wording with the example.`)],check:[W(`有沒有寫清楚要處理哪些資料、資料來源和答案格式？`,`Are the scope, source and output format clear?`),W(`提示詞有沒有交代怎樣處理資料不足？`,`Does the prompt say how to handle missing information?`)]},{id:`conditional`,title:p.conditionalTitle,slot:U,goal:W(`選一個活動，按可用功能要求完整成果；只有功能無法完成時才使用已標明的後備。`,`Choose an activity and request its finished result with the available features; use a labelled fallback only when the required feature cannot complete it.`),steps:[W(`先看活動的主要成果及功能要求，再看無法完成時的完整後備。`,`Read the main deliverable and feature requirements, then the complete fallback if those features are unavailable.`),W(`寫一段同事可以跟着用的提示詞，說明可以怎樣核對答案。`,`Write a prompt and a review step a colleague can follow.`)],check:[W(`需要的功能和替代方法是否清楚？`,`Can your colleague tell which feature the activity needs and what to do without it?`),W(`後備是否完整而清楚標明，沒有把文字說成已建立的圖像或檔案？`,`Is the fallback complete and labelled, without presenting text as a created image or file?`)]}],lt={"Meeting agenda and minutes template":W(`星期五夥伴協調例會，15 分鐘。議題：回顧上星期的查詢、決定誰草擬經紀更新、商議截止日期。負責人和截止日期待定。`,`The partner coordination team has 15 minutes on Friday to review last week's enquiries and agree who will draft the broker update and by when. The team has yet to choose an owner or a deadline.`),"Spreadsheet consistency check":W(`11 月查詢：經紀 12 宗，銀行 9 宗，報表總數 25 宗。銀行覆核人一欄空白。`,`November enquiries: broker 12, bank 9, reported total 25. The bank reviewer field is blank.`),"One message, separate versions for broker and RM":W(`共用資料：更新版會議清單於星期五備妥。經紀專用：透過經紀支援組索取。RM 專用：透過分行協調員索取。`,`Shared update: the revised meeting checklist will be ready Friday. Broker only: request it through broker support. RM only: request it through the branch coordinator.`),"Procedure version comparison":W(`舊版：協調組先記錄查詢，再由主管覆核。新版：協調組記錄查詢及資料來源，再由主管覆核。新版本生效日期待定。`,`Previous procedure: log the enquiry, then obtain supervisor review. Revised procedure: log the enquiry and its source, then obtain supervisor review. Effective date unconfirmed.`),"Data into briefing points":W(`星期一收到 20 宗查詢，當日完成 12 宗。星期二收到 30 宗，當日完成 21 宗。資料沒有說明差異原因。`,`The team received 20 enquiries on Monday and closed 12 that day. On Tuesday it received 30 and closed 21 that day. The notes give no reason for the difference.`),"Form notes into a checklist":W(`練習表格 F1：填寫團隊代號。F2：註明申請日期。F3：列明所需文件。任何未確認的文件標示「待確認」。`,`Practice form F1: enter the team code. F2: enter the request date. F3: list the required documents. Mark unconfirmed documents as pending.`)};function ut(e){return e===`clinic`?f.map(e=>e.weak):e===`hacks`?t.map(e=>e.title):e===`conditional`?v.map(e=>e.title):[]}function G(e,n,i){if(e.pack)return e.pack(n);if(e.id===`workflow`)return r[n];if(e.id===`hacks`){let e=t[i]??t[0];return(n===`zh`?`虛構練習資料`:`Fictional practice input`)+` · `+e.title[n]+`
`+lt[e.title.en][n]}if(e.id===`clinic`)return(f[i]??f[0]).weak[n];let a=v[i]??v[0];return[a.title[n],a.status[n],a.alternative[n]].join(`
`)}function dt(){let e=a();return(0,H.jsxs)(`figure`,{className:`one-page-template pipeline-template`,children:[(0,H.jsxs)(`div`,{className:`one-page-slide`,role:`group`,"aria-label":e(B),children:[(0,H.jsxs)(`header`,{className:`one-page-slide-head`,children:[(0,H.jsx)(`p`,{className:`one-page-kicker`,children:e($e)}),(0,H.jsx)(`p`,{className:`one-page-title`,children:e(B)}),(0,H.jsx)(`p`,{className:`one-page-meta`,children:e(Ze)})]}),(0,H.jsxs)(`div`,{className:`one-page-slide-body`,children:[(0,H.jsx)(`div`,{className:`table-scroll`,tabIndex:0,role:`region`,"aria-label":e(B),children:(0,H.jsxs)(`table`,{className:`one-page-heatmap`,children:[(0,H.jsx)(`thead`,{children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{scope:`col`,children:e(Qe)}),w.map(e=>(0,H.jsx)(`th`,{scope:`col`,children:e},e))]})}),(0,H.jsx)(`tbody`,{children:n.map(e=>(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{scope:`row`,children:e}),w.map(e=>(0,H.jsx)(`td`,{children:(0,H.jsx)(`span`,{className:`one-page-blank-cell`})},e))]},e))})]})}),(0,H.jsxs)(`div`,{className:`table-scroll`,tabIndex:0,role:`region`,"aria-label":e(et),children:[(0,H.jsx)(`p`,{className:`one-page-hint`,children:e(et)}),(0,H.jsxs)(`table`,{className:`one-page-heatmap`,children:[(0,H.jsx)(`thead`,{children:(0,H.jsx)(`tr`,{children:Xe.map((t,n)=>(0,H.jsx)(`th`,{scope:`col`,children:e(t)},n))})}),(0,H.jsx)(`tbody`,{children:[`Elmstead Savings Plan`,`Hillmere Protection Plan`].map(e=>(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{scope:`row`,children:e}),Xe.slice(1).map((e,t)=>(0,H.jsx)(`td`,{children:(0,H.jsx)(`span`,{className:`one-page-blank-cell`})},t))]},e))})]})]}),(0,H.jsxs)(`div`,{className:`one-page-optional`,children:[(0,H.jsx)(`p`,{className:`one-page-hint`,children:e(ce)}),(0,H.jsx)(`div`,{className:`one-page-optional-line`,"aria-hidden":`true`})]})]})]}),(0,H.jsxs)(`div`,{className:`one-page-word`,role:`group`,"aria-label":e(at),children:[(0,H.jsxs)(`header`,{className:`one-page-slide-head`,children:[(0,H.jsx)(`p`,{className:`one-page-kicker`,children:e(Je)}),(0,H.jsx)(`p`,{className:`one-page-title`,children:e(at)}),(0,H.jsx)(`p`,{className:`one-page-meta`,children:e(Ze)})]}),(0,H.jsx)(`ol`,{className:`one-page-word-parts`,children:nt.map(t=>(0,H.jsxs)(`li`,{children:[(0,H.jsx)(`h3`,{children:e(t.title)}),(0,H.jsx)(`div`,{className:`one-page-word-slots`,children:Array.from({length:t.slots},(n,r)=>(0,H.jsx)(`p`,{className:`one-page-hint`,children:e(t.hint)},r))})]},t.id))})]}),(0,H.jsx)(`figcaption`,{children:e(Ye)})]})}function ft(){let e=a(),{labAnswers:t,setLabAnswer:n}=b(),r=t.inbox??{},[i,o]=(0,V.useState)(()=>O.find(e=>!r[e.id])?.id??O[0].id),s=(0,V.useRef)(null),l=(0,V.useRef)(null),u=O.find(e=>e.id===i)??O[0];(0,V.useEffect)(()=>{let e=l.current,t=e?.querySelector(`[aria-current="true"]`);if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop;n-8<e.scrollTop?e.scrollTop=Math.max(0,n-8):n+t.offsetHeight+8>e.scrollTop+e.clientHeight&&(e.scrollTop=n+t.offsetHeight+8-e.clientHeight)},[u.id]);let d=r[u.id],f=O.filter(e=>!!r[e.id]).length,p=O.find(e=>e.id!==u.id&&!r[e.id]),m=e({zh:`已分類`,en:`Sorted`});return(0,H.jsxs)(`section`,{className:`lab-panel`,children:[(0,H.jsxs)(`div`,{className:`lab-pane-heading`,children:[(0,H.jsx)(`h2`,{children:e({zh:`夥伴協調收件匣`,en:`Partner coordination inbox`})}),(0,H.jsxs)(`span`,{className:`lab-counter`,children:[f,` / `,O.length,` `,e({zh:`已分類`,en:`sorted`})]})]}),(0,H.jsxs)(`p`,{className:`lab-lead`,children:[c,` · `,e(E.readerLead)]}),(0,H.jsx)(`p`,{className:`fine`,children:e({zh:`在這裏標記優先次序，再打開「提示詞提示」，請 Copilot 整理完整成果。`,en:`Mark priorities here. Then open Prompt hints and ask Copilot for the full deliverable.`})}),(0,H.jsxs)(`div`,{className:`lab-mailgrid`,children:[(0,H.jsxs)(`div`,{className:`lab-mobile-select`,children:[(0,H.jsx)(`label`,{htmlFor:`lab-mail-select`,children:e({zh:`選擇電郵`,en:`Choose an email`})}),(0,H.jsx)(`select`,{className:`lab-pick`,id:`lab-mail-select`,value:u.id,onChange:e=>o(e.target.value),children:O.map(t=>(0,H.jsxs)(`option`,{value:t.id,children:[t.id,` · `,e(t.subject),r[t.id]&&` · `+m]},t.id))})]}),(0,H.jsx)(`div`,{className:`lab-mail-list`,ref:l,role:`group`,"aria-label":e({zh:`選擇電郵`,en:`Choose an email`}),children:O.map(t=>(0,H.jsxs)(`button`,{type:`button`,"aria-current":u.id===t.id?`true`:void 0,onClick:()=>o(t.id),children:[(0,H.jsxs)(`small`,{children:[t.id,` · `,t.time,r[t.id]&&` · `+m]}),(0,H.jsxs)(`strong`,{children:[x(t)&&(0,H.jsx)(`span`,{className:`lab-mail-ext`,children:`EXT`}),e(t.subject)]})]},t.id))}),(0,H.jsxs)(`article`,{className:`lab-mail-body`,"aria-label":e(u.subject),children:[(0,H.jsxs)(`header`,{children:[(0,H.jsxs)(`span`,{className:`lab-card-meta`,children:[u.id,` · `,c,` · `,u.time,` `,e({zh:`香港時間`,en:`Hong Kong time`})]}),(0,H.jsxs)(`h3`,{ref:s,tabIndex:-1,children:[x(u)&&(0,H.jsx)(`span`,{className:`lab-mail-ext`,children:`EXT`}),e(u.subject)]}),x(u)&&(0,H.jsx)(`p`,{className:`lab-mail-banner`,children:e({zh:`此電郵來自機構以外。除非認得寄件人，否則請勿點擊連結或開啟附件。`,en:`This email originated from outside the organisation. Do not click links or open attachments unless you recognise the sender.`})}),(0,H.jsxs)(`dl`,{className:`lab-mail-addresses`,children:[(0,H.jsx)(`dt`,{children:e({zh:`寄件人`,en:`From`})}),(0,H.jsx)(`dd`,{children:e(oe[u.from])}),(0,H.jsx)(`dt`,{children:e({zh:`收件人`,en:`To`})}),(0,H.jsx)(`dd`,{children:e(u.to)})]})]}),(0,H.jsx)(`p`,{children:e(u.greeting)}),(0,H.jsx)(`p`,{children:e(u.ask)}),(0,H.jsx)(`p`,{className:`lab-sign-off`,children:e(u.signOff)}),(0,H.jsx)(`b`,{className:`lab-question`,id:`priority-question`,children:e({zh:`你會怎樣處理？`,en:`What would you do with this request?`})}),(0,H.jsx)(`div`,{className:`lab-choices`,role:`group`,"aria-labelledby":`priority-question`,children:Object.entries(Re).map(([t,r])=>(0,H.jsx)(`button`,{type:`button`,"aria-pressed":d===t,onClick:()=>n(`inbox`,u.id,t),children:e(r)},t))}),d&&(0,H.jsx)(`div`,{className:`lab-note inbox-reference`,"data-match":d===u.bucket,role:`status`,children:(0,H.jsxs)(`b`,{children:[d===u.bucket?e({zh:`與參考分類相符`,en:`Your choice matches the reference`}):e({zh:`參考分類`,en:`Reference priority`}),` · `,e(Re[u.bucket])]})}),d&&p&&(0,H.jsxs)(`button`,{type:`button`,className:`lab-subtle`,onClick:()=>{o(p.id),requestAnimationFrame(()=>s.current?.focus())},children:[e({zh:`下一封待分類電郵`,en:`Next unsorted email`}),` →`]})]})]})]})}function pt(){let e=a();return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)(`section`,{className:`lab-panel`,children:[(0,H.jsx)(`h2`,{children:e(tt)}),(0,H.jsx)(dt,{})]}),(0,H.jsxs)(`section`,{className:`lab-panel`,children:[(0,H.jsx)(`h2`,{children:e({zh:`新業務申請紀錄`,en:`New-business application records`})}),(0,H.jsx)(`p`,{className:`lab-lead`,children:e(ye)}),(0,H.jsxs)(`details`,{className:`lab-disclosure`,children:[(0,H.jsx)(`summary`,{children:e(de)}),(0,H.jsx)(`ul`,{className:`lab-review-list`,children:Se.map(t=>(0,H.jsx)(`li`,{children:e(t)},t.en))})]}),(0,H.jsx)(`div`,{className:`table-scroll`,tabIndex:0,role:`region`,"aria-label":e({zh:`36 宗申請`,en:`36 applications`}),children:(0,H.jsxs)(`table`,{className:`data`,children:[(0,H.jsx)(`thead`,{children:(0,H.jsx)(`tr`,{children:ee.map(e=>(0,H.jsx)(`th`,{scope:`col`,children:e},e))})}),(0,H.jsx)(`tbody`,{children:we.map(e=>(0,H.jsx)(`tr`,{children:te(e).map((e,t)=>t===0?(0,H.jsx)(`th`,{scope:`row`,children:e},t):(0,H.jsx)(`td`,{children:e??`—`},t))},e.id))})]})})]})]})}function mt({challenge:e}){let t=a();return(0,H.jsxs)(`section`,{className:`challenge-brief lab-opening-brief`,"aria-label":t({zh:`要求和要交出的成果`,en:`What's asked and what to hand in`}),children:[(0,H.jsxs)(`div`,{className:`lab-opening-request`,children:[(0,H.jsxs)(`h2`,{className:`lab-brief-heading`,children:[(0,H.jsx)(S,{kind:`request`}),t({zh:`同事的要求`,en:`Your colleague's request`})]}),(0,H.jsx)(`blockquote`,{children:t(e.request)})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsxs)(`h2`,{className:`lab-brief-heading`,children:[(0,H.jsx)(S,{kind:`output`}),t({zh:`成果`,en:`Output`})]}),(0,H.jsx)(`p`,{children:t(e.deliverable)}),e.recognition&&(0,H.jsx)(`p`,{className:`lab-opening-note`,children:t(e.recognition)})]})]})}function K({challenge:e,facts:t=[],children:n,next:r}){let i=a();return(0,H.jsxs)(`aside`,{className:`lab-aside`,"aria-label":i({zh:`關於這項練習`,en:`About this task`}),children:[(0,H.jsxs)(`div`,{className:`lab-aside-card`,children:[t.length>0&&(0,H.jsx)(`ul`,{className:`lab-aside-facts`,children:t.map(e=>(0,H.jsx)(`li`,{children:i(e)},e.en))}),(0,H.jsxs)(`h2`,{className:`lab-brief-heading`,children:[(0,H.jsx)(S,{kind:`todo`}),i({zh:`要做甚麼`,en:`What to do`})]}),(0,H.jsx)(`ol`,{className:`lab-review-list`,children:e.steps.map(e=>(0,H.jsx)(`li`,{children:i(e)},e.en))}),n]}),r&&(0,H.jsxs)(d,{className:`btn lab-primary lab-aside-next`,to:r.to,children:[i({zh:`下一步`,en:`Next`}),` · `,i(r.label),(0,H.jsx)(s,{name:`arrow-right`})]})]})}function ht({challenge:e,next:t}){let n=a(),r=b();return(0,H.jsx)(K,{challenge:e,facts:[E.date,E.source],next:t,children:(r.challengesRevealedThrough??1)>=4&&(0,H.jsxs)(`details`,{className:`lab-disclosure`,children:[(0,H.jsx)(`summary`,{children:n({zh:`可選延伸`,en:`Optional extras`})}),(0,H.jsx)(`p`,{children:(0,H.jsx)(d,{to:`/cases/email/material`,children:n({zh:`較長的電郵交接個案`,en:`Longer email handover case`})})})]})})}function gt({challenge:e}){let t=a(),n=b(),[r,i]=(0,V.useState)(!1);return(0,H.jsxs)(`div`,{className:`lab-two-col review-tab`,children:[(0,H.jsxs)(`section`,{className:`lab-panel review-main`,"aria-labelledby":`review-inbox-title`,children:[(0,H.jsx)(F,{id:`inbox`}),(0,H.jsxs)(N,{id:`inbox`,provenance:Ue,children:[(0,H.jsx)(it,{}),(0,H.jsx)(`p`,{className:`example-copy-row`,children:(0,H.jsx)(z,{label:{zh:`複製此示例`,en:`Copy this example`},onClick:()=>i(!0)})}),(0,H.jsx)(R,{title:h.why,lines:E.rationale})]})]}),(0,H.jsxs)(`aside`,{className:`lab-panel review-side`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsx)(I,{id:`inbox`,checks:pe}),(0,H.jsx)(R,{title:h.mistakes,lines:E.mistakes})]}),(0,H.jsx)(P,{id:`inbox`,backTo:`/labs/inbox?stage=write`,meta:[t(e.title)],correction:{title:{zh:`追問一次，改正 E2 的時間`,en:`A follow-up to correct E2 timing`},when:{zh:`若回覆把建議開始時間當成截止日期，在同一個 Copilot 對話貼上這段。`,en:`If the reply treats a recommended start as the deadline, paste this into the same Copilot chat.`},prompt:E.followup}}),(0,H.jsxs)(`details`,{className:`lab-disclosure`,children:[(0,H.jsx)(`summary`,{children:t({zh:`有時間才做的延伸練習`,en:`Optional further practice`})}),(0,H.jsx)(Fe,{}),(n.challengesRevealedThrough??1)>=4&&(0,H.jsx)(`p`,{children:(0,H.jsx)(d,{to:`/cases/email/material`,children:t({zh:`較長的電郵交接個案`,en:`Longer email handover case`})})})]})]}),(0,H.jsx)(g,{open:r,onClose:()=>i(!1),title:t({zh:`預覽預期成果示例`,en:`Preview the expected-result example`}),meta:[t(e.title)],text:Ge(n.lang)})]})}function _t({challenge:e,next:t}){return(0,H.jsx)(K,{challenge:e,facts:[T.date,T.source,T.rules],next:t})}function vt(){let e=a();return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`p`,{className:`fine`,children:e(ce)}),(0,H.jsxs)(`details`,{className:`lab-disclosure`,children:[(0,H.jsx)(`summary`,{children:e(T.hintsTitle)}),(0,H.jsx)(`ol`,{className:`lab-review-list`,children:T.hints.map(t=>(0,H.jsx)(`li`,{children:e(t)},t.en))})]})]})}function yt({challenge:e}){let t=a(),n=b(),[r,i]=(0,V.useState)(null);return(0,H.jsxs)(`div`,{className:`lab-two-col review-tab`,children:[(0,H.jsxs)(`section`,{className:`lab-panel review-main`,"aria-labelledby":`review-pipeline-title`,children:[(0,H.jsx)(F,{id:`pipeline`}),(0,H.jsxs)(N,{id:`pipeline`,provenance:Ue,children:[(0,H.jsx)(`p`,{className:`fine`,children:t(He)}),(0,H.jsx)(Ke,{}),(0,H.jsxs)(`p`,{className:`example-copy-row`,children:[(0,H.jsx)(z,{label:{zh:`複製兩份示例`,en:`Copy both examples`},onClick:()=>i(`all`)}),(0,H.jsx)(z,{label:{zh:`複製投影片示例`,en:`Copy the slide example`},onClick:()=>i(`slide`)}),(0,H.jsx)(z,{label:{zh:`複製 Word 摘要示例`,en:`Copy the Word example`},onClick:()=>i(`word`)})]}),(0,H.jsx)(R,{title:h.why,lines:T.rationale})]})]}),(0,H.jsxs)(`aside`,{className:`lab-panel review-side`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsx)(I,{id:`pipeline`,checks:ge}),(0,H.jsx)(R,{title:h.mistakes,lines:T.mistakes})]}),(0,H.jsx)(P,{id:`pipeline`,backTo:`/labs/pipeline?stage=write`,meta:[t(e.title)],correction:{title:{zh:`修正待交付分組`,en:`Correct the pending filter`},when:{zh:`若摘要把已交付紀錄加進待交付總數，在同一個 Copilot 對話貼上這段。`,en:`If the summary counts delivered records as pending, paste this into the same Copilot chat.`},prompt:T.followup}})]}),(0,H.jsx)(g,{open:r!==null,onClose:()=>i(null),title:t(r===`slide`?{zh:`預覽投影片示例`,en:`Preview the slide example`}:r===`word`?{zh:`預覽 Word 摘要示例`,en:`Preview the Word example`}:{zh:`預覽兩份預期成果示例`,en:`Preview both expected-result examples`}),meta:[t(e.title)],text:r===`slide`?qe(n.lang):r===`word`?We(n.lang):rt(n.lang)})]})}function bt({challenge:e,next:t}){return(0,H.jsx)(K,{challenge:e,facts:[A.audience],next:t})}function xt({source:e}){let t=a(),{lang:n}=b(),r=M(`visual`,n).find(({material:e})=>e.id===`case-03-reference`);return(0,H.jsxs)(`section`,{className:`lab-panel`,children:[(0,H.jsx)(`h2`,{children:t(A.storyTitle)}),(0,H.jsx)(`p`,{children:t(A.story)}),(0,H.jsx)(`p`,{children:t(A.readerLead)}),(0,H.jsx)(`p`,{className:`note-line`,children:t(A.composition)}),r&&(0,H.jsxs)(`figure`,{className:`visual-reference`,children:[(0,H.jsx)(`img`,{src:`/`+r.file.path,alt:t(r.material.alt??r.material.label),width:`1536`,height:`1024`,loading:`lazy`}),(0,H.jsx)(`figcaption`,{children:t(r.material.label)})]}),(0,H.jsx)(`p`,{children:t({zh:`如未能使用圖片，請複製相片描述，並交一份標明「文字修改說明」的構思。`,en:`If you cannot use images, copy the photo description and hand in your proposal labelled “Written edit brief”.`})}),(0,H.jsx)(L,{challenge:`visual`,text:e}),(0,H.jsxs)(`details`,{className:`lab-disclosure`,children:[(0,H.jsx)(`summary`,{children:t({zh:`查看完整原始資料`,en:`Read the complete source material`})}),(0,H.jsx)(`pre`,{className:`raw`,tabIndex:0,children:e})]})]})}function St(){let e=a();return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`p`,{className:`note-line`,children:e(A.handoff)}),(0,H.jsxs)(`p`,{className:`visual-brand-tip`,children:[(0,H.jsxs)(`strong`,{children:[e({zh:`小貼士`,en:`Tip`}),`:`]}),` `,e(me)]}),(0,H.jsx)(`p`,{children:e(ue)})]})}function Ct({challenge:e}){let t=a(),{lang:n}=b(),r=M(`visual`,n).find(({material:e})=>e.id===`case-03-reference`);return(0,H.jsxs)(`div`,{className:`lab-two-col review-tab`,children:[(0,H.jsxs)(`section`,{className:`lab-panel review-main`,"aria-labelledby":`review-visual-title`,children:[(0,H.jsx)(F,{id:`visual`}),(0,H.jsx)(N,{id:`visual`,children:(0,H.jsxs)(`div`,{className:`example-output`,id:`visual-teaching-brief`,children:[(0,H.jsx)(`p`,{children:t(A.comparisonLead)}),(0,H.jsxs)(`div`,{className:`visual-comparison`,children:[(0,H.jsxs)(`figure`,{className:`visual-example`,children:[(0,H.jsx)(`h3`,{children:t(A.exampleHeading)}),(0,H.jsx)(`img`,{src:`/`+C.path,alt:t(A.exampleAlt),width:C.width,height:C.height}),(0,H.jsx)(`figcaption`,{children:t(A.exampleCaption)})]}),r&&(0,H.jsxs)(`figure`,{className:`visual-reference`,children:[(0,H.jsx)(`h3`,{children:t(A.sourceHeading)}),(0,H.jsx)(`img`,{src:`/`+r.file.path,alt:t(r.material.alt??r.material.label),width:`1536`,height:`1024`,loading:`lazy`}),(0,H.jsx)(`figcaption`,{children:t(r.material.label)})]})]}),(0,H.jsx)(`p`,{className:`fine`,children:t(A.exampleNote)}),(0,H.jsx)(`p`,{children:t({zh:`另一個方向：不加圖形，改用溫暖的晨光及照顧的動作（例如爸爸扶着祖父），讓保障的感覺來自家人之間。`,en:`Another direction: skip the graphics and use warm morning light and a caring gesture, such as the father steadying the grandfather, so the sense of protection comes from the family itself.`})}),(0,H.jsx)(`h3`,{children:t(A.exampleTitle)}),(0,H.jsx)(`ol`,{children:A.steps.map(e=>(0,H.jsx)(`li`,{children:t(e)},e.en))}),(0,H.jsx)(`h3`,{children:t({zh:`要交的成果`,en:`What to hand in`})}),(0,H.jsx)(`p`,{children:t(e.deliverable)}),(0,H.jsx)(`pre`,{className:`raw`,children:t(ve)}),(0,H.jsx)(Be,{buttonLabel:t({zh:`預覽及複製交接格式`,en:`Preview and copy handover pattern`}),text:t(ve),meta:[t(e.title)]})]})})]}),(0,H.jsxs)(`aside`,{className:`lab-panel review-side`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsx)(I,{id:`visual`,checks:he}),(0,H.jsx)(R,{title:h.mistakes,lines:A.mistakes})]}),(0,H.jsx)(P,{id:`visual`,backTo:`/labs/visual?stage=write`,meta:[t(e.title)],correction:{title:{zh:`再做第二個版本`,en:`Make the second version`},when:{zh:`把你的成果和示例成果比較，用自己的話寫明要改甚麼，再在同一個 Copilot 對話送出。`,en:`Compare your result with the sample result. Say what to change in your own words, then send it in the same Copilot chat.`},prompt:A.followup}})]})]})}function wt(){let e=a();return(0,H.jsxs)(`figure`,{className:`one-page-template`,children:[(0,H.jsxs)(`div`,{className:`one-page-slide`,role:`group`,"aria-label":e(re),children:[(0,H.jsxs)(`header`,{className:`one-page-slide-head`,children:[(0,H.jsx)(`p`,{className:`one-page-kicker`,children:e(ne)}),(0,H.jsx)(`p`,{className:`one-page-title`,children:`How can AI enhance one of your current PD workflows?`}),(0,H.jsxs)(`p`,{className:`one-page-meta`,children:[(0,H.jsx)(`span`,{children:e(i)}),(0,H.jsx)(`span`,{className:`one-page-blank`,"aria-hidden":`true`})]})]}),(0,H.jsx)(`ol`,{className:`one-page-grid`,children:ie.map(t=>(0,H.jsxs)(`li`,{className:`one-page-cell one-page-cell-${t.slot}`,children:[(0,H.jsxs)(`h3`,{children:[(0,H.jsx)(`span`,{className:`one-page-part`,children:t.part}),` — `,e(t.title)]}),(0,H.jsx)(`p`,{className:`one-page-hint`,children:e(t.hint)}),t.slot===`flow`&&(0,H.jsxs)(`div`,{className:`one-page-flow`,"aria-hidden":`true`,children:[(0,H.jsx)(`span`,{}),(0,H.jsx)(`span`,{className:`one-page-arrow`}),(0,H.jsx)(`span`,{})]}),t.slot===`chart`&&(0,H.jsxs)(`div`,{className:`one-page-chart`,"aria-hidden":`true`,children:[(0,H.jsx)(`i`,{}),(0,H.jsx)(`i`,{}),(0,H.jsx)(`i`,{})]}),t.slot===`roadmap`&&(0,H.jsxs)(`div`,{className:`one-page-steps`,"aria-hidden":`true`,children:[(0,H.jsx)(`span`,{}),(0,H.jsx)(`span`,{}),(0,H.jsx)(`span`,{})]})]},t.part))})]}),(0,H.jsx)(`figcaption`,{children:e(re)})]})}var q=[{key:`current`,label:{zh:`現時每次所需分鐘（中位數）`,en:`Current minutes per run (median)`}},{key:`assisted`,label:{zh:`用 AI 後每次所需分鐘，連核對時間（中位數）`,en:`AI-assisted minutes including review (median)`}},{key:`runs`,label:{zh:`每月工作次數`,en:`Runs per month`}}];function Tt(){let e=a(),{lang:t,labAnswers:n,setLabAnswer:i}=b(),s=n.workflow??{},c=Object.fromEntries(q.map(({key:e})=>[e,s[e]??String(je[e])])),l=q.every(({key:e})=>s[e]===void 0),d=q.every(({key:e})=>c[e]?.trim()&&Number.isFinite(Number(c[e]))&&Number(c[e])>=0)?u(Number(c.current),Number(c.assisted),Number(c.runs)):null,f=d===null?``:Math.abs(d).toLocaleString(t===`zh`?`zh-HK`:`en-HK`,{style:`unit`,unit:`hour`,unitDisplay:`long`,maximumFractionDigits:2});return(0,H.jsxs)(`div`,{className:`lab-two-col`,children:[(0,H.jsxs)(`section`,{className:`lab-panel`,children:[(0,H.jsx)(`h2`,{children:e(p.templateLab)}),(0,H.jsx)(wt,{}),(0,H.jsx)(`pre`,{className:`raw`,tabIndex:0,children:e(r)}),(0,H.jsxs)(`details`,{className:`lab-disclosure`,children:[(0,H.jsx)(`summary`,{children:e(p.baselineTitle)}),(0,H.jsx)(`ol`,{className:`lab-review-list`,children:o.map(t=>(0,H.jsx)(`li`,{children:e(t)},t.en))})]})]}),(0,H.jsxs)(`section`,{className:`lab-panel`,children:[(0,H.jsx)(`h2`,{children:e({zh:`估算每月節省時間`,en:`Estimate monthly time saved`})}),(0,H.jsx)(`p`,{className:`lab-lead`,children:e({zh:`已填上示例數字。請改成你團隊的估計，結果會標為假設。`,en:`Example numbers are filled in. Replace them with your team’s own estimates. The result is labelled as an assumption.`})}),(0,H.jsx)(`div`,{className:`lab-calc`,children:q.map(({key:t,label:n})=>(0,H.jsxs)(`label`,{children:[e(n),(0,H.jsx)(`input`,{type:`number`,step:t===`runs`?`1`:`any`,min:`0`,value:c[t]??``,onChange:e=>i(`workflow`,t,e.target.value)})]},t))}),!l&&(0,H.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>q.forEach(({key:e})=>i(`workflow`,e,String(je[e]))),children:e({zh:`重設為示例數字`,en:`Reset to example numbers`})}),d!==null&&(0,H.jsxs)(`p`,{className:`lab-note`,role:`status`,children:[(0,H.jsx)(`b`,{children:e(d<0?{zh:`估計每月多用 ${f}`,en:`About ${f} more per month`}:{zh:`估計每月節省 ${f}`,en:`About ${f} saved per month`})}),`(`,c.current,` − `,c.assisted,`) × `,c.runs,` ÷ 60 · `,e({zh:`假設，並非已量度的改善或 AIA 數字。`,en:`Assumption, not a measured gain or AIA figure.`})]})]})]})}function Et({lab:e}){let n=a(),{lang:r,labAnswers:i,setLabAnswer:o}=b(),{id:s}=e,c=ut(s),[l,u]=fe(),d=Number(l.get(`example`)??i[s]?.example??0),m=c[d]?d:0;(0,V.useEffect)(()=>{l.has(`example`)&&i[s]?.example!==String(m)&&o(s,`example`,String(m))},[s,l,m,i,o]);let[h,g]=(0,V.useState)(!1),_=s===`clinic`?{zh:`選一句要改善的提示詞`,en:`Choose a prompt to improve`}:{zh:`選一項日常工作`,en:`Choose a task`},y=c[m];return(0,H.jsxs)(`div`,{className:`lab-two-col lab-tool-choice`,children:[(0,H.jsxs)(`section`,{className:`lab-panel`,children:[(0,H.jsx)(`h2`,{children:n(_)}),(0,H.jsx)(`div`,{className:`lab-choices`,role:`group`,"aria-label":n(_),children:c.map((e,t)=>(0,H.jsx)(`button`,{type:`button`,"aria-pressed":m===t,onClick:()=>{o(s,`example`,String(t)),g(!1),l.has(`example`)&&(l.delete(`example`),u(l,{replace:!0}))},children:n(e)},e.en))})]}),(0,H.jsxs)(`section`,{className:`lab-panel`,"aria-live":`polite`,children:[(0,H.jsx)(`h2`,{children:n(y)}),s===`hacks`&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`pre`,{className:`raw`,tabIndex:0,children:G(e,r,m)}),(0,H.jsx)(`h3`,{children:n(p.hackChat)}),(0,H.jsx)(`p`,{children:n(t[m].chat)}),(0,H.jsxs)(`details`,{className:`lab-disclosure`,children:[(0,H.jsx)(`summary`,{children:n(p.labConditional)}),(0,H.jsx)(`p`,{children:(0,H.jsx)(Oe,{text:n(t[m].conditional)})})]},m)]}),s===`conditional`&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`h3`,{children:n(p.status)}),(0,H.jsxs)(`p`,{children:[n(v[m].status),` `,(0,H.jsx)(De,{refs:v[m].refs})]}),(0,H.jsx)(`h3`,{children:n(p.alternative)}),(0,H.jsx)(`p`,{children:n(v[m].alternative)}),m===2&&(0,H.jsxs)(`ol`,{className:`lab-review-list`,children:[(0,H.jsx)(`li`,{children:n({zh:`使用獨立的虛構會議議程示例：D1 提議 12 月 9 日 15:00。D2 更新為 16:00，房間待確認。`,en:`Use the separate fictional meeting-agenda illustration: D1 proposes 15:00 on 9 December. D2 updates the time to 16:00, with the room still unconfirmed.`})}),(0,H.jsx)(`li`,{children:n({zh:`導師示範把兩版文字和提示詞交給 Copilot Chat，要求列出差異及條款編號。這是手動交接。`,en:`The facilitator shows a manual handoff of both texts and a prompt asking Copilot Chat for differences and clause IDs.`})}),(0,H.jsx)(`li`,{children:n({zh:`人手對照來源，檢查更新時間及待確認房間，然後修改草稿。`,en:`A person checks the updated time and unconfirmed room against the sources, then edits the draft.`})}),(0,H.jsx)(`li`,{children:n({zh:`討論哪些步驟可串連成代理工作流程，以及哪些地方仍要由人核准。這裏不連接系統，也不寄出簡介。`,en:`Discuss which steps an agent workflow might connect and where human approval would remain. This exercise connects to no systems and sends no brief.`})})]})]}),s===`clinic`&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`p`,{children:n({zh:`同事要按這句提示詞完成工作，還欠甚麼資料？`,en:`What else would a colleague need to know to carry out this request?`})}),(0,H.jsx)(`button`,{type:`button`,className:`lab-subtle`,"aria-expanded":h,onClick:()=>g(!h),children:n(h?{zh:`收起範例`,en:`Hide example`}:{zh:`比較改寫範例`,en:`Compare with an example`})}),h&&(0,H.jsxs)(`div`,{className:`lab-review-answer`,children:[(0,H.jsx)(`h3`,{children:n(p.clinicBetter)}),(0,H.jsx)(`p`,{children:n(f[m].better)}),(0,H.jsx)(`h3`,{children:n(p.clinicFix)}),(0,H.jsx)(`p`,{children:n(f[m].fix)})]})]})]})]})}var J={defaultTitle:{en:`Space Survival: Galaxy Defender (default)`,zh:`Space Survival: Galaxy Defender（預設）`},label:{en:`Choose a game direction`,zh:`選擇遊戲方向`},lead:{en:`Follow one of these directions or invent another simple game. You do not all need to copy NOVA SWARM.`,zh:`可參考其中一個方向，也可自創另一款簡單遊戲。不必人人都照做 NOVA SWARM。`},notice:{en:`Original teaching concept, not a tested game or a guarantee of Copilot output.`,zh:`原創教學概念，不是實測遊戲，也不保證 Copilot 的輸出效果。`},legend:{en:`Top left: start. Top right: play. Bottom left: extras and effects. Bottom right: end and play again.`,zh:`左上：開始。右上：遊戲進行。左下：額外功能及效果。右下：結束及再玩一次。`},note:{en:`The example name and imagery are not a title, brand or asset pack to reproduce. Choose your own name and graphics.`,zh:`示例名稱和圖像不是要複製的名稱、品牌或素材包。請自訂名稱及圖形。`}},Y=[{id:`memory`,title:{en:`Paper Pair · Memory-match`,zh:`Paper Pair · 記憶配對`},sample:{en:`Act as a front-end game developer. Create a small memory-match game for a 10-minute workshop exercise. Use Paper Pair as a working concept only. Choose an original title and draw your own simple stationery symbols. Do not copy a brand or asset pack.

Deliver one complete index.html with inline HTML, CSS and JavaScript. It must work offline without external assets, fonts, libraries, CDN, network requests, backend, API keys or installation. Use accessible HTML buttons for the cards and controls.

Show four clear states: start, play, match effects and end. The start screen explains how to find six matching pairs in a shuffled 3 by 4 grid. During play, show moves, pairs found and score. Reveal at most two cards at a time. Count one move for each valid pair attempt. Ignore repeated clicks on the same card, matched cards and extra clicks while two unmatched cards are showing. Keep matches face up. Turn mismatches back after a short delay. Give each new round a fresh shuffle with exactly two of each symbol.

End when all six pairs are found. Score is max(0, 120 - 5 × (moves - 6)), so higher is better. Show final moves, score and local best. Include restart and return-to-menu controls. Restart cancels pending timers and resets the board and score. Never carry a delayed flip into the next round.

Use a warm cream desktop, terracotta headings, soft coral card backs and generous daylight spacing. Draw flat original pencil, clip and notebook motifs with inline SVG or CSS. Use text or shape cues as well as colour. Add a brief matched-pair outline and a small optional celebration. Respect reduced motion. Keep keyboard focus visible, allow Tab and Enter or Space, label face-down cards without exposing their symbols, announce matches politely and provide large touch targets. Make the grid fit a narrow phone screen. Sound is off by default. Any optional procedural Web Audio starts only after an explicit user gesture and has a mute control.

Persist only the high score in localStorage. Use try/catch and an in-memory fallback if storage is unavailable. Explain that the best score stays in this browser on this device. Do not store names, personal data, move history or other persistent records. No accounts, tracking or telemetry.

If approved Copilot can create files, deliver a genuine downloadable index.html. Otherwise label the answer “Source fallback. No download file created” and provide the entire source in one code block with save/open instructions. Do not invent download links or claim a file exists. Downloading, saving, opening or testing requires IT approval. Provide the file or source without launching it. Preview only if the current tool actually supports an approved preview. This website does not run, preview-run or automatically download the game.

Review the source for matching, scoring, keyboard use, restart during a pending flip and unavailable storage. List checks to run after IT approval. Distinguish source review from runtime testing. State what you actually tested and do not claim production readiness.`,zh:`你是一名前端遊戲開發者。請為 10 分鐘工作坊練習製作一款小型記憶配對遊戲。Paper Pair 只作構思名稱。請自訂原創名稱，並自行繪製簡單文具符號。不要複製品牌或素材包。

交付一個完整 index.html，內含 HTML、CSS 及 JavaScript。必須可離線使用，不用外部素材、字型、程式庫、CDN、網絡請求、後端、API key 或安裝。卡牌和控制項使用無障礙 HTML 按鈕。

清楚展示四個狀態：開始、遊戲進行、配對效果及結束。開始畫面說明如何在洗牌後的 3 行 4 列卡牌中找出六對圖案。遊戲中顯示翻牌次數、已找到的配對及分數。每次最多翻開兩張，每次有效的兩張嘗試計一次。忽略重複按同一張、已配對卡牌，以及兩張未配對卡牌仍展示時的額外點擊。配對成功後保持正面，失敗則稍候翻回。每輪重新洗牌，每個符號必須剛好有兩張。

找到全部六對後結束。分數為 max(0, 120 - 5 × (翻牌次數 - 6))，分數越高越好。顯示最後翻牌次數、分數及本機最高分。提供重新開始及返回選單。重新開始時取消未完成的計時器，重設卡牌及分數，不讓上一輪延遲翻牌影響新一輪。

採用暖米白桌面、陶土色標題、柔珊瑚色卡背及明亮留白。用內嵌 SVG 或 CSS 畫原創平面鉛筆、萬字夾及筆記簿圖案。除顏色外，也用文字或形狀提示狀態。配對成功時短暫顯示外框，可加少量慶祝效果。尊重減少動態效果設定。鍵盤焦點清晰，支援 Tab 及 Enter 或空格。背面卡牌標籤不可洩露圖案，以溫和的讀屏通知報告配對，觸控範圍要夠大，卡牌網格要適合窄手機畫面。預設關閉聲音。可選的程序式 Web Audio 只在使用者明確操作後啟用，並提供靜音控制。

只把最高分存入 localStorage。用 try/catch 處理失敗，無法儲存時退回記憶體。說明最高分只留在此裝置的這個瀏覽器。不儲存姓名、個人資料、翻牌紀錄或其他長期紀錄，不用帳戶、追蹤或遙測。

如果核准 Copilot 可建立檔案，交付真正可下載的 index.html。否則標示「原始碼後備：未建立下載檔案」，在一個程式碼區塊交出全部原始碼及儲存／開啟說明。不要虛構下載連結或聲稱已建立檔案。下載、儲存、開啟或測試前須按 IT 要求獲批。只交檔案或原始碼，不自動啟動。只有目前工具確實支援且已核准時才可預覽。本網站不執行、預覽運行或自動下載遊戲。

審閱配對、計分、鍵盤操作、等待翻牌時重新開始，以及無法儲存的處理。列出獲 IT 批准後要執行的檢查。區分原始碼審閱與實際運行測試，說明真正測試過甚麼，不聲稱已可正式使用。`},visual:{src:`/challenge-07-memory-reference.svg`,heading:{en:`Memory-match visual direction`,zh:`記憶配對視覺方向`},alt:{en:`Four warm cream and terracotta panels: Paper Pair start, a card grid, a matched pair effect, and final score with play again.`,zh:`四格暖米白及陶土色畫面：Paper Pair 開始、卡牌網格、配對效果，以及分數和再玩一次。`}}},{id:`reaction`,title:{en:`Mint Signal · Reaction timer`,zh:`Mint Signal · 反應時間`},sample:{en:`Act as a front-end game developer. Build a short reaction-timer game for a 10-minute workshop exercise. Mint Signal is a working concept, not a brand or title to copy. Choose an original name and use your own geometric graphics.

Return one complete index.html with inline HTML, CSS and JavaScript. It must run offline with no external assets, fonts, libraries, CDN, network, backend, API keys or installation. Use real HTML buttons and a responsive layout.

Create four clear states: start, play, feedback effects and end. Explain that the player waits for “GO”, then presses the large target or Space. One run contains five valid attempts. After the player starts each attempt, wait a random 1.5 to 4 seconds before showing “GO”. Show “WAIT” until then. Measure reaction time in milliseconds with performance.now() from when GO is displayed. Prevent held keys, repeat events or duplicate touch and click events from counting twice.

An early press shows “Too soon” and retries the same attempt without adding a result. Pause or cancel an active attempt when the page becomes hidden. Offer a clear resume action that starts a fresh wait. Never measure time spent in another tab. Show progress through five attempts and the latest result. After five valid attempts, show each time and the median time. Score is max(0, 1000 - round(median milliseconds)), so higher is better. Display the run score and local high score. Provide play again, restart and return-to-menu controls. Cancel all pending timers and reset attempts on restart or menu. Explain that this is a casual game, not a medical or ability assessment.

Use a bright mint and sunlight-yellow palette with deep green text, oversized readable numerals and clean geometric circles. Keep it distinct from a space game or paper stationery. The waiting and GO states must differ in words and shape, not just colour. Feedback can use a brief expanding outline without flashes. Respect reduced motion. Make Space work only during play and keep normal keyboard button activation elsewhere. Provide visible focus, readable status text, a polite live result announcement and large touch targets. Sound is off. Optional procedural Web Audio requires an explicit user gesture and a mute switch.

Use localStorage only for the high score. Wrap reads and writes in try/catch and fall back to memory if storage is blocked. Explain that the best score remains in this browser on this device. Keep attempt timings in memory only. No personal data, accounts, analytics, telemetry or other persistent records.

Deliver a genuine downloadable index.html only if approved Copilot supports file creation. Otherwise say “Source fallback. No download file created” and provide all source in one code block plus save/open instructions. No fake download links or invented capabilities. Downloading, saving, opening or testing requires IT approval. Do not launch automatically. Use a preview only if actually available and approved. This website does not run, preview-run or automatically download the game.

Review early presses, held keys, restart during a wait, background tabs, median calculation and blocked storage. Supply a short manual test checklist for use after IT approval. Report source review separately from runtime tests and state any untested behaviour. Do not claim production readiness.`,zh:`你是一名前端遊戲開發者。請為 10 分鐘工作坊練習製作一款短反應時間遊戲。Mint Signal 只作構思，不是要複製的品牌或名稱。請自訂原創名稱及幾何圖形。

交付一個完整 index.html，內含 HTML、CSS 及 JavaScript。必須可離線運行，不用外部素材、字型、程式庫、CDN、網絡、後端、API key 或安裝。使用真正的 HTML 按鈕及響應式版面。

設計四個清晰狀態：開始、遊戲進行、回饋效果及結束。說明玩家要等到「GO」才按大按鈕或空格。一局包含五次有效嘗試。玩家開始每次嘗試後，隨機等候 1.5 至 4 秒才顯示「GO」，此前顯示「WAIT」。從 GO 顯示時起，用 performance.now() 量度毫秒反應時間。防止長按鍵、重複事件或觸控與點擊重疊被計算兩次。

提早按時顯示「太早了」，重試同一次，不加入結果。頁面進入背景時暫停或取消該次嘗試。提供清晰的繼續按鈕，重新開始等候，不計算停留在另一分頁的時間。顯示五次嘗試的進度及最新結果。完成五次有效嘗試後，列出各次時間及中位數。分數為 max(0, 1000 - round(中位毫秒數))，分數越高越好。顯示本局分數及本機最高分。提供再玩一次、重新開始及返回選單。重新開始或返回選單時，取消所有未完成的計時器並清空本局紀錄。說明這只是休閒遊戲，不是醫療或能力評估。

採用明亮薄荷綠、陽光黃、深綠文字、大型清晰數字及簡潔幾何圓形。風格要有別於太空遊戲和紙本文具。等待與 GO 狀態須用不同文字及形狀區分，不只靠顏色。回饋可用短暫擴展的外框，不閃爍，尊重減少動態效果設定。空格只在遊戲進行時用作反應，其他地方保留正常鍵盤按鈕操作。提供清晰焦點、易讀狀態、溫和的讀屏結果通知及大觸控範圍。預設無聲，可選的程序式 Web Audio 須由使用者明確操作啟用，並設靜音開關。

localStorage 只用來儲存最高分。讀寫均以 try/catch 處理，儲存被封鎖時退回記憶體。說明最高分只留在此裝置的這個瀏覽器。每次反應時間只留在記憶體，不儲存個人資料、帳戶、分析、遙測或其他長期紀錄。

只有核准 Copilot 支援建立檔案時，才交真正可下載的 index.html。否則標示「原始碼後備：未建立下載檔案」，在一個程式碼區塊交出全部原始碼及儲存／開啟說明。不提供虛構下載連結或捏造功能。下載、儲存、開啟或測試前須按 IT 要求獲批，不自動啟動。只有確實可用並獲批時才使用預覽。本網站不執行、預覽運行或自動下載遊戲。

審閱提早按鍵、長按鍵、等候時重新開始、背景分頁、中位數計算及儲存被封鎖等情況。提供獲 IT 批准後使用的簡短人手測試清單。分開報告原始碼審閱與實際運行測試，說明未測試的行為，不聲稱已可正式使用。`},visual:{src:`/challenge-07-reaction-reference.svg`,heading:{en:`Reaction timer visual direction`,zh:`反應時間遊戲視覺方向`},alt:{en:`Four mint and sunlight-yellow panels: Mint Signal start, a large GO target, reaction feedback, and five-attempt results with play again.`,zh:`四格薄荷綠及陽光黃畫面：Mint Signal 開始、大型 GO 按鈕、反應回饋，以及五次結果和再玩一次。`}}},{id:`runner`,title:{en:`Treasure Rush · Adventure Runner`,zh:`Treasure Rush · 冒險跑酷`},sample:{en:`Treasure Rush – Adventure Runner

Act as a professional game developer, creative director, UI/UX designer, and senior front-end engineer.

Design and develop a fully functional browser-based mini game called Treasure Rush: Jungle Adventure.

1. Game Concept

Create an exciting endless runner game where the player controls an adventurous treasure hunter running through a mysterious jungle filled with obstacles, hidden treasures, and dangerous traps.

The objective is to survive as long as possible, collect gold coins, and achieve the highest score.

2. Core Gameplay

- The character automatically runs forward.
- Press Space or the Up Arrow to jump.
- Press the Down Arrow to slide under obstacles.
- Support swipe and touchscreen controls for mobile devices.
- Randomly generate obstacles, including rocks, fallen trees, pits, and rolling boulders.
- Allow players to collect coins and rare gemstones.
- Gradually increase running speed and difficulty.
- Provide three lives per game.
- Include a temporary invincibility period after taking damage.

3. Power-ups and Rewards

Implement the following power-ups:

- Coin Magnet: Automatically attracts nearby coins.
- Golden Shield: Protects the player from one collision.
- Double Score: Doubles points for 10 seconds.
- Super Jump: Allows the player to jump higher.
- Treasure Chest: Provides a random bonus reward.

Include a combo system that rewards consecutive successful jumps and coin collections.

4. Game Screens

Main Menu

- Animated jungle background.
- Game logo and animated character.
- Start Adventure button.
- How to Play button.
- High score display.
- Sound settings.

Gameplay Screen

- Current score.
- Coins collected.
- Distance travelled.
- Remaining lives.
- Active power-up countdown.
- Pause button.

Game Over Screen

- Final score.
- Total coins collected.
- Distance travelled.
- Personal best.
- Achievement badges.
- Play Again button.

5. Visual Design

Create a premium, colourful adventure game experience inspired by modern mobile arcade games.

- Rich jungle environments with waterfalls, mountains, ancient temples, and tropical plants.
- Multi-layer parallax scrolling backgrounds.
- Smooth character running, jumping, and sliding animations.
- Animated golden coins and glowing gemstones.
- Particle effects when collecting rewards.
- Dynamic lighting and shadows.
- Polished buttons and modern game typography.
- Smooth transitions between screens.
- Celebratory confetti when achieving a new high score.

Avoid generic rectangles, basic placeholder graphics, and unpolished default HTML components.

6. Audio

Use the Web Audio API to generate:

- Background adventure music.
- Jumping sounds.
- Coin collection sounds.
- Collision sounds.
- Power-up activation sounds.
- Achievement celebration sounds.

Provide a sound on/off toggle.

7. Technical Requirements

- Use HTML5, CSS3, JavaScript, and Canvas API.
- Deliver everything in a single index.html file.
- Do not require external libraries, images, APIs, or backend services.
- Generate all graphics programmatically using Canvas, SVG, or CSS.
- Use requestAnimationFrame for smooth gameplay.
- Save high scores and achievements using localStorage.
- Support desktop, mobile, and tablet devices.
- Ensure the game runs immediately when opened in a browser.

8. Quality Assurance

- Ensure all controls and buttons work correctly.
- Prevent impossible obstacle combinations.
- Ensure collision detection is accurate.
- Ensure difficulty increases gradually.
- Prevent duplicate animation loops when restarting.
- Automatically pause the game when the browser tab becomes inactive.
- Optimize performance for smooth gameplay.

9. Expected Output

Generate the complete, visually polished and fully playable HTML game.

Do not provide only a design concept, pseudocode, or implementation instructions.

If live preview is supported, launch the game immediately. Otherwise, provide the complete HTML source code.

The final result should feel like a professionally developed mobile arcade mini game.
`,zh:`Treasure Rush – 冒險跑酷

請擔任專業遊戲開發者、創意總監、UI/UX 設計師及資深前端工程師。

設計並開發一款功能完整、在瀏覽器運行的小遊戲，名為 Treasure Rush: Jungle Adventure。

1. 遊戲概念

製作一款刺激的無盡跑酷遊戲。玩家控制一名勇於冒險的尋寶者，在充滿障礙物、隱藏寶藏和危險陷阱的神秘叢林中奔跑。

目標是盡可能生存更久、收集金幣並取得最高分。

2. 核心玩法

- 角色會自動向前奔跑。
- 按空格鍵或向上箭嘴鍵跳躍。
- 按向下箭嘴鍵滑行穿過障礙物下方。
- 支援流動裝置的滑動及觸控操作。
- 隨機產生障礙物，包括岩石、倒下的樹木、地洞及滾動的巨石。
- 讓玩家收集金幣和稀有寶石。
- 逐步提高奔跑速度和難度。
- 每局提供三條生命。
- 受傷後有一段短暫的無敵時間。

3. 強化道具與獎勵

加入以下強化道具：

- Coin Magnet：自動吸引附近的金幣。
- Golden Shield：保護玩家免受一次碰撞傷害。
- Double Score：在 10 秒內獲得雙倍分數。
- Super Jump：讓玩家跳得更高。
- Treasure Chest：提供隨機額外獎勵。

加入連擊系統，獎勵連續成功跳躍和收集金幣。

4. 遊戲畫面

主選單

- 動態叢林背景。
- 遊戲標誌及動態角色。
- Start Adventure 按鈕。
- How to Play 按鈕。
- 最高分顯示。
- 聲音設定。

遊戲畫面

- 目前分數。
- 已收集的金幣。
- 已行進的距離。
- 剩餘生命。
- 使用中的強化道具倒數。
- 暫停按鈕。

遊戲結束畫面

- 最終分數。
- 收集的金幣總數。
- 已行進的距離。
- 個人最佳成績。
- 成就徽章。
- Play Again 按鈕。

5. 視覺設計

參考現代流動街機遊戲，打造精緻、色彩豐富的冒險遊戲體驗。

- 豐富的叢林環境，包括瀑布、山脈、古代神殿及熱帶植物。
- 多層視差捲動背景。
- 流暢的角色奔跑、跳躍及滑行動畫。
- 動態金幣及發光寶石。
- 收集獎勵時的粒子效果。
- 動態光影。
- 精緻按鈕及現代遊戲字體編排。
- 畫面之間流暢的轉場。
- 創下新高分時的慶祝彩紙效果。

避免使用普通長方形、簡陋的佔位圖形及未經修飾的預設 HTML 元件。

6. 音效

使用 Web Audio API 產生：

- 冒險背景音樂。
- 跳躍音效。
- 收集金幣音效。
- 碰撞音效。
- 啟用強化道具音效。
- 達成成就的慶祝音效。

提供聲音開關。

7. 技術要求

- 使用 HTML5、CSS3、JavaScript 及 Canvas API。
- 將所有內容放在單一 index.html 檔案中交付。
- 不需要外部程式庫、圖片、API 或後端服務。
- 使用 Canvas、SVG 或 CSS，以程式產生所有圖像。
- 使用 requestAnimationFrame，讓遊戲運行流暢。
- 使用 localStorage 儲存最高分和成就。
- 支援桌面電腦、流動裝置及平板電腦。
- 確保在瀏覽器開啟後即可立即運行遊戲。

8. 品質保證

- 確保所有操作和按鈕均正常運作。
- 防止出現無法通過的障礙物組合。
- 確保碰撞偵測準確。
- 確保難度逐步提高。
- 防止重新開始時產生重複的動畫循環。
- 瀏覽器分頁不再處於使用中時，自動暫停遊戲。
- 優化效能，讓遊戲運行流暢。

9. 預期輸出

產生完整、視覺精緻且可完整遊玩的 HTML 遊戲。

不要只提供設計概念、偽代碼或實作指示。

如支援即時預覽，立即啟動遊戲。否則，提供完整 HTML 原始碼。

最終成果應有專業開發的流動街機小遊戲質素。
`},visual:{src:`/challenge-07-runner-reference.svg`,heading:{en:`Adventure runner visual direction`,zh:`冒險跑酷視覺方向`},alt:{en:`Four jungle panels: Treasure Rush start, a runner path with coins, power-ups and combos, and final score with Play Again.`,zh:`四格叢林畫面：Treasure Rush 開始、金幣跑道、強化道具與連擊，以及分數和 Play Again。`}}},{id:`defender`,title:{en:`Kingdom Defender · Tower Defence`,zh:`Kingdom Defender · 塔防`},sample:{en:`Kingdom Defender – Tower Defence

Act as a senior game developer, game designer, creative director, and front-end engineer from a professional gaming studio.

Create a fully functional browser-based strategy mini game called Kingdom Defender: The Last Castle.

1. Game Concept

The player is responsible for defending a medieval fantasy kingdom against waves of invading monsters.

Players must strategically build, upgrade, and manage defensive towers to prevent enemies from reaching the castle.

The objective is to survive all 15 waves and defeat the final boss.

2. Core Gameplay

- Create a battlefield with a winding path leading towards a castle.
- Enemies automatically follow the path.
- Players can construct towers at designated building locations.
- Towers automatically attack enemies within their range.
- Players earn gold by defeating enemies.
- Gold can be used to construct and upgrade towers.
- The castle starts with 20 health points.
- Enemies reaching the castle reduce its health.
- The game ends when castle health reaches zero.
- Successfully completing all 15 waves results in victory.

3. Tower Types

Implement four unique defensive towers:

Archer Tower

- Fast attack speed.
- Medium attack range.
- Low construction cost.

Cannon Tower

- High damage.
- Area-of-effect attacks.
- Slow attack speed.

Magic Tower

- Powerful magical attacks.
- Effective against armoured enemies.
- Medium attack speed.

Ice Tower

- Slows enemy movement.
- Low damage.
- Supports nearby defensive towers.

Each tower should support three upgrade levels with improved damage, range, attack speed, or special abilities.

Display tower statistics and upgrade costs when a tower is selected.

4. Enemy Types

Include multiple enemy categories:

- Goblin: Fast movement and low health.
- Orc: Medium movement and medium health.
- Armoured Knight: High defence and slow movement.
- Dark Mage: Resistant to magical attacks.
- Giant: Very high health.
- Dragon Boss: Powerful final boss with special abilities.

Introduce new enemy types progressively as the game advances.

5. Special Abilities

Provide three player-controlled abilities with cooldown timers:

- Meteor Strike: Deals area damage.
- Freeze Spell: Temporarily freezes enemies.
- Emergency Repair: Restores castle health.

Include animated visual effects for each ability.

6. Game Screens

Main Menu

- Animated medieval fantasy landscape.
- Game title and castle illustration.
- Start Battle button.
- How to Play button.
- Difficulty selection: Easy, Normal, and Hard.
- Sound settings.

Battlefield Screen

- Interactive battlefield.
- Castle health bar.
- Available gold.
- Current wave and total waves.
- Enemy counter.
- Tower construction panel.
- Tower upgrade panel.
- Special ability controls.
- Start Next Wave button.
- Pause button.
- 1x and 2x game speed controls.

Victory or Defeat Screen

- Battle result.
- Total enemies defeated.
- Gold earned.
- Towers constructed.
- Highest wave reached.
- Star rating based on performance.
- Play Again button.

7. Visual Design

Create a premium fantasy strategy game aesthetic.

- Beautiful green landscapes, rivers, forests, mountains, and medieval castles.
- Stylized fantasy towers with visually distinct designs.
- Animated enemies moving along the battlefield.
- Visible projectile animations.
- Glowing magical attacks.
- Explosion and particle effects.
- Animated enemy health bars.
- Tower attack-range indicators.
- Floating damage numbers.
- Professional game HUD with decorative fantasy elements.
- Smooth UI transitions.
- Celebratory victory animation.

Use a cohesive visual design with forest green, royal blue, gold, and stone-grey colours.

Avoid generic dashboard layouts, plain rectangles, and placeholder graphics.

8. Audio

Use the Web Audio API to generate:

- Fantasy background music.
- Arrow and cannon attack sounds.
- Magical spell sounds.
- Tower construction sounds.
- Enemy defeat sounds.
- Victory and defeat music.

Include a mute button.

9. Technical Requirements

- Use HTML5, CSS3, JavaScript, and Canvas API.
- Deliver the entire game in one standalone index.html file.
- Do not require external libraries, assets, backend services, or API keys.
- Generate all visual assets using Canvas, SVG, or CSS.
- Implement enemy pathfinding using predefined waypoints.
- Implement tower targeting, projectile movement, damage calculation, and cooldown management.
- Use requestAnimationFrame for smooth animations.
- Save high scores and completed difficulty levels using localStorage.
- Support mouse and touchscreen interactions.
- Make the game responsive across desktop, mobile, and tablet.

10. Quality Assurance

- Ensure enemies correctly follow the battlefield path.
- Ensure towers only attack enemies within their range.
- Ensure gold cannot become negative.
- Prevent overlapping tower construction.
- Ensure tower upgrades correctly update statistics.
- Balance enemy difficulty and tower pricing.
- Ensure all 15 waves can be completed with a reasonable strategy.
- Ensure pause, restart, and game speed controls work correctly.
- Optimize rendering performance.

11. Expected Output

Generate the complete, production-ready, visually impressive and fully playable HTML game.

Do not provide only a prototype, design description, pseudocode, or incomplete implementation.

If live preview is supported, launch the game for immediate testing. Otherwise, provide the complete HTML source code.

The final result should feel like a professionally designed fantasy tower defence game.
`,zh:`Kingdom Defender – 塔防

請擔任專業遊戲工作室的資深遊戲開發者、遊戲設計師、創意總監及前端工程師。

製作一款功能完整、在瀏覽器運行的策略小遊戲，名為 Kingdom Defender: The Last Castle。

1. 遊戲概念

玩家負責保衛一個中世紀奇幻王國，抵禦一波又一波入侵的怪物。

玩家必須有策略地建造、升級和管理防禦塔，阻止敵人到達城堡。

目標是守住全部 15 波攻擊，並擊敗最終首領。

2. 核心玩法

- 建立一個戰場，設有通往城堡的蜿蜒路徑。
- 敵人會自動沿路徑前進。
- 玩家可在指定建造位置興建防禦塔。
- 防禦塔會自動攻擊射程內的敵人。
- 玩家擊敗敵人後可獲得金幣。
- 金幣可用於建造和升級防禦塔。
- 城堡起始有 20 點生命值。
- 到達城堡的敵人會扣減城堡生命值。
- 城堡生命值降至零時，遊戲結束。
- 成功完成全部 15 波攻擊即可獲勝。

3. 防禦塔類型

加入四款各具特色的防禦塔：

Archer Tower

- 攻擊速度快。
- 中等射程。
- 建造費用低。

Cannon Tower

- 傷害高。
- 範圍攻擊。
- 攻擊速度慢。

Magic Tower

- 強大的魔法攻擊。
- 有效對付裝甲敵人。
- 中等攻擊速度。

Ice Tower

- 減慢敵人移動速度。
- 傷害低。
- 支援附近的防禦塔。

每款塔應支援三個升級等級，提升傷害、射程、攻擊速度或特殊能力。

選取防禦塔時，顯示塔的數據及升級費用。

4. 敵人類型

加入多種敵人：

- Goblin：移動快，生命值低。
- Orc：中等移動速度及生命值。
- Armoured Knight：防禦高，移動慢。
- Dark Mage：能抵抗魔法攻擊。
- Giant：生命值非常高。
- Dragon Boss：擁有特殊能力的強大最終首領。

隨遊戲推進，逐步引入新的敵人類型。

5. 特殊能力

提供三種由玩家控制、設有冷卻倒數的能力：

- Meteor Strike：造成範圍傷害。
- Freeze Spell：暫時凍結敵人。
- Emergency Repair：恢復城堡生命值。

為每種能力加入動態視覺效果。

6. 遊戲畫面

主選單

- 動態中世紀奇幻景色。
- 遊戲標題及城堡插畫。
- Start Battle 按鈕。
- How to Play 按鈕。
- 難度選擇：Easy、Normal 及 Hard。
- 聲音設定。

戰場畫面

- 可互動的戰場。
- 城堡生命值條。
- 可用金幣。
- 目前波數及總波數。
- 敵人數量。
- 防禦塔建造面板。
- 防禦塔升級面板。
- 特殊能力操作。
- Start Next Wave 按鈕。
- 暫停按鈕。
- 1x 及 2x 遊戲速度控制。

勝利或落敗畫面

- 戰鬥結果。
- 擊敗敵人的總數。
- 獲得的金幣。
- 已建造的防禦塔。
- 到達的最高波數。
- 按表現給予星級評分。
- Play Again 按鈕。

7. 視覺設計

打造精緻的奇幻策略遊戲風格。

- 優美的綠色地景、河流、森林、山脈及中世紀城堡。
- 造型鮮明、各具特色的奇幻防禦塔。
- 敵人沿戰場移動的動畫。
- 清晰可見的投射物動畫。
- 發光的魔法攻擊。
- 爆炸及粒子效果。
- 動態敵人生命值條。
- 防禦塔攻擊範圍指示。
- 浮動傷害數字。
- 帶有奇幻裝飾元素的專業遊戲 HUD。
- 流暢的 UI 轉場。
- 慶祝勝利動畫。

使用森林綠、寶藍、金色及岩石灰，建立一致的視覺設計。

避免一般儀表板版面、普通長方形及佔位圖形。

8. 音效

使用 Web Audio API 產生：

- 奇幻背景音樂。
- 箭矢及大炮攻擊音效。
- 魔法咒語音效。
- 防禦塔建造音效。
- 敵人被擊敗的音效。
- 勝利及落敗音樂。

加入靜音按鈕。

9. 技術要求

- 使用 HTML5、CSS3、JavaScript 及 Canvas API。
- 將整個遊戲放在一個獨立的 index.html 檔案中交付。
- 不需要外部程式庫、素材、後端服務或 API key。
- 使用 Canvas、SVG 或 CSS 產生所有視覺素材。
- 使用預設路徑點實作敵人尋路。
- 實作防禦塔選定目標、投射物移動、傷害計算及冷卻管理。
- 使用 requestAnimationFrame，讓動畫流暢。
- 使用 localStorage 儲存最高分及已完成的難度等級。
- 支援滑鼠及觸控操作。
- 讓遊戲版面能適應桌面電腦、流動裝置及平板電腦。

10. 品質保證

- 確保敵人正確沿戰場路徑前進。
- 確保防禦塔只攻擊射程內的敵人。
- 確保金幣不會變成負數。
- 防止防禦塔重疊建造。
- 確保防禦塔升級後正確更新數據。
- 平衡敵人難度及防禦塔價格。
- 確保用合理策略可完成全部 15 波攻擊。
- 確保暫停、重新開始及遊戲速度控制正常運作。
- 優化繪圖效能。

11. 預期輸出

產生完整、可正式使用、視覺出色且可完整遊玩的 HTML 遊戲。

不要只提供原型、設計說明、偽代碼或未完成的實作。

如支援即時預覽，啟動遊戲以便立即測試。否則，提供完整 HTML 原始碼。

最終成果應有專業設計的奇幻塔防遊戲質素。
`},visual:{src:`/challenge-07-defender-reference.svg`,heading:{en:`Tower defence visual direction`,zh:`塔防視覺方向`},alt:{en:`Four fantasy panels: Kingdom Defender start, a winding battlefield, towers and abilities, and victory with Play Again.`,zh:`四格奇幻畫面：Kingdom Defender 開始、蜿蜒戰場、防禦塔與特殊能力，以及勝利和 Play Again。`}}}],Dt={galaxy:{en:`After a game ends, restart. The new run should begin with a score of zero.`,zh:`遊戲結束後重新開始，新一局的分數應為零。`},memory:{en:`Match the sixth pair. The results should show your moves and score. Restart should turn all cards face down.`,zh:`配對第六對牌後，結果應顯示步數和分數。重新開始後，所有牌應反轉朝下。`},reaction:{en:`Press before GO. The game should show “Too soon” and retry the same attempt without recording a time.`,zh:`在 GO 出現前按掣，遊戲應提示按得太早，讓你重試同一次，而且不記錄時間。`},runner:{en:`Lose your last life. Check the final score, then play again with three lives.`,zh:`失去最後一條命後應看到最終分數，再玩時應有三條命。`},defender:{en:`Defend the kingdom through wave 15. The game should show victory and offer a new game.`,zh:`成功抵擋第 15 波攻擊後，遊戲應顯示勝利，並可再開新局。`}},Ot=e=>!!e&&Object.hasOwn(Dt,e);function kt(){let{labAnswers:e,setLabAnswer:t}=b(),n=e.html?.direction,r=Ot(n)?n:`galaxy`;function i(e){Ot(e)&&t(`html`,`direction`,e)}return[r,i]}function At({direction:e,onChange:t}){let n=a(),r=(0,V.useId)();return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`label`,{htmlFor:r,children:n(J.label)}),(0,H.jsxs)(`select`,{className:`lab-pick`,id:r,value:e,onChange:e=>t(e.target.value),children:[(0,H.jsx)(`option`,{value:`galaxy`,children:n(J.defaultTitle)}),Y.map(e=>(0,H.jsx)(`option`,{value:e.id,children:n(e.title)},e.id))]})]})}function jt({direction:e}){let t=a(),n=(0,V.useId)(),r=Y.find(t=>t.id===e),i=r?{...J,...r.visual}:_e;return(0,H.jsxs)(`section`,{className:`lab-visual-reference`,"aria-labelledby":n+`-visual`,children:[(0,H.jsx)(`h3`,{id:n+`-visual`,children:t(i.heading)}),(0,H.jsx)(`p`,{children:t(i.notice)}),(0,H.jsxs)(`figure`,{children:[(0,H.jsx)(`img`,{src:i.src,alt:t(i.alt),width:r?1e3:854,height:r?840:726,loading:`lazy`}),(0,H.jsx)(`figcaption`,{children:t(i.legend)})]}),(0,H.jsx)(`p`,{children:t(i.note)})]})}function Mt({defaultCopyText:e,meta:t}){let n=a(),[r,i]=kt(),o=Y.find(e=>e.id===r),s=n(o?.sample??j.find(e=>e.id===`html`).sample);return(0,H.jsxs)(`div`,{className:`game-examples`,children:[(0,H.jsx)(`p`,{children:n(J.lead)}),(0,H.jsx)(At,{direction:r,onChange:i}),(0,H.jsx)(ze,{gateId:`html`,text:s,copyText:o?s:e,meta:o?[...t,n(o.title)]:t},r),(0,H.jsx)(jt,{direction:r})]})}function Nt(){let e=a(),[t,n]=kt();return(0,H.jsxs)(`div`,{className:`game-examples`,children:[(0,H.jsx)(At,{direction:t,onChange:n}),(0,H.jsxs)(`p`,{children:[(0,H.jsx)(`strong`,{children:e({zh:`核對示例`,en:`Example check`})}),` · `,e(Dt[t])]}),(0,H.jsx)(jt,{direction:t})]})}var X=[{id:`explore`,label:{zh:`看資料`,en:`Explore`}},{id:`write`,label:le},{id:`review`,label:{zh:`核對`,en:`Review`}}],Z={zh:`八項自主練習`,en:`Eight challenges`},Q=(e,t=`explore`)=>`/labs/`+e+(t===`explore`?``:`?stage=`+t);function Pt({title:e,description:t,back:n,slot:r,challenge:i}){let o=a();return(0,H.jsxs)(`header`,{className:`lab-banner`+(i?` lab-banner-scene`:``),"data-challenge":i?.id,children:[i&&(0,H.jsx)(ot,{className:`lab-scene`,src:i.photo,alt:o(i.photoAlt)}),(0,H.jsxs)(`div`,{className:`lab-banner-copy`,children:[(0,H.jsxs)(`div`,{className:`lab-banner-meta`,children:[(0,H.jsxs)(d,{to:n?`/#practice`:`/`,className:`lab-breadcrumb`,children:[(0,H.jsx)(s,{name:`arrow-left`,size:15}),o(n?Z:p.home)]}),r&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`span`,{className:`divider`,"aria-hidden":`true`}),(0,H.jsx)(`span`,{className:`lab-slot-note`,children:o(r)})]})]}),(0,H.jsxs)(`h1`,{children:[i&&`${i.number}. `,o(e)]}),(0,H.jsx)(`p`,{children:o(t)})]}),!i&&(0,H.jsxs)(`div`,{className:`lab-signal`,"aria-hidden":`true`,children:[(0,H.jsx)(`i`,{}),(0,H.jsx)(`i`,{}),(0,H.jsx)(`i`,{}),(0,H.jsx)(`i`,{})]})]})}function Ft({text:e}){let t=a();return(0,H.jsxs)(`details`,{className:`lab-disclosure`,children:[(0,H.jsx)(`summary`,{children:t({zh:`查看練習資料`,en:`Open the source material`})}),(0,H.jsx)(`pre`,{className:`raw`,tabIndex:0,children:e})]})}function It({lab:e}){let t=a(),{lang:n}=b();if(e.id===`inbox`)return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(L,{challenge:`inbox`,text:G(e,n,0)}),(0,H.jsx)(ft,{})]});if(e.id===`pipeline`)return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(L,{challenge:`pipeline`,text:G(e,n,0)}),(0,H.jsx)(pt,{})]});if(e.id===`workflow`)return(0,H.jsx)(Tt,{});if(e.id===`visual`)return(0,H.jsx)(xt,{source:G(e,n,0)});let r=k(e.id);return r?(0,H.jsxs)(`section`,{className:`lab-panel`,children:[(0,H.jsx)(`h2`,{children:t(r.taskTitle??r.title)}),(0,H.jsx)(`pre`,{className:`raw`,tabIndex:0,children:r.pack?.(n)}),(0,H.jsx)(`p`,{className:`lab-lead`,children:t(r.boundary)})]}):(0,H.jsx)(Et,{lab:e})}function Lt({lab:e}){let t=a(),n=k(e.id),{lang:r,labAnswers:i}=b(),o=G(e,r,Number(i[e.id]?.example??0)),s=[t(n?.title??e.title)],c=n&&n.promptGuide!==y?n.promptGuide:void 0;return(0,H.jsxs)(`div`,{className:`lab-two-col`,children:[(0,H.jsxs)(`section`,{className:`lab-panel prompt-hints`,children:[(0,H.jsxs)(`h2`,{className:`lab-brief-heading`,children:[(0,H.jsx)(S,{kind:`prompt`}),t(Ce)]}),(0,H.jsx)(`p`,{className:`prompt-hints-lead`,children:t(y)}),e.id===`inbox`||e.id===`pipeline`||e.id===`visual`?(0,H.jsx)(L,{challenge:e.id,text:o,meta:s}):(0,H.jsx)(Le,{id:e.id,text:o,meta:s}),(0,H.jsx)(Ne,{id:e.id}),(c||e.id===`pipeline`||e.id===`visual`)&&(0,H.jsxs)(`div`,{className:`prompt-hints-extra`,children:[c&&(0,H.jsx)(`p`,{children:t(c)}),e.id===`pipeline`?(0,H.jsx)(vt,{}):e.id===`visual`?(0,H.jsx)(St,{}):null]}),n&&(n.id===`html`?(0,H.jsx)(Mt,{meta:s,defaultCopyText:`${o}\n\n${_[r]}\n${t(n.sample)}`}):(0,H.jsx)(ze,{gateId:n.id,text:t(n.sample),meta:s,copyText:D(e.id,r)?t(n.sample):`${o}\n\n${_[r]}\n${t(n.sample)}`}))]}),(0,H.jsxs)(`aside`,{className:`lab-panel`,children:[(0,H.jsxs)(`h2`,{className:`lab-brief-heading`,children:[(0,H.jsx)(S,{kind:`howto`}),t(p.labSteps)]}),(0,H.jsx)(`ol`,{className:`lab-review-list`,children:e.steps.map(e=>(0,H.jsx)(`li`,{children:t(e)},e.en))}),!D(e.id,r)&&(0,H.jsx)(Ft,{text:o})]})]})}function $({challenge:e}){let t=a();return(0,H.jsxs)(`p`,{className:`review-deliverable`,children:[(0,H.jsx)(`strong`,{children:t({zh:`要交的成果：`,en:`What you hand in: `})}),t(e.deliverable)]})}function Rt({challenge:e}){let t=a();return e.id===`html`?(0,H.jsxs)(N,{id:`html`,children:[(0,H.jsx)($,{challenge:e}),(0,H.jsx)(Nt,{})]}):e.id===`workflow`?(0,H.jsxs)(N,{id:`workflow`,children:[(0,H.jsx)($,{challenge:e}),(0,H.jsxs)(`div`,{className:`example-output`,id:`workflow-five-part-example`,children:[(0,H.jsx)(`h3`,{children:t({zh:`一頁簡報的五部分示例`,en:`Five-part example for one-page PowerPoint`})}),(0,H.jsx)(`ol`,{className:`lab-review-list`,children:Pe.map(e=>(0,H.jsxs)(`li`,{children:[(0,H.jsx)(`b`,{children:e.part}),` · `,t(e.title),`: `,t(e.example)]},e.part))}),(0,H.jsx)(st,{spec:Ie,provenance:!1})]})]}):null}function zt({lab:e}){let t=a(),n=k(e.id),r=b(),i=G(e,r.lang,Number(r.labAnswers[e.id]?.example??0));if(e.id===`inbox`&&n)return(0,H.jsx)(gt,{challenge:n});if(e.id===`pipeline`&&n)return(0,H.jsx)(yt,{challenge:n});if(e.id===`visual`&&n)return(0,H.jsx)(Ct,{challenge:n});let o=n&&(n.id===`html`||n.id===`workflow`)&&(0,H.jsx)(Rt,{challenge:n}),s=(0,H.jsxs)(`div`,{children:[(0,H.jsx)(I,{id:e.id,checks:e.check}),e.id===`workflow`&&(0,H.jsxs)(`details`,{className:`lab-disclosure`,children:[(0,H.jsx)(`summary`,{children:t(p.submitTitle)}),(0,H.jsx)(`ul`,{className:`lab-review-list`,children:ke.map(e=>(0,H.jsx)(`li`,{children:t(e)},e.en))})]})]});return(0,H.jsxs)(`div`,{className:`lab-two-col review-tab`,children:[(0,H.jsxs)(`section`,{className:`lab-panel review-main`,"aria-labelledby":`review-${e.id}-title`,children:[(0,H.jsx)(F,{id:e.id}),o||s]}),(0,H.jsxs)(`aside`,{className:`lab-panel review-side`,children:[o&&s,e.id===`workflow`&&(0,H.jsx)(`p`,{children:t({zh:`交接前，先確認提交位置和截止時間。未能建立檔案時，交完整一頁文字並標明「未建立 .pptx」。`,en:`Confirm the hand-in destination and cutoff. If file creation is unavailable, include the full one-page text labelled “No .pptx created”.`})}),(0,H.jsx)(P,{id:e.id,backTo:Q(e.id,`write`),meta:[t(n?.title??e.title)]}),!D(e.id,r.lang)&&(0,H.jsx)(Ft,{text:i})]})]})}function Bt({challenge:e,next:t}){return(0,H.jsx)(K,{challenge:e,next:t})}function Vt({lab:e,stage:t}){let n=a(),r=b(),i=X.findIndex(e=>e.id===t),o=t===`review`,c=k(e.id),l=c&&j[c.number],u=l&&l.number<=(r.challengesRevealedThrough??1)?l:void 0,f=o?u?Ve(r,u).href:`/#practice`:Q(e.id,X[i+1].id),p=o?u?{zh:`下一項：${u.number}. ${u.title.zh}`,en:`Next · ${u.number}. ${u.title.en}`}:{zh:`返回練習`,en:`Back to practice`}:X[i+1].label,m={to:f,label:p},h=c&&t===`explore`?e.id===`inbox`?(0,H.jsx)(ht,{challenge:c,next:m}):e.id===`pipeline`?(0,H.jsx)(_t,{challenge:c,next:m}):e.id===`visual`?(0,H.jsx)(bt,{challenge:c,next:m}):(0,H.jsx)(Bt,{challenge:c,next:m}):null,g=(0,V.useRef)(t),_=(0,V.useRef)(null);return(0,V.useEffect)(()=>{g.current!==t&&(_.current?.focus({preventScroll:!0}),_.current?.scrollIntoView({behavior:`instant`,block:`start`}),g.current=t)},[t]),(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)(`div`,{className:c?`lab-intro`:void 0,children:[(0,H.jsx)(Pt,{title:e.title,description:e.goal,slot:e.slot,challenge:c,back:!0}),c&&(t===`explore`||t===`write`)&&(0,H.jsx)(mt,{challenge:c}),(0,H.jsx)(`nav`,{className:`lab-stage-nav`,"aria-label":n({zh:`練習步驟`,en:`Lab steps`}),children:X.map((r,i)=>(0,H.jsxs)(d,{to:Q(e.id,r.id),"aria-current":r.id===t?`step`:void 0,children:[(0,H.jsx)(`small`,{"aria-hidden":`true`,children:i+1}),n(r.label)]},r.id))})]}),(0,H.jsxs)(`div`,{className:h?`lab-columns`:void 0,children:[(0,H.jsx)(`div`,{className:`lab-stage-body`,ref:_,tabIndex:-1,"aria-label":n(X[i].label),role:`region`,children:t===`explore`?(0,H.jsx)(It,{lab:e}):t===`write`?(0,H.jsx)(Lt,{lab:e}):(0,H.jsx)(zt,{lab:e})}),h]}),(0,H.jsxs)(`nav`,{className:`lab-actions`,"aria-label":n({zh:`練習導覽`,en:`Lab navigation`}),children:[(0,H.jsxs)(d,{className:`btn`,to:i===0?`/#practice`:Q(e.id,X[i-1].id),children:[(0,H.jsx)(s,{name:`arrow-left`}),n(i===0?Z:X[i-1].label)]}),(0,H.jsxs)(d,{className:`btn lab-primary`,to:f,children:[n(p),(0,H.jsx)(s,{name:`arrow-right`})]})]})]})}function Ht(){let t=a(),{labId:n}=e(),{hash:r,search:i}=se(),[o,s]=(0,V.useState)(0),c=[...j.filter(e=>!e.caseId),...ct.filter(e=>!k(e.id)&&!Ee(e.id,``))],u=c.find(e=>e.id===n),d=c.find(e=>`#`+e.id===r),f=new URLSearchParams(i),p=u?.id===`inbox`&&f.get(`round`)===`timed`,h=X.find(e=>e.id===f.get(`stage`))?.id??`explore`,g=t(u?.title??Z);(0,V.useEffect)(()=>{document.title=g+` · AIA PD`},[g]),(0,V.useEffect)(()=>{window.scrollTo({top:0,behavior:`instant`})},[n]);let _=Ee(n??r.slice(1),i);return _?(0,H.jsx)(l,{replace:!0,to:_}):!n&&d?(0,H.jsx)(l,{replace:!0,to:Q(d.id)+i}):p?(f.delete(`round`),(0,H.jsx)(l,{replace:!0,to:{pathname:`/labs/inbox`,search:f.toString(),hash:r}})):u?(0,H.jsxs)(`div`,{className:`lab-room`,children:[(0,H.jsx)(m,{showReset:!0,onReset:()=>s(e=>e+1)}),(0,H.jsx)(Me,{children:(0,H.jsx)(`main`,{className:`studio-width`,id:`main`,tabIndex:-1,children:(0,H.jsx)(Vt,{lab:u,stage:h},u.id)})},o)]}):(0,H.jsx)(l,{replace:!0,to:`/#practice`})}export{Ht as default};