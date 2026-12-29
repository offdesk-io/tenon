import{m as e}from"./iframe-CiMwjw2c.js";import{t}from"./jsx-runtime-DduzgRRO.js";import{r as n,t as r}from"./Button-CLgabVzY.js";import{n as i,t as a}from"./Dropdown-DHZAjxlH.js";import{i as o,n as s,r as c,t as l}from"./FilterSearch-DHe3S1Dd.js";import{n as u}from"./rolldown-runtime-DkW27tQK.js";function d({start:e=``}){let[t,n]=(0,p.useState)(e);return(0,m.jsx)(l,{"aria-label":`Search tasks`,placeholder:`Search tasks…`,value:t,onChange:n})}function f(){let[e,t]=(0,p.useState)(``),[n,i]=(0,p.useState)(``);return(0,m.jsx)(c,{"aria-label":`Filter organisations`,top:0,search:(0,m.jsx)(l,{"aria-label":`Filter organisations`,placeholder:`Filter organisations…`,value:e,onChange:t}),right:(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(a,{"aria-label":`Status`,value:n,onChange:i,options:[{value:``,label:`Any status`},{value:`active`,label:`Active`}]}),(0,m.jsx)(r,{size:`sm`,variant:`secondary`,children:`+ Add organisation`})]}),activeCount:+!!e+ +!!n,onClearAll:()=>{t(``),i(``)}})}var p,m,h,g,_,v,y,b;function x(){return(x=u((()=>{p=e(),n(),i(),o(),s(),m=t(),h={title:`Components/FilterBar/FilterSearch`,component:l,tags:[`autodocs`],args:{"aria-label":`Search tasks`,value:``,onChange:()=>{}},parameters:{docs:{description:{component:`The search box for FilterBar's right end: a small Input with a magnifier. Below 640px it folds to the magnifier; tapping it opens the field with Cancel beside it, and Cancel or Escape empties and folds it again. While it holds a search the folded button wears the accent edge and says what it is searching for. No hooks: the fold is an attribute the buttons set.`}}}},g={render:()=>(0,m.jsx)(d,{})},_={render:()=>(0,m.jsx)(d,{start:`shed`})},v={render:()=>(0,m.jsx)(`div`,{style:{width:360},children:(0,m.jsx)(d,{start:`shed`})}),globals:{viewport:{value:`mobile1`}},parameters:{docs:{description:{story:`The fold follows the window, not the box: open this story on its own and narrow the window below 640px.`}}}},y={parameters:{layout:`fullscreen`},render:()=>(0,m.jsx)(f,{})},b=[`Field`,`Searching`,`Narrow`,`InTheRightSlot`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <Live />
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <Live start="shed" />
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    width: 360
  }}><Live start="shed" /></div>,
  globals: {
    viewport: {
      value: 'mobile1'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'The fold follows the window, not the box: open this story on its own and narrow the window below 640px.'
      }
    }
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <RightSlot />
}`,...y.parameters?.docs?.source}}}})))()}x();export{g as Field,y as InTheRightSlot,v as Narrow,_ as Searching,b as __namedExportsOrder,h as default};