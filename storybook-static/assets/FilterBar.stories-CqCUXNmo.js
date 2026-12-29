import{m as e}from"./iframe-CiMwjw2c.js";import{t}from"./jsx-runtime-DduzgRRO.js";import{r as n,t as r}from"./Button-CLgabVzY.js";import{n as i,t as a}from"./SegmentedControl-DEkEfjFC.js";import{n as o,t as s}from"./ToggleGroup-BjooY3eQ.js";import{n as c,t as l}from"./ToggleChip-Dz1HiyMI.js";import{n as u,t as d}from"./Dropdown-DHZAjxlH.js";import{n as f,t as p}from"./AppHeader-DO1WJDYK.js";import{i as m,n as h,r as g,t as _}from"./FilterSearch-DHe3S1Dd.js";import{n as v,t as y}from"./OwnerFilter-CAp77j9v.js";import{n as b}from"./rolldown-runtime-DkW27tQK.js";function x(){let[e,t]=(0,T.useState)(`board`),[n,i]=(0,T.useState)(``);return(0,E.jsx)(g,{"aria-label":`Filter organisations`,top:0,left:(0,E.jsx)(a,{"aria-label":`View`,options:O,value:e,onChange:t}),right:(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(d,{"aria-label":`Status`,options:k,value:n,onChange:i}),(0,E.jsx)(r,{size:`sm`,variant:`secondary`,children:`+ Add organisation`})]}),activeCount:+!!n,onClearAll:()=>i(``)})}function S(){let[e,t]=(0,T.useState)(`board`);return(0,E.jsx)(g,{"aria-label":`Filter organisations`,left:(0,E.jsx)(a,{"aria-label":`View`,options:O,value:e,onChange:t}),right:(0,E.jsx)(r,{size:`sm`,variant:`secondary`,children:`+ Add organisation`})})}function C(){let[e,t]=(0,T.useState)([]),[n,i]=(0,T.useState)(``),[a,o]=(0,T.useState)(!1),[c,u]=(0,T.useState)(``),d=(0,E.jsx)(s,{"aria-label":`Buckets`,value:e.length?e:[`all`],onToggle:n=>t(n===`all`?[]:e.includes(n)?e.filter(e=>e!==n):[...e,n]),options:P}),f=(0,E.jsx)(y,{owners:[F],me:F.key,total:31,value:n,onChange:i}),p=(0,E.jsx)(l,{pressed:a,onClick:()=>o(!a),children:a?`Showing 4 delegated to an agent · show all`:`4 delegated to an agent`}),m=+!!e.length+ +!!n+ +!!a+ +!!c;return(0,E.jsx)(g,{"aria-label":`Filter tasks`,top:0,left:(0,E.jsxs)(E.Fragment,{children:[d,f]}),search:(0,E.jsx)(_,{"aria-label":`Search tasks`,placeholder:`Search tasks…`,value:c,onChange:u}),right:(0,E.jsxs)(E.Fragment,{children:[p,(0,E.jsx)(r,{size:`sm`,variant:`ghost`,children:`Edit buckets`})]}),activeCount:m,onClearAll:()=>{t([]),i(``),o(!1),u(``)},narrowStart:d,sheet:(0,E.jsxs)(E.Fragment,{children:[f,p]})})}function w(){let[e,t]=(0,T.useState)(`lead`),[n,i]=(0,T.useState)(`list`),[o,s]=(0,T.useState)(``),[c,l]=(0,T.useState)(``),[u,f]=(0,T.useState)(``),[p,m]=(0,T.useState)(``),h=(0,E.jsx)(a,{"aria-label":`Kind`,options:I,value:e,onChange:t}),v=(0,E.jsx)(a,{"aria-label":`View`,options:[{value:`list`,label:`List`},{value:`columns`,label:`Board`}],value:n,onChange:i}),b=(0,E.jsx)(y,{"aria-label":`Handled by`,owners:L,me:F.key,unassigned:3,everyoneLabel:`Anyone`,unassignedLabel:`Nobody`,value:o,onChange:s}),x=(0,E.jsx)(d,{"aria-label":`Status`,value:c,onChange:l,options:k}),S=(0,E.jsx)(d,{"aria-label":`Tag`,value:u,onChange:f,options:[{value:``,label:`Any tag`},{value:`design`,label:`design`},{value:`retail`,label:`retail`}]});return(0,E.jsx)(g,{"aria-label":`Filter organisations`,top:0,left:(0,E.jsxs)(E.Fragment,{children:[h,v,b]}),search:(0,E.jsx)(_,{"aria-label":`Filter organisations`,placeholder:`Filter organisations…`,value:p,onChange:m}),right:(0,E.jsxs)(E.Fragment,{children:[x,S,(0,E.jsx)(r,{size:`sm`,variant:`secondary`,children:`+ Add organisation`})]}),activeCount:+!!o+ +!!c+ +!!u+ +!!p,onClearAll:()=>{s(``),l(``),f(``),m(``)},narrowStart:h,sheet:(0,E.jsxs)(E.Fragment,{children:[v,b,x,S]}),narrowEnd:(0,E.jsx)(r,{variant:`secondary`,iconOnly:!0,"aria-label":`Add organisation`,children:`+`})})}var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=b((()=>{T=e(),f(),n(),u(),m(),h(),v(),i(),c(),o(),E=t(),D={title:`Components/FilterBar`,component:g,tags:[`autodocs`],args:{"aria-label":`Filter tasks`},parameters:{layout:`fullscreen`,docs:{description:{component:"The row under the top bar. Left: navigation, large category filters and the owner filter. Center: the app's own, empty by default. Right: search, dropdown filters, then the buttons that make or change things. Sticky under AppHeader unless `top` says otherwise. Clear all appears, with the number, only while `activeCount` is above nought. Below 640px a bar given `narrowStart`, `narrowEnd` or `sheet` collapses to one row: `narrowStart`, a Filters button with the count that opens `sheet` in a BottomSheet, search folded to a magnifier, then `narrowEnd`. The Bench and Binder stories are the same parts arranged for each app, at desktop and at phone width. It draws and reports: the filtering is the app's."}}}},O=[{value:`board`,label:`Board`},{value:`list`,label:`List`}],k=[{value:``,label:`Any status`},{value:`active`,label:`Active`},{value:`paused`,label:`Paused`}],A={render:()=>(0,E.jsx)(x,{})},j={args:{top:0,left:(0,E.jsx)(a,{"aria-label":`View`,options:O,value:`board`,onChange:()=>{}}),center:(0,E.jsx)(s,{"aria-label":`Themes`,value:[`garden`],onToggle:()=>{},options:[{value:`garden`,label:`Garden`},{value:`shed`,label:`Shed`},{value:`house`,label:`House`}]}),right:(0,E.jsx)(r,{size:`sm`,variant:`secondary`,children:`Edit`})}},M={args:{top:0,left:(0,E.jsx)(a,{"aria-label":`View`,options:O,value:`board`,onChange:()=>{}}),right:(0,E.jsx)(d,{"aria-label":`Status`,options:k,value:`active`,onChange:()=>{}}),activeCount:2,onClearAll:()=>{}}},N={render:()=>(0,E.jsxs)(`div`,{className:`tenon-app-page`,style:{minHeight:`200vh`},children:[(0,E.jsx)(p,{brand:(0,E.jsx)(`strong`,{children:`Binder`}),tabs:[{to:`#p`,label:`Pipeline`,current:!0}]}),(0,E.jsx)(S,{}),(0,E.jsx)(`p`,{style:{padding:16},children:`Scroll: the filter row stays under the top bar.`})]})},P=[{value:`all`,label:`All`,count:31},{value:`garden`,label:`Garden`,count:9,colour:`var(--tenon-chart-3)`},{value:`shed`,label:`Shed`,count:14,colour:`var(--tenon-chart-5)`},{value:`house`,label:`House`,count:8,colour:`var(--tenon-chart-8)`}],F={key:`tiago@example.com`,label:`Tiago P.`,initial:`TP`,count:6},I=[{value:`lead`,label:`Leads`},{value:`client`,label:`Clients`},{value:`partner`,label:`Partners`}],L=[F,{key:`jerome@example.com`,label:`Jerome D.`,initial:`JD`,count:11},{key:`ana@example.com`,label:`Ana S.`,initial:`AS`,count:4},{key:`vasco@example.com`,label:`Vasco P.`,initial:`VP`,count:2}],R={globals:{viewport:{value:`mobile1`,isRotated:!1}}},z={render:()=>(0,E.jsx)(C,{})},B={...R,render:()=>(0,E.jsx)(C,{})},V={render:()=>(0,E.jsx)(w,{})},H={...R,render:()=>(0,E.jsx)(w,{})},U=[`Slots`,`WithCenter`,`ClearAll`,`UnderAppHeader`,`BenchStyle`,`BenchStyleNarrow`,`BinderStyle`,`BinderStyleNarrow`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <Shell />
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    top: 0,
    left: <SegmentedControl aria-label="View" options={VIEWS} value="board" onChange={() => {}} />,
    center: <ToggleGroup aria-label="Themes" value={['garden']} onToggle={() => {}} options={[{
      value: 'garden',
      label: 'Garden'
    }, {
      value: 'shed',
      label: 'Shed'
    }, {
      value: 'house',
      label: 'House'
    }]} />,
    right: <Button size="sm" variant="secondary">Edit</Button>
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    top: 0,
    left: <SegmentedControl aria-label="View" options={VIEWS} value="board" onChange={() => {}} />,
    right: <Dropdown aria-label="Status" options={STATUSES} value="active" onChange={() => {}} />,
    activeCount: 2,
    onClearAll: () => {}
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => <div className="tenon-app-page" style={{
    minHeight: '200vh'
  }}>
      <AppHeader brand={<strong>Binder</strong>} tabs={[{
      to: '#p',
      label: 'Pipeline',
      current: true
    }]} />
      <PinnedShell />
      <p style={{
      padding: 16
    }}>Scroll: the filter row stays under the top bar.</p>
    </div>
}`,...N.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => <BenchBar />
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  ...phone,
  render: () => <BenchBar />
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => <BinderBar />
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  ...phone,
  render: () => <BinderBar />
}`,...H.parameters?.docs?.source}}}})))()}W();export{z as BenchStyle,B as BenchStyleNarrow,V as BinderStyle,H as BinderStyleNarrow,M as ClearAll,A as Slots,N as UnderAppHeader,j as WithCenter,U as __namedExportsOrder,D as default};