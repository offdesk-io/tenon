import{t as e}from"./jsx-runtime-DduzgRRO.js";import{_ as t,a as n,c as r,g as i,i as a,l as o,n as s,s as c}from"./tokens-CNXTxh2v.js";import{n as l}from"./rolldown-runtime-DkW27tQK.js";function u({group:e,keys:n}){let{factor:r,note:i}=_[e]??{factor:1,note:`Drawn at full size.`},a=[...n].sort((e,n)=>c(t.primitives[e])-c(t.primitives[n]));return(0,d.jsxs)(`section`,{className:`tk-section`,children:[(0,d.jsx)(`h2`,{className:`tenon-heading-2`,children:e}),(0,d.jsx)(`p`,{children:i}),(0,d.jsx)(`div`,{className:`tk-scale`,children:a.map(e=>{let n=t.primitives[e],i=c(n);return(0,d.jsxs)(`div`,{className:`tk-scale__row`,children:[(0,d.jsx)(`span`,{className:`tk-code`,children:e}),(0,d.jsx)(`span`,{className:`tk-code tk-subtle`,children:n}),i>g?(0,d.jsx)(`span`,{className:`tenon-caption tk-subtle`,children:`Too wide to draw. It rounds anything fully.`}):(0,d.jsx)(`div`,{className:i===0?`tk-bar tk-bar--zero`:`tk-bar`,style:{width:i*r}})]},e)})})]})}var d,f,p,m,h,g,_,v,y;function b(){return(b=l((()=>{n(),d=e(),f={title:`Tokens/Dimensions`,parameters:{controls:{disable:!0}}},p=a(Object.keys(t.primitives).filter(e=>!/^(color|typography)\./.test(e))),m=Object.keys(t.shared).filter(e=>e.startsWith(`radius.`)),h=s.filter(e=>Object.keys(t.themeRadius?.[e]??{}).length),g=2e3,_={breakpoint:{factor:.25,note:`Drawn at a quarter of their width, so the widest fits.`}},v={name:`Dimensions`,render:()=>(0,d.jsxs)(`div`,{className:`tk-page`,children:[(0,d.jsx)(`h1`,{className:`tenon-heading-1`,children:`Dimensions`}),(0,d.jsx)(`p`,{children:`One scale for spacing, border width, icon size and anything else measured in pixels, the same in every theme. Radius names picks off it, and the breakpoints sit beside it. A theme may replace a radius with another pick, and where one does, its shape sits underneath on a panel in that theme.`}),p.has(`dimension`)&&(0,d.jsx)(u,{group:`dimension`,keys:p.get(`dimension`)}),(0,d.jsxs)(`section`,{className:`tk-section`,children:[(0,d.jsx)(`h2`,{className:`tenon-heading-2`,children:`radius`}),o(`radius`)&&(0,d.jsx)(`p`,{children:o(`radius`)}),(0,d.jsx)(`div`,{className:`tk-radii`,children:m.map(e=>{let n=r(e);return(0,d.jsxs)(`div`,{className:`tk-radius`,children:[(0,d.jsx)(`div`,{className:`tk-radius__shape`,style:{borderRadius:t.shared[e]}}),(0,d.jsx)(`span`,{className:`tk-code`,children:e}),(0,d.jsxs)(`span`,{className:`tk-code tk-subtle`,children:[t.shared[e],typeof n==`string`?` (${n})`:``]}),h.filter(n=>t.themeRadius[n]?.[e]).map(n=>{let a=r(e,n);return(0,d.jsxs)(`div`,{className:`tk-radius tk-radius--theme`,style:i(n),children:[(0,d.jsx)(`div`,{className:`tk-radius__shape`,style:{borderRadius:t.themeRadius[n][e]}}),(0,d.jsx)(`span`,{className:`tk-code`,children:n}),(0,d.jsxs)(`span`,{className:`tk-code tk-subtle`,children:[t.themeRadius[n][e],typeof a==`string`?` (${a})`:``]})]},n)})]},e)})})]}),[...p].filter(([e])=>e!==`dimension`).map(([e,t])=>(0,d.jsx)(u,{group:e,keys:t},e))]})},y=[`Dimensions`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Dimensions',
  render: () => <div className="tk-page">
      <h1 className="tenon-heading-1">Dimensions</h1>
      <p>
        One scale for spacing, border width, icon size and anything else measured in pixels, the same in every
        theme. Radius names picks off it, and the breakpoints sit beside it. A theme may replace a radius
        with another pick, and where one does, its shape sits underneath on a panel in that theme.
      </p>
      {groups.has('dimension') && <Bars group="dimension" keys={groups.get('dimension')!} />}
      <section className="tk-section">
        <h2 className="tenon-heading-2">radius</h2>
        {sharedDescription('radius') && <p>{sharedDescription('radius')}</p>}
        <div className="tk-radii">
          {radii.map(k => {
          const alias = sharedAlias(k);
          return <div key={k} className="tk-radius">
                <div className="tk-radius__shape" style={{
              borderRadius: tokens.shared[k] as string
            }} />
                <span className="tk-code">{k}</span>
                <span className="tk-code tk-subtle">
                  {tokens.shared[k] as string}{typeof alias === 'string' ? \` (\${alias})\` : ''}
                </span>
                {radiusThemes.filter(t => tokens.themeRadius[t]?.[k]).map(t => {
              const themeAlias = sharedAlias(k, t);
              return <div key={t} className="tk-radius tk-radius--theme" style={themeScope(t)}>
                      <div className="tk-radius__shape" style={{
                  borderRadius: tokens.themeRadius[t]![k]
                }} />
                      <span className="tk-code">{t}</span>
                      <span className="tk-code tk-subtle">
                        {tokens.themeRadius[t]![k]}{typeof themeAlias === 'string' ? \` (\${themeAlias})\` : ''}
                      </span>
                    </div>;
            })}
              </div>;
        })}
        </div>
      </section>
      {[...groups].filter(([g]) => g !== 'dimension').map(([g, keys]) => <Bars key={g} group={g} keys={keys} />)}
    </div>
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Dimensions,y as __namedExportsOrder,f as default};