import { MessageCircle, Camera, Image as ImageIcon, ArrowRight } from "lucide-react";
import styles from "./Editorial.module.css";

const steps = [
  { icon: MessageCircle, title: "Make it personal.", text: "Tell me about your animal, their personality and the kind of images you love. We'll discuss a location and approach that suits you both." },
  { icon: Camera, title: "Enjoy the moment.", text: "A relaxed photography session at your animal's pace, with room for movement, breaks and natural moments." },
  { icon: ImageIcon, title: "Keep the memories.", text: "Your photographs are carefully selected and edited. We agree on the delivery details and what is included before the session." },
];

export function Experience() {
  return <section id="experience" className={styles.section} aria-labelledby="experience-title">
    <div className={styles.heading}>
      <div><p className={styles.kicker}>The Eldire experience</p><h2 id="experience-title">Natural from <em>start to finish.</em></h2></div>
      <p>No need for perfect poses. The session is designed around the character and comfort of your animal.</p>
    </div>
    <div className={styles.steps}>
      {steps.map(({icon: Icon,title,text},i)=><article key={title} className={styles.step}><div className={styles.stepTop}><Icon size={28} strokeWidth={1.4} aria-hidden="true"/><span>0{i+1}</span></div><h3>{title}</h3><p>{text}</p></article>)}
    </div>
    <div className={styles.experienceAction}><a href="#contact" className="button button-primary">Plan your session <ArrowRight size={17}/></a></div>
  </section>;
}
