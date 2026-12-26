// The sharp text remains selectable. Only the light behind it is displaced.
export function Embers({ children }: { children: string }) {
  return (
    <em className="fire-word">
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <filter id="heat" x="-30%" y="-60%" width="160%" height="220%">
          <feTurbulence
            baseFrequency=".068 .024"
            numOctaves="3"
            seed="4"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="8"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <span aria-hidden="true" className="fire-light" data-text={children} />
      <span aria-hidden="true" className="fire-tips">
        {[
          [5, 44, 16],
          [14, 46, 22],
          [24, 44, 14],
          [32, 42, 25],
          [42, 45, 17],
          [49, 68, 20],
          [55, 43, 16],
          [65, 43, 24],
          [73, 42, 14],
          [83, 44, 19],
          [90, 42, 13],
        ].map(([left, bottom, h], i) => (
          <svg
            key={left}
            viewBox="0 0 12 32"
            preserveAspectRatio="none"
            style={{
              left: left + "%",
              bottom: bottom + "%",
              height: h * 1.24 + "%",
              animationDelay: (i % 4) * -0.16 + "s",
            }}
          >
            <path
              fill="#ff5309"
              d="M6 32Q-1 30 3 20T3 0Q13 13 8 19L11 15Q14 25 6 32"
            />
            <path fill="#ffce52" d="M6 32Q2 29 6 22L7 15Q12 26 6 32" />
          </svg>
        ))}
      </span>
      <span className="fire-letters">{children}</span>
    </em>
  );
}
