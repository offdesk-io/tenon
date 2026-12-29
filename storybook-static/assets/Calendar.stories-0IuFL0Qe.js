import{m as e}from"./iframe-CiMwjw2c.js";import{t}from"./jsx-runtime-DduzgRRO.js";import{n,t as r}from"./utils-B_Pxm0Km.js";import{n as i,t as a}from"./Calendar-B71fnfPU.js";import{n as o}from"./rolldown-runtime-DkW27tQK.js";function s({empty:e=!1,open:t=!1,className:n,type:i=`button`,...a}){return(0,c.jsx)(`button`,{type:i,"aria-expanded":t,className:r(`tenon-date-button`,e&&`tenon-date-button--empty`,n),...a})}var c;function l(){return(l=o((()=>{n(),c=t(),s.__docgenInfo={description:``,methods:[],displayName:`DateButton`,props:{empty:{required:!1,tsType:{name:`boolean`},description:`Greys the text, for "Any time" or "No date".`,defaultValue:{value:`false`,computed:!1}},open:{required:!1,tsType:{name:`boolean`},description:`Whether the Calendar it opens is showing.`,defaultValue:{value:`false`,computed:!1}},type:{defaultValue:{value:`'button'`,computed:!1},required:!1}},composes:[`ButtonHTMLAttributes`]}})))()}var u,d,f,p,m,h;function g(){return(g=o((()=>{u=e(),i(),l(),d=t(),f={title:`Components/Calendar`,component:a,tags:[`autodocs`],args:{value:``,onChange:()=>{}}},p={render:()=>{let[e,t]=(0,u.useState)(`2026-10-14`);return(0,d.jsx)(`div`,{style:{width:260},children:(0,d.jsx)(a,{value:e,onChange:t,today:`2026-10-01`})})}},m={render:()=>{let[e,t]=(0,u.useState)(``),[n,r]=(0,u.useState)(!1);return(0,d.jsxs)(`div`,{style:{width:260,display:`grid`,gap:8},children:[(0,d.jsx)(s,{empty:!e,open:n,onClick:()=>r(!n),children:e||`No date`}),n&&(0,d.jsx)(a,{value:e,onChange:e=>{t(e),r(!1)}})]})}},h=[`Plain`,`OpenedFromAField`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [v, setV] = useState('2026-10-14');
    return <div style={{
      width: 260
    }}><Calendar value={v} onChange={setV} today="2026-10-01" /></div>;
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [v, setV] = useState('');
    const [open, setOpen] = useState(false);
    return <div style={{
      width: 260,
      display: 'grid',
      gap: 8
    }}>
        <DateButton empty={!v} open={open} onClick={() => setOpen(!open)}>{v || 'No date'}</DateButton>
        {open && <Calendar value={v} onChange={d => {
        setV(d);
        setOpen(false);
      }} />}
      </div>;
  }
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as OpenedFromAField,p as Plain,h as __namedExportsOrder,f as default};