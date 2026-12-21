// A light SVG stand-in while the WebGL bundle loads or when WebGL is disabled.
export default function Orbit() {
  return (
    <svg className="backup" viewBox="0 0 600 600">
      <defs>
        <linearGradient id="satin" x1="0" y1="0" x2="0.9" y2="1">
          <stop stopColor="#345cf3" />
          <stop offset=".21" stopColor="#c2dfff" />
          <stop offset=".42" stopColor="#527ffd" />
          <stop offset=".6" stopColor="#183bd7" />
          <stop offset=".82" stopColor="#88abff" />
          <stop offset="1" stopColor="#5164eb" />
        </linearGradient>
        <radialGradient id="bead" cx=".32" cy=".22" r=".78">
          <stop stopColor="#fff" />
          <stop offset=".4" stopColor="#86aaff" />
          <stop offset=".9" stopColor="#2654ed" />
          <stop offset="1" stopColor="#658eff" />
        </radialGradient>
      </defs>
      <g stroke="url(#satin)" fill="none">
        <path
          strokeWidth="54"
          d="M115 347 C59 92 273 180 391 109 S596 179 488 319 S482 578 256 492 S88 412 115 347Z"
        />
        <ellipse cx="300" cy="300" rx="254" ry="142" transform="rotate(-33 300 300)" strokeWidth="30" />
      </g>
      <g fill="url(#bead)">
        <circle cx="101" cy="135" r="15" />
        <circle cx="525" cy="424" r="20" />
        <circle cx="178" cy="520" r="9" />
      </g>
    </svg>
  )
}
