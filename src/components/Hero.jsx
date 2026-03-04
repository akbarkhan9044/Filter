function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white overflow-hidden">
      {/* Animated SVG background */}
      <svg
        className="absolute inset-0 w-full h-full opacity-20"
        viewBox="0 0 800 400"
        preserveAspectRatio="none"
      >
        {/* Floating circles */}
        <circle cx="100" cy="200" r="60" fill="white">
          <animate attributeName="cy" values="200;150;200" dur="4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.3;0.6;0.3" dur="4s" repeatCount="indefinite" />
        </circle>
        <circle cx="650" cy="100" r="40" fill="white">
          <animate attributeName="cy" values="100;160;100" dur="5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.2;0.5;0.2" dur="5s" repeatCount="indefinite" />
        </circle>
        <circle cx="400" cy="300" r="80" fill="white">
          <animate attributeName="cy" values="300;240;300" dur="6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.1;0.4;0.1" dur="6s" repeatCount="indefinite" />
        </circle>
        <circle cx="750" cy="350" r="30" fill="white">
          <animate attributeName="cy" values="350;300;350" dur="3.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.2;0.5;0.2" dur="3.5s" repeatCount="indefinite" />
        </circle>

        {/* Animated wave paths */}
        <path fill="white" opacity="0.1">
          <animate
            attributeName="d"
            values="M0,320 C200,280 400,360 800,300 L800,400 L0,400 Z;
                    M0,300 C200,360 400,280 800,320 L800,400 L0,400 Z;
                    M0,320 C200,280 400,360 800,300 L800,400 L0,400 Z"
            dur="8s"
            repeatCount="indefinite"
          />
        </path>
        <path fill="white" opacity="0.08">
          <animate
            attributeName="d"
            values="M0,350 C150,310 450,380 800,340 L800,400 L0,400 Z;
                    M0,330 C150,380 450,310 800,360 L800,400 L0,400 Z;
                    M0,350 C150,310 450,380 800,340 L800,400 L0,400 Z"
            dur="10s"
            repeatCount="indefinite"
          />
        </path>
      </svg>

      {/* Animated shopping bag SVG icon */}
      <div className="relative z-10 flex flex-col items-center justify-center py-20 px-4">
        <svg
          className="w-20 h-20 mb-6 animate-[bounce_2s_ease-in-out_infinite]"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="10" y="24" width="44" height="34" rx="4" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="2">
            <animate attributeName="fill-opacity" values="0.2;0.35;0.2" dur="3s" repeatCount="indefinite" />
          </rect>
          <path d="M22 24V18C22 12.477 26.477 8 32 8C37.523 8 42 12.477 42 18V24" stroke="white" strokeWidth="2" strokeLinecap="round">
            <animate attributeName="stroke-dasharray" values="0,100;60,100" dur="1.5s" fill="freeze" />
          </path>
          <circle cx="26" cy="36" r="2" fill="white">
            <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" begin="0.5s" />
          </circle>
          <circle cx="38" cy="36" r="2" fill="white">
            <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" begin="1s" />
          </circle>
          <circle cx="32" cy="44" r="2" fill="white">
            <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" begin="1.5s" />
          </circle>
        </svg>

        <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-4 animate-[fadeInUp_0.8s_ease]">
          Discover Amazing Products
        </h1>
        <p className="text-lg md:text-xl text-white/80 text-center max-w-2xl animate-[fadeInUp_0.8s_ease_0.2s_both]">
          Browse our curated collection of top-rated items at unbeatable prices
        </p>

        {/* Scroll indicator */}
        <svg
          className="w-6 h-10 mt-10 animate-[fadeIn_1s_ease_0.6s_both]"
          viewBox="0 0 24 40"
          fill="none"
        >
          <rect x="1" y="1" width="22" height="38" rx="11" stroke="white" strokeOpacity="0.5" strokeWidth="2" />
          <circle cx="12" cy="12" r="3" fill="white">
            <animate attributeName="cy" values="12;26;12" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>
    </div>
  )
}

export default Hero
