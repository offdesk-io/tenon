import{m as e}from"./iframe-CiMwjw2c.js";import{t}from"./jsx-runtime-DduzgRRO.js";import{r as n,t as r}from"./Button-CLgabVzY.js";import{n as i,t as a}from"./Input-Bn6zRDxO.js";import{n as o,t as s}from"./AppHeader-DO1WJDYK.js";import{n as c}from"./rolldown-runtime-DkW27tQK.js";function l(){let[e,t]=(0,u.useState)(`/pipeline`);return(0,d.jsx)(s,{brand:p,tabs:[{to:`/`,label:`Home`,end:!0},{to:`/pipeline`,label:`Pipeline`},{to:`/list`,label:`List`}],renderLink:({tab:n,className:r,children:i})=>(0,d.jsx)(`a`,{href:n.to,className:r,"aria-current":e===n.to?`page`:void 0,onClick:e=>{e.preventDefault(),t(n.to)},children:i}),actions:m,signOut:!0})}var u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=c((()=>{u=e(),o(),n(),i(),d=t(),f={title:`Components/AppHeader`,component:s,tags:[`autodocs`],args:{},parameters:{layout:`fullscreen`,docs:{description:{component:"Sticky along the top: the brand and the view tabs on the left, search and actions on the right. 53px tall at desktop width whatever the slots hold, with each one centred. Below 768px the search takes a row of its own. The tabs are plain links unless `renderLink` draws them, which is how a router app plugs its own link in. `signOut` draws the same Sign out at the far right in every app. Put `tenon-app-page` on <body> for the recessed page surface under the bar."}}}},p=(0,d.jsx)(`a`,{href:`#`,className:`tn-identity`,children:`Binder`}),m=(0,d.jsx)(r,{size:`sm`,variant:`secondary`,children:`New`}),h={args:{brand:p,tabs:[{to:`#home`,label:`Home`,current:!0},{to:`#pipeline`,label:`Pipeline`},{to:`#list`,label:`List`}],search:(0,d.jsx)(a,{size:`sm`,type:`search`,placeholder:`Find an organisation`,"aria-label":`Find`}),actions:m,signOut:!0}},g={render:()=>(0,d.jsx)(l,{})},_={args:{brand:p,search:(0,d.jsx)(`input`,{type:`search`,placeholder:`Search`,"aria-label":`Search`,style:{height:`33.6px`,boxSizing:`border-box`,width:`100%`}}),actions:m,signOut:!0}},v={args:{brand:p,actions:m,signOut:!0}},y={args:{brand:p,signOut:{action:`/logout`}}},b={render:()=>(0,d.jsx)(`div`,{className:`tenon-app-page`,style:{minHeight:`60vh`},children:(0,d.jsx)(s,{brand:p,tabs:[{to:`#home`,label:`Home`,current:!0},{to:`#pipeline`,label:`Pipeline`}],actions:m,signOut:!0})})},x={args:{tabs:[{to:`#home`,label:`Home`,current:!0},{to:`#pipeline`,label:`Pipeline`}],actions:m}},S=[`PlainLinks`,`WithRenderLink`,`TallSearch`,`BrandAndActionsOnly`,`SignOutOnly`,`OnTheAppPage`,`Framed`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    brand,
    tabs: [{
      to: '#home',
      label: 'Home',
      current: true
    }, {
      to: '#pipeline',
      label: 'Pipeline'
    }, {
      to: '#list',
      label: 'List'
    }],
    search: <Input size="sm" type="search" placeholder="Find an organisation" aria-label="Find" />,
    actions,
    signOut: true
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <RoutedHeader />
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    brand,
    search: <input type="search" placeholder="Search" aria-label="Search" style={{
      height: '33.6px',
      boxSizing: 'border-box',
      width: '100%'
    }} />,
    actions,
    signOut: true
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    brand,
    actions,
    signOut: true
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    brand,
    signOut: {
      action: '/logout'
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <div className="tenon-app-page" style={{
    minHeight: '60vh'
  }}>
      <AppHeader brand={brand} tabs={[{
      to: '#home',
      label: 'Home',
      current: true
    }, {
      to: '#pipeline',
      label: 'Pipeline'
    }]} actions={actions} signOut />
    </div>
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [{
      to: '#home',
      label: 'Home',
      current: true
    }, {
      to: '#pipeline',
      label: 'Pipeline'
    }],
    actions
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{v as BrandAndActionsOnly,x as Framed,b as OnTheAppPage,h as PlainLinks,y as SignOutOnly,_ as TallSearch,g as WithRenderLink,S as __namedExportsOrder,f as default};