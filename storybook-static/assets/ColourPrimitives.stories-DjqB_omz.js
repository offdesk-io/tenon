import{t as e}from"./jsx-runtime-DduzgRRO.js";import{_ as t,a as n,i as r}from"./tokens-CNXTxh2v.js";import{n as i}from"./rolldown-runtime-DkW27tQK.js";function a({path:e,label:n}){let r=t.primitives[e];return(0,o.jsxs)(`div`,{className:`tk-swatch`,title:e,children:[(0,o.jsx)(`div`,{className:`tk-swatch__chip`,style:{background:r}}),(0,o.jsx)(`span`,{className:`tk-code`,children:n}),(0,o.jsx)(`span`,{className:`tk-code tk-subtle`,children:r})]})}var o,s,c,l,u,d,f;function p(){return(p=i((()=>{n(),o=e(),s={title:`Tokens/Colour primitives`,parameters:{controls:{disable:!0}}},c=Object.keys(t.primitives).filter(e=>e.startsWith(`color.`)),l=r(c,2),u=Math.max(...[...l.values()].map(e=>e.length)),d={name:`Colour primitives`,render:()=>(0,o.jsxs)(`div`,{className:`tk-page`,children:[(0,o.jsx)(`h1`,{className:`tenon-heading-1`,children:`Colour primitives`}),(0,o.jsxs)(`p`,{children:[c.length,` colours: every ramp, one row per hue, and the base colours that sit outside them. Nothing but the semantic tokens should read these. From `,t.$built,`.`]}),(0,o.jsx)(`div`,{className:`tk-scroll`,children:[...l].map(([e,t])=>(0,o.jsxs)(`div`,{className:`tk-ramp`,style:{"--tk-steps":u},children:[(0,o.jsx)(`span`,{className:`tenon-label tk-ramp__name`,children:e.replace(/^color\./,``)}),t.map(e=>(0,o.jsx)(a,{path:e,label:e.split(`.`).pop()},e))]},e))})]})},f=[`ColourPrimitives`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Colour primitives',
  render: () => <div className="tk-page">
      <h1 className="tenon-heading-1">Colour primitives</h1>
      <p>
        {colours.length} colours: every ramp, one row per hue, and the base colours that sit outside them.
        Nothing but the semantic tokens should read these. From {tokens.$built}.
      </p>
      <div className="tk-scroll">
        {[...hues].map(([group, keys]) => <div key={group} className="tk-ramp" style={{
        '--tk-steps': steps
      } as CSSProperties}>
            <span className="tenon-label tk-ramp__name">{group.replace(/^color\\./, '')}</span>
            {keys.map(k => <Swatch key={k} path={k} label={k.split('.').pop()!} />)}
          </div>)}
      </div>
    </div>
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as ColourPrimitives,f as __namedExportsOrder,s as default};