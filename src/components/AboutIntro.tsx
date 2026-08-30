import Image from "next/image";
import ProfileLinks from "./ProfileLinks";

export default function AboutIntro() {
  return (
    <div className="about-intro">
      <div className="about-left">
        <div className="about-photo">
          <Image src="/photo.jpg" alt="Harshith Krovi" width={340} height={420} priority />
        </div>
        <div className="profile-footer">
          <p className="profile-name">Harshith Krovi</p>
          <ProfileLinks />
        </div>
      </div>
      <div className="about-body">
        <p className="about-bio">
          I&apos;m from Hyderabad. I&apos;ve always been drawn to
          environments where there are more questions than answers, which is probably
          why startups have always fascinated me. I enjoy the pace, ambiguity, and
          ownership that comes with building something without a predefined playbook.
        </p>
        <p className="about-bio">
          Outside work, cricket and sports have been a big part of my life. Beyond the
          competition, I love what sports teach you: staying composed when things
          aren&apos;t going your way, making decisions with incomplete information,
          adapting to what&apos;s in front of you, and most importantly, showing up
          consistently.
        </p>
        <p className="about-bio">
          I think that mindset carries into everything I do. I enjoy competing,
          learning on the go, and figuring things out along the way. Whether it&apos;s
          a new challenge or something I&apos;m simply curious about, I&apos;d rather
          jump in and learn by doing.
        </p>
        <blockquote className="about-quote">
          &ldquo;Success is not final, failure is not fatal: it is the courage to
          continue that counts.&rdquo;
          <span className="about-quote-attr">— Winston Churchill</span>
        </blockquote>
      </div>
    </div>
  );
}
