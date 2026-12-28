"use client";
import { motion, useReducedMotion } from "framer-motion";
export function HeroArt() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      className="hero-art"
      aria-label="Illustration of a blood donation bag and heartbeat line"
      role="img"
    >
      <svg
        viewBox="0 0 540 430"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="grid"
            width="26"
            height="26"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M26 0H0V26"
              stroke="#ad6d70"
              strokeOpacity=".18"
              strokeWidth="1"
            />
          </pattern>
          <linearGradient
            id="bag"
            x1="200"
            y1="100"
            x2="345"
            y2="340"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#fff9ee" />
            <stop offset="1" stopColor="#efd8cd" />
          </linearGradient>
          <linearGradient
            id="blood"
            x1="210"
            y1="200"
            x2="320"
            y2="305"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#c84d55" />
            <stop offset="1" stopColor="#98233c" />
          </linearGradient>
        </defs>
        <rect width="540" height="430" fill="#edd9d0" />
        <rect width="540" height="430" fill="url(#grid)" />
        <circle cx="280" cy="211" r="166" fill="#e3bcb1" fillOpacity=".58" />
        <circle
          cx="280"
          cy="211"
          r="181"
          stroke="#bc817d"
          strokeOpacity=".48"
        />
        <circle
          cx="280"
          cy="211"
          r="194"
          stroke="#bc817d"
          strokeOpacity=".28"
          strokeDasharray="3 6"
        />
        <path
          d="M0 235H101L116 235L128 214L142 267L157 179L174 235H215M335 235H375L388 215L403 257L416 235H540"
          stroke="#a32940"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M269 41V61M243 66Q243 54 254 54H287Q298 54 298 66V91H243V66Z"
          fill="#f5e5d8"
          stroke="#763e42"
          strokeWidth="2.5"
        />
        <rect
          x="255"
          y="64"
          width="31"
          height="13"
          rx="6.5"
          fill="#e3bcb1"
          stroke="#763e42"
          strokeWidth="2"
        />
        <path
          d="M217 89Q203 90 198 109L185 267Q183 302 213 315L239 324H302L329 313Q351 302 350 274L340 109Q338 91 322 89Z"
          fill="url(#bag)"
          stroke="#763e42"
          strokeWidth="3"
        />
        <path
          d="M199 192Q225 179 254 190Q291 205 338 185L345 272Q346 295 324 305L301 315H240L214 306Q190 297 192 270Z"
          fill="url(#blood)"
        />
        <path
          d="M203 193Q232 182 258 193Q294 207 337 188"
          stroke="#e58a82"
          strokeWidth="3"
        />
        <rect
          x="215"
          y="125"
          width="109"
          height="54"
          rx="7"
          fill="#fff9ed"
          stroke="#a9746b"
          strokeWidth="1.5"
        />
        <path
          d="M231 142H267M231 150H255M231 158H262"
          stroke="#9f7770"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M297 136C292 143 285 150 285 156A12 12 0 0 0 309 156C309 150 302 142 297 136Z"
          fill="#a51f38"
        />
        <path
          d="M218 202L210 273Q209 285 217 291"
          stroke="#ed9a91"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M251 324V339Q251 345 258 345H266Q273 345 273 338V324M291 324V337Q291 344 298 344H304Q311 344 311 337V321"
          fill="#f3dfce"
          stroke="#763e42"
          strokeWidth="2.5"
        />
        <path
          d="M302 344V361Q302 381 322 381H349Q369 381 369 362V345"
          stroke="#763e42"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M369 345V333"
          stroke="#a51f38"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <g
          stroke="#487b70"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M104 345Q126 324 138 293M119 327Q99 323 98 310Q115 309 124 321M128 312Q124 295 136 286Q144 300 133 307M112 336Q98 337 91 326Q105 323 117 331" />
          <path d="M422 128Q402 110 393 87M411 115Q424 104 421 92Q406 96 406 108M403 105Q387 104 381 91Q396 89 402 99" />
        </g>
        <g fill="#a32940">
          <circle cx="156" cy="111" r="3" />
          <circle cx="395" cy="294" r="3" />
        </g>
      </svg>
      <div className="art-caption">
        <span>FIG. 01</span>
        <span>THE DONOR NETWORK</span>
        <span>✳</span>
      </div>
    </motion.div>
  );
}
