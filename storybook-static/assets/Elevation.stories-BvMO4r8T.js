import{t as e}from"./jsx-runtime-DduzgRRO.js";import{n as t,t as n}from"./Card-BSK1wfe2.js";import{_ as r,a as i,g as a,h as o,n as s,r as c}from"./tokens-CNXTxh2v.js";import{n as l}from"./rolldown-runtime-DkW27tQK.js";var u,d,f,p,m;function h(){return(h=l((()=>{t(),i(),u=e(),d={title:`Tokens/Elevation`,parameters:{controls:{disable:!0}}},f=Object.keys(r.themes.light).filter(e=>e.startsWith(`elevation.`)),p={name:`Elevation`,render:()=>(0,u.jsxs)(`div`,{className:`tk-page`,children:[(0,u.jsx)(`h1`,{className:`tenon-heading-1`,children:`Elevation`}),(0,u.jsxs)(`p`,{children:[f.length,` shadows, each on a Card in `,o,`. Each panel is painted in its own theme whatever the toolbar says, because a shadow is a theme token and changes with the theme.`]}),f.map(e=>(0,u.jsxs)(`section`,{className:`tk-section`,children:[(0,u.jsx)(`h2`,{className:`tenon-heading-2`,children:e}),(0,u.jsx)(`div`,{className:`tk-scroll`,children:(0,u.jsx)(`div`,{className:`tk-elev`,style:{"--tk-themes":s.length},children:s.map(t=>(0,u.jsxs)(`div`,{className:`tk-elev__panel`,style:a(t,!0),children:[(0,u.jsx)(`span`,{className:`tenon-label`,children:t}),(0,u.jsx)(n,{elevation:`raised`,style:{boxShadow:`var(${c(e)})`},title:e.replace(/^elevation\./,``),summary:`A card with this shadow on the theme's page background.`}),(0,u.jsx)(`span`,{className:`tk-code`,children:r.themes[t][e]})]},t))})})]},e))]})},m=[`Elevation`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Elevation',
  render: () => <div className="tk-page">
      <h1 className="tenon-heading-1">Elevation</h1>
      <p>
        {elevations.length} shadows, each on a Card in {themeNames}. Each panel is painted in its own
        theme whatever the toolbar says, because a shadow is a theme token and changes with the theme.
      </p>
      {elevations.map(k => <section key={k} className="tk-section">
          <h2 className="tenon-heading-2">{k}</h2>
          <div className="tk-scroll">
            <div className="tk-elev" style={{
          '--tk-themes': THEMES.length
        } as CSSProperties}>
              {THEMES.map(t => <div key={t} className="tk-elev__panel" style={themeScope(t, true)}>
                  <span className="tenon-label">{t}</span>
                  <Card elevation="raised" style={{
              boxShadow: \`var(\${cssName(k)})\`
            }} title={k.replace(/^elevation\\./, '')} summary="A card with this shadow on the theme's page background." />
                  <span className="tk-code">{tokens.themes[t][k]}</span>
                </div>)}
            </div>
          </div>
        </section>)}
    </div>
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Elevation,m as __namedExportsOrder,d as default};