import{t as e}from"./jsx-runtime-DduzgRRO.js";import{n as t,t as n}from"./Tag-CqIgS1nV.js";import{_ as r,a as i,c as a,d as o,f as s,g as c,i as l,l as u,n as d,o as f,u as p}from"./tokens-CNXTxh2v.js";import{n as m}from"./rolldown-runtime-DkW27tQK.js";function h({style:e,aliases:t}){let n=s(e);return(0,v.jsx)(v.Fragment,{children:w.map(([e,r])=>{let i=p(t?.[T[e]])?.replace(/^(size|weight|line-height|letter-spacing|family)\./,``);return(0,v.jsxs)(`span`,{className:`tk-code`,children:[r,` `,n[e],i?` (${i})`:``]},e)})})}function g({name:e,style:t}){let i=a(e),s=d.flatMap(t=>{let n=r.themeTypography[t]?.[e];return n?[{theme:t,override:n,aliases:a(e,t)}]:[]});return(0,v.jsxs)(`div`,{className:`tk-type`,children:[(0,v.jsxs)(`div`,{className:`tk-type__meta`,children:[(0,v.jsx)(`span`,{className:`tenon-label`,children:e}),u(e)&&(0,v.jsx)(`span`,{className:`tenon-caption tk-subtle`,children:u(e)}),(0,v.jsx)(h,{style:t,aliases:typeof i==`object`?i:void 0})]}),(0,v.jsxs)(`div`,{className:`tk-type__samples`,children:[(0,v.jsx)(`div`,{className:`tk-type__sample`,style:o(t),children:C(e)}),s.map(({theme:t,override:r,aliases:i})=>(0,v.jsxs)(`div`,{className:`tk-type__override`,style:c(t),children:[(0,v.jsx)(`div`,{children:(0,v.jsxs)(n,{tone:`accent`,children:[t,` replaces this style`]})}),(0,v.jsx)(`div`,{className:`tk-type__sample`,style:o(r),children:C(e)}),(0,v.jsx)(`div`,{className:`tk-type__meta`,children:(0,v.jsx)(h,{style:r,aliases:typeof i==`object`?i:void 0})})]},t))]})]})}function _(e,t){switch(e){case`typography.size`:return{style:{fontSize:t,lineHeight:1.2},text:`Ag`};case`typography.weight`:return{style:{fontWeight:Number(t)},text:x};case`typography.family`:return{style:{fontFamily:t},text:x};case`typography.letter-spacing`:return{style:{letterSpacing:t},text:x.toUpperCase()};case`typography.line-height`:return{style:{lineHeight:t,maxWidth:`40ch`},text:S};default:return{style:{},text:x}}}var v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=m((()=>{t(),i(),v=e(),y={title:`Tokens/Typography`,parameters:{controls:{disable:!0}}},b=Object.entries(r.shared).filter(e=>f(e[1])),x=`Tokens first, components later`,S=`A semantic tier exists so a value can change between themes while the name stays put. That is the whole job.`,C=e=>e===`text.code`?`var(--tenon-text-code-size)`:/body|caption/.test(e)?S:e===`text.stat`?`1,984`:x,w=[[`size`,`size`],[`weight`,`weight`],[`line-height`,`line height`],[`letter-spacing`,`letter spacing`],[`family`,`family`]],T={size:`fontSize`,weight:`fontWeight`,"line-height":`lineHeight`,"letter-spacing":`letterSpacing`,family:`fontFamily`},E=l(Object.keys(r.primitives).filter(e=>e.startsWith(`typography.`)),2),D={name:`Typography`,render:()=>(0,v.jsxs)(`div`,{className:`tk-page`,children:[(0,v.jsx)(`h1`,{className:`tenon-heading-1`,children:`Typography`}),(0,v.jsxs)(`p`,{children:[b.length,` text styles, each drawn with its own values whatever the toolbar says. Where a theme replaces a style, its version sits underneath on a panel in that theme. The brackets name the primitive each part aliases.`]}),(0,v.jsxs)(`section`,{className:`tk-section`,children:[(0,v.jsx)(`h2`,{className:`tenon-heading-2`,children:`Text styles`}),b.map(([e,t])=>(0,v.jsx)(g,{name:e,style:t},e))]}),[...E].map(([e,t])=>(0,v.jsxs)(`section`,{className:`tk-section`,children:[(0,v.jsx)(`h2`,{className:`tenon-heading-3`,children:e.replace(/^typography\./,``)}),(0,v.jsx)(`div`,{className:`tk-scale`,children:t.map(t=>{let n=r.primitives[t],i=_(e,n);return(0,v.jsxs)(`div`,{className:`tk-scale__row`,children:[(0,v.jsx)(`span`,{className:`tk-code`,children:t.replace(/^typography\./,``)}),(0,v.jsx)(`span`,{className:`tk-code tk-subtle`,children:e===`typography.family`?``:n}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`div`,{style:i.style,children:i.text}),e===`typography.family`&&(0,v.jsx)(`span`,{className:`tk-code tk-subtle`,children:n})]})]},t)})})]},e))]})},O=[`Typography`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Typography',
  render: () => <div className="tk-page">
      <h1 className="tenon-heading-1">Typography</h1>
      <p>
        {styles.length} text styles, each drawn with its own values whatever the toolbar says. Where a
        theme replaces a style, its version sits underneath on a panel in that theme.
        The brackets name the primitive each part aliases.
      </p>
      <section className="tk-section">
        <h2 className="tenon-heading-2">Text styles</h2>
        {styles.map(([name, style]) => <TextStyleRow key={name} name={name} style={style} />)}
      </section>
      {[...scale].map(([group, keys]) => <section key={group} className="tk-section">
          <h2 className="tenon-heading-3">{group.replace(/^typography\\./, '')}</h2>
          <div className="tk-scale">
            {keys.map(k => {
          const value = tokens.primitives[k];
          const sample = scaleSample(group, value);
          return <div key={k} className="tk-scale__row">
                  <span className="tk-code">{k.replace(/^typography\\./, '')}</span>
                  <span className="tk-code tk-subtle">{group === 'typography.family' ? '' : value}</span>
                  <div>
                    <div style={sample.style}>{sample.text}</div>
                    {group === 'typography.family' && <span className="tk-code tk-subtle">{value}</span>}
                  </div>
                </div>;
        })}
          </div>
        </section>)}
    </div>
}`,...D.parameters?.docs?.source}}}})))()}k();export{D as Typography,O as __namedExportsOrder,y as default};