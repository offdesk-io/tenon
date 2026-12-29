import{t as e}from"./jsx-runtime-DduzgRRO.js";import{i as t,t as n}from"./Column-CN1NRprX.js";import{n as r,t as i}from"./Pill-CXFIqRg3.js";import{r as a,t as o}from"./ListView-Cf1uYKZ9.js";import{n as s}from"./rolldown-runtime-DkW27tQK.js";var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=s((()=>{t(),a(),r(),c=e(),l={title:`Views/ListView`,parameters:{layout:`padded`,docs:{description:{component:`A divided list for an app screen: rows with a rule between them, under group headings with a count. It draws no panel, so it sits in a Column, a Drawer or on the page.`}}}},u=[{id:`l1`,tool:`Hedge trimmer`,state:`out`,month:`2026-11`,note:`Out for 3 days`,days:3},{id:`l2`,tool:`Wallpaper steamer`,state:`due`,month:`2026-11`,note:`Due back Friday`,days:6},{id:`l3`,tool:`Tile cutter`,state:`back`,month:`2026-10`,note:`Returned clean`,days:2},{id:`l4`,tool:`Pressure washer`,state:`out`,month:`2026-11`,note:`Out for 1 day`,days:1},{id:`l5`,tool:`Ladder, 3 m`,state:`back`,month:`2026-09`,note:`Returned with a scuff`,days:4},{id:`l6`,tool:`Carpet cleaner`,state:`due`,month:`2026-11`,note:`Due back today`,days:7}],d={out:{label:`Out`,tone:`accent`},due:{label:`Due`,tone:`warning`},back:`Back`},f={items:u,getKey:e=>e.id,getTitle:e=>e.tool,getMeta:e=>e.note,getStatus:e=>d[e.state]},p={name:`Grouped by status, in a set order`,render:()=>(0,c.jsx)(`div`,{style:{maxWidth:560},children:(0,c.jsx)(o,{...f,groupBy:e=>e.state,groups:[{key:`due`,label:`Due back`,description:`Chase these first.`},{key:`out`,label:`Out`},{key:`back`,label:`Back on the shelf`},{key:`lost`,label:`Lost`}],showEmptyGroups:!0,emptyGroup:`Nothing lost.`,sort:(e,t)=>t.days-e.days,onOpen:()=>{}})})},m=new Intl.DateTimeFormat(`en-GB`,{month:`long`,year:`numeric`}),h={name:`Grouped by month, own row, in a Column`,render:()=>{let e=[...new Set(u.map(e=>e.month))].sort().reverse();return(0,c.jsx)(`div`,{style:{maxWidth:420},children:(0,c.jsx)(n,{title:`Loans`,titleAs:`h3`,layout:`prose`,count:u.length,children:(0,c.jsx)(o,{...f,groupTitleAs:`h4`,groupBy:e=>e.month,groups:e.map(e=>({key:e,label:m.format(new Date(`${e}-01T12:00`))})),renderRow:e=>(0,c.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,gap:12},children:[(0,c.jsx)(`span`,{children:e.tool}),(0,c.jsxs)(i,{children:[e.days,` `,e.days===1?`day`:`days`]})]})})})})}},g={name:`One list, no headings`,render:()=>(0,c.jsx)(`div`,{style:{maxWidth:560},children:(0,c.jsx)(o,{...f,sort:(e,t)=>e.tool.localeCompare(t.tool)})})},_={render:()=>(0,c.jsx)(o,{items:[],getKey:e=>e.id,empty:`No loans yet.`})},v=[`ByStatus`,`ByMonth`,`Ungrouped`,`Empty`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Grouped by status, in a set order',
  render: () => <div style={{
    maxWidth: 560
  }}>
      <ListView {...row} groupBy={l => l.state} groups={[{
      key: 'due',
      label: 'Due back',
      description: 'Chase these first.'
    }, {
      key: 'out',
      label: 'Out'
    }, {
      key: 'back',
      label: 'Back on the shelf'
    }, {
      key: 'lost',
      label: 'Lost'
    }]} showEmptyGroups emptyGroup="Nothing lost." sort={(a, b) => b.days - a.days} onOpen={() => {}} />
    </div>
}`,...p.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Grouped by month, own row, in a Column',
  render: () => {
    const months = [...new Set(LOANS.map(l => l.month))].sort().reverse();
    return <div style={{
      maxWidth: 420
    }}>
        <Column title="Loans" titleAs="h3" layout="prose" count={LOANS.length}>
          <ListView {...row} groupTitleAs="h4" groupBy={l => l.month} groups={months.map(m => ({
          key: m,
          label: MONTH.format(new Date(\`\${m}-01T12:00\`))
        }))} renderRow={l => <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 12
        }}>
                <span>{l.tool}</span>
                <Pill>{l.days} {l.days === 1 ? 'day' : 'days'}</Pill>
              </div>} />
        </Column>
      </div>;
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'One list, no headings',
  render: () => <div style={{
    maxWidth: 560
  }}><ListView {...row} sort={(a, b) => a.tool.localeCompare(b.tool)} /></div>
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <ListView items={[] as Loan[]} getKey={l => l.id} empty="No loans yet." />
}`,..._.parameters?.docs?.source}}}})))()}y();export{h as ByMonth,p as ByStatus,_ as Empty,g as Ungrouped,v as __namedExportsOrder,l as default};