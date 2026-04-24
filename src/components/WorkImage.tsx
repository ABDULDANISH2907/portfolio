import { MdArrowOutward } from "react-icons/md";

interface Props { image: string; alt?: string; link?: string; }

const WorkImage = ({ image, alt, link }: Props) => (
  <div style={{ width:"100%", borderRadius:"3px", overflow:"hidden", border:"1px solid rgba(185,28,28,0.18)" }}>
    <a href={link} target="_blank" rel="noreferrer" data-cursor="disable"
      style={{ display:"block", position:"relative", overflow:"hidden" }}>
      {link && (
        <span style={{ position:"absolute", top:10, right:10, zIndex:2,
          background:"rgba(185,28,28,0.88)", borderRadius:"2px",
          padding:"4px 8px", display:"flex", alignItems:"center",
          color:"#e8d5c4", fontSize:14 }}>
          <MdArrowOutward />
        </span>
      )}
      <img src={image} alt={alt || "Project"}
        style={{ width:"100%", height:"210px", objectFit:"cover", display:"block",
          filter:"grayscale(25%) brightness(0.65)",
          transition:"filter 0.4s ease, transform 0.4s ease" }}
        onMouseEnter={e => { const el = e.currentTarget as HTMLImageElement; el.style.filter="grayscale(0%) brightness(0.88)"; el.style.transform="scale(1.05)"; }}
        onMouseLeave={e => { const el = e.currentTarget as HTMLImageElement; el.style.filter="grayscale(25%) brightness(0.65)"; el.style.transform="scale(1)"; }}
      />
    </a>
  </div>
);

export default WorkImage;
