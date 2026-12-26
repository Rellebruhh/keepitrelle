import Image from "next/image";

export function DarksignBackdrop({ interior = false }: { interior?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={interior ? "landscape interior" : "landscape"}
    >
      <Image
        src="/images/ashfall.webp"
        alt=""
        fill
        unoptimized
        priority={!interior}
      />
      {!interior &&
        Array.from({ length: 28 }, (_, i) => (
          <i
            key={i}
            className="ember-mote absolute rounded-full bg-orange-300"
            style={{
              left: ((i * 37) % 99) + "%",
              bottom: 5 + ((i * 11) % 42) + "%",
              width: 1 + (i % 3),
              height: 2 + (i % 4),
              animationDelay: (i % 8) * 0.21 + "s",
            }}
          />
        ))}
    </div>
  );
}
