import Reveal from "./Reveal";

export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const track = [...images, ...images];
  return (
    <Reveal className="case-gallery">
      <span className="case-group-label-solo mono">Gallery</span>
      <div className="case-gallery-track-wrap">
        <div className="case-gallery-track">
          {track.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={`${src}-${i}`}
              src={src}
              alt={`${title} — gallery image ${(i % images.length) + 1}`}
              className="case-gallery-item"
            />
          ))}
        </div>
      </div>
    </Reveal>
  );
}
