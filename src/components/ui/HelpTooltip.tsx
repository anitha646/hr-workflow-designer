import React, { useState } from 'react'

const TIPS = [
  {
    q: 'How do I add a node to the canvas?',
    a: 'Click and drag any node type from the left sidebar and drop it anywhere on the dark canvas area.',
    tag: 'basics',
  },
  {
    q: 'How do I connect two nodes?',
    a: 'Hover over a node — a small dot (●) appears at the bottom. Click and drag from that dot to the top dot (●) of another node.',
    tag: 'basics',
  },
  {
    q: 'How do I delete a node or edge?',
    a: 'To delete a node: hover it → click the × that appears. To delete an edge: click the edge line → press the Delete key on your keyboard.',
    tag: 'basics',
  },
  {
    q: 'Why won\'t the simulation run?',
    a: 'You need: (1) exactly one Start node, (2) at least one End node, (3) all nodes connected with edges. Check the progress checklist at the bottom-left.',
    tag: 'simulation',
  },
  {
    q: 'How do I configure a node?',
    a: 'Click any node on the canvas to select it. A configuration panel opens on the right side where you can edit its properties.',
    tag: 'basics',
  },
  {
    q: 'How do I load a pre-built workflow?',
    a: 'Click the "Templates" tab in the sidebar, then click any template (Onboarding, Leave Approval, etc.) to load it instantly.',
    tag: 'templates',
  },
  {
    q: 'What is the Automated Step node?',
    a: 'It triggers system actions automatically — like sending an email or generating a document. Select an action from the dropdown in its config panel.',
    tag: 'nodes',
  },
  {
    q: 'How do I export my workflow?',
    a: 'Click the ⬇ Export button in the toolbar. It downloads a .json file you can save and share.',
    tag: 'advanced',
  },
  {
    q: 'What does the progress checklist show?',
    a: 'The checklist at the bottom-left tracks your workflow completeness in real time. Follow each step: Start → middle nodes → End → connect → simulate.',
    tag: 'basics',
  },
]

const TAGS = ['all', 'basics', 'simulation', 'nodes', 'templates', 'advanced']

export default function HelpTooltip() {
  const [open,   setOpen]   = useState(false)
  const [active, setActive] = useState<number|null>(null)
  const [filter, setFilter] = useState('all')

  const visible = filter === 'all' ? TIPS : TIPS.filter(t => t.tag === filter)

  return (
    <>
      <button className="help-btn" onClick={() => setOpen(true)} title="Help & FAQ">?</button>

      {open && (
        <div className="modal-overlay" onClick={() => setOpen(false)}>
          <div className="help-modal" onClick={e => e.stopPropagation()}>
            <div className="help-top-bar" />

            <div className="help-header">
              <div>
                <h3>❓ Help & FAQ</h3>
                <p style={{fontSize:12,color:'var(--muted)',marginTop:2}}>Click any question to expand</p>
              </div>
              <button className="icon-btn" onClick={() => setOpen(false)}>×</button>
            </div>

            {/* Tag filter */}
            <div className="help-filters">
              {TAGS.map(t => (
                <button key={t} className={`tag-btn ${filter === t ? 'tag-active' : ''}`}
                  onClick={() => setFilter(t)}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>

            <div className="help-body">
              {visible.map((tip, i) => (
                <div key={i} className={`faq-item ${active === i ? 'faq-open' : ''}`}>
                  <button className="faq-q" onClick={() => setActive(active === i ? null : i)}>
                    <span>{tip.q}</span>
                    <span className="faq-arrow">{active === i ? '▲' : '▼'}</span>
                  </button>
                  {active === i && <p className="faq-a">{tip.a}</p>}
                </div>
              ))}
            </div>

            <div className="help-footer">
              <p>💡 Tip: Use the <strong>Templates</strong> tab in the sidebar for a quick start!</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
