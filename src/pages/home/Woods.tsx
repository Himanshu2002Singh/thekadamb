import { Reveal } from "../../components/Reveal";

const WOODS = [
  {
    name: "Sheesham",
    text: "Indian rosewood. Dense, durable, with dramatic dark streaks.",
    grain: "linear-gradient(135deg,#5a3520,#8a5632 60%,#6b3f24)",
  },
  { name: "Mango", text: "Sustainable and warm-toned with a soft, even grain.", grain: "linear-gradient(135deg,#a8783f,#c99a5c 60%,#a06d38)" },
  { name: "Teak", text: "Naturally oily, weather-resistant and golden with age.", grain: "linear-gradient(135deg,#8c5a2b,#b07a3e 60%,#7d4f25)" },
  { name: "Walnut", text: "Deep chocolate tones for statement pieces.", grain: "linear-gradient(135deg,#3a2416,#5c3a24 60%,#2f1d12)" },
];

export function Woods() {
  return (
    <section>
      <div className="container">
        <div className="section-head center">
          <div>
            <span className="eyebrow">Materials</span>
            <h2>
              Woods we <em>work with</em>
            </h2>
          </div>
        </div>
        <div className="woods">
          {WOODS.map(({ name, text, grain }) => (
            <Reveal key={name} className="wood-swatch">
              <div className="sw" style={{ background: grain }} />
              <div>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
