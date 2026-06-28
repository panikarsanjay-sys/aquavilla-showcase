const ITEMS =
  'AQUATONE AQUAVILLA\u2009·\u2009KOLHAPUR, MAHARASHTRA\u2009·\u2009INDIA\'S RAREST FISH\u2009·\u2009' +
  '64.9K FOLLOWERS\u2009·\u200910M+ VIEWS\u2009·\u2009SOUTHERN MAHARASHTRA\'S LARGEST AQUARIUM\u2009·\u2009' +
  'RARE & EXOTIC SPECIES\u2009·\u2009PAN INDIA DELIVERY\u2009·\u2009'

// Duplicate for seamless loop: animation goes 0 → -50%
const CONTENT = ITEMS + ITEMS

export default function Marquee() {
  return (
    <div
      style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        overflow: 'hidden',
        backgroundColor: '#000',
        padding: '16px 0',
        userSelect: 'none',
      }}
      aria-hidden="true"
    >
      <div className="marquee-track">
        <span
          style={{
            fontFamily: 'var(--font-bebas-neue)',
            color: 'rgba(255,255,255,0.18)',
            fontSize: '0.82rem',
            letterSpacing: '0.22em',
            whiteSpace: 'nowrap',
            paddingRight: '0',
          }}
        >
          {CONTENT}
        </span>
      </div>
    </div>
  )
}
