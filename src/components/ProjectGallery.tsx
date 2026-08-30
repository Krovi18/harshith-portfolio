import Image from "next/image";

export default function ProjectGallery({ images }: { images: string[] }) {
  if (images.length === 0) return null;

  return (
    <div className="gallery-block">
      <span className="sec-tag">Gallery</span>
      <p className="principles-note mono" style={{ marginBottom: 20 }}>
        {"// pictures speak more than I could explain"}
      </p>
      <div className="gallery-marquee-wrap">
        <div className="gallery-track">
          {[...images, ...images].map((src, i) => (
            <div className="gallery-tile" key={`${src}-${i}`}>
              <Image src={src} alt="" fill sizes="280px" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
