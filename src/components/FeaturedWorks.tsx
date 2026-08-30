import Image from "next/image";
import { featuredWorks } from "@/data/featured-works";

export default function FeaturedWorks() {
  return (
    <div className="works-grid">
      {featuredWorks.map((w) => (
        <div className="work-tile" key={w.slug}>
          <div className={`work-tile-image ${w.type}`}>
            <Image src={`/logos/${w.logo}.png`} alt={`${w.co} logo`} width={64} height={64} />
          </div>
          <div className="work-tile-body">
            <span className="work-tile-co mono">{w.co}</span>
            <h4 className="work-tile-title">{w.title}</h4>
            <p className="work-tile-brief">{w.brief}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
