import{m as e}from"./iframe-CiMwjw2c.js";import{t}from"./jsx-runtime-DduzgRRO.js";import{_ as n,a as r,g as i,h as a,i as o,m as s,n as c,p as l,u}from"./tokens-CNXTxh2v.js";import{n as d}from"./rolldown-runtime-DkW27tQK.js";function f(e){let[,t]=e.split(`.`);if(t===`inverse`)return`background.inverse`;let n=t.match(/^on-(.+)$/);return n?`background.${n[1]}`:void 0}function p(){return(0,_.jsxs)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 20 20`,"aria-hidden":`true`,children:[(0,_.jsx)(`circle`,{cx:`10`,cy:`10`,r:`8`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`}),(0,_.jsx)(`path`,{d:`M6 10.5l2.5 2.5L14 7.5`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`})]})}function m({theme:e,tokenKey:t}){let r=n.themes[e],i=r[t],a=t.split(`.`)[0],o=f(t),s={color:i,background:o?r[o]:void 0};return a===`text`?(0,_.jsx)(`span`,{className:`tk-chip tk-chip--ink`,style:s,children:`Aa`}):a===`icon`?(0,_.jsx)(`span`,{className:`tk-chip`,style:s,children:(0,_.jsx)(p,{})}):a===`stroke`?(0,_.jsx)(`span`,{className:`tk-chip tk-chip--stroke`,style:{borderColor:i}}):(0,_.jsx)(`span`,{className:`tk-chip`,style:{background:i}})}function h({theme:e,tokenKey:t}){let r=l(e,t);return(0,_.jsxs)(`div`,{className:`tk-cell`,style:i(e),children:[(0,_.jsx)(m,{theme:e,tokenKey:t}),(0,_.jsxs)(`div`,{className:`tk-cell__values`,children:[(0,_.jsx)(`span`,{className:`tk-code`,children:n.themes[e][t]}),(0,_.jsx)(`span`,{className:`tk-code`,children:r?u(r):`literal`})]})]})}var g,_,v,y,b,x,S,C;function w(){return(w=d((()=>{g=e(),r(),_=t(),v={title:`Tokens/Theme colours`,parameters:{controls:{disable:!0}}},y=Object.keys(n.themes.light).filter(e=>!/^(elevation|text-transform|font-family|font-weight|letter-spacing)\./.test(e)),b=o(y),x={background:`Fills. The status fills carry text.on-X on top; the -subtle ones are the tint a tag sits on.`,text:`Each on-X is drawn on its own background.X, and inverse on background.inverse, which is where they are read.`,icon:`Same rule as text: on-accent sits on the accent fill, inverse on the inverse fill.`,stroke:`Borders and outlines, drawn here as one.`,chart:`Ten categorical colours, one per bucket.`,status:`Timeline urgency: overdue and due soon, and the text of an urgent or soon tag.`},S={name:`Theme colours`,render:()=>(0,_.jsxs)(`div`,{className:`tk-page`,children:[(0,_.jsx)(`h1`,{className:`tenon-heading-1`,children:`Theme colours`}),(0,_.jsxs)(`p`,{children:[`Every semantic colour, `,y.length,` of them, in `,a,` side by side. Each column is painted in its own theme whatever the toolbar says. Under each value is the primitive it aliases, or literal where it carries an alpha no ramp step has. Shadows are on the Elevation page.`]}),[...b].map(([e,t])=>(0,_.jsxs)(`section`,{className:`tk-section`,children:[(0,_.jsx)(`h2`,{className:`tenon-heading-2`,children:e}),x[e]&&(0,_.jsx)(`p`,{children:x[e]}),(0,_.jsx)(`div`,{className:`tk-scroll`,children:(0,_.jsxs)(`div`,{className:`tk-table`,style:{"--tk-themes":c.length},children:[(0,_.jsx)(`span`,{className:`tk-table__head tenon-label`,children:`Token`}),c.map(e=>(0,_.jsx)(`span`,{className:`tk-table__head tenon-label`,children:e},e)),t.map(e=>(0,_.jsxs)(g.Fragment,{children:[(0,_.jsxs)(`div`,{className:`tk-table__name`,children:[(0,_.jsx)(`span`,{className:`tk-code`,children:e}),s(e)&&(0,_.jsx)(`span`,{children:s(e)})]}),c.map(t=>(0,_.jsx)(h,{theme:t,tokenKey:e},t))]},e))]})})]},e))]})},C=[`ThemeColours`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Theme colours',
  render: () => <div className="tk-page">
      <h1 className="tenon-heading-1">Theme colours</h1>
      <p>
        Every semantic colour, {keys.length} of them, in {themeNames} side by side. Each column is
        painted in its own theme whatever the toolbar says. Under each value is the primitive it aliases,
        or literal where it carries an alpha no ramp step has. Shadows are on the Elevation page.
      </p>
      {[...families].map(([family, list]) => <section key={family} className="tk-section">
          <h2 className="tenon-heading-2">{family}</h2>
          {FAMILY_NOTES[family] && <p>{FAMILY_NOTES[family]}</p>}
          <div className="tk-scroll">
            <div className="tk-table" style={{
          '--tk-themes': THEMES.length
        } as CSSProperties}>
              <span className="tk-table__head tenon-label">Token</span>
              {THEMES.map(t => <span key={t} className="tk-table__head tenon-label">{t}</span>)}
              {list.map(k => <Fragment key={k}>
                  <div className="tk-table__name">
                    <span className="tk-code">{k}</span>
                    {themeDescription(k) && <span>{themeDescription(k)}</span>}
                  </div>
                  {THEMES.map(t => <Cell key={t} theme={t} tokenKey={k} />)}
                </Fragment>)}
            </div>
          </div>
        </section>)}
    </div>
}`,...S.parameters?.docs?.source}}}})))()}w();export{S as ThemeColours,C as __namedExportsOrder,v as default};