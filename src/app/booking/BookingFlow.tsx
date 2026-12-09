"use client";

import {useEffect,useRef,useState} from "react";
import type {FormEvent} from "react";
import {Camera,Layers,CalendarDays,UserRound,Check,PawPrint,Heart,Mountain,Clock,MapPin,ArrowRight,ArrowLeft,Sparkles,Images} from "lucide-react";

const steps=[
  {Icon:Camera,label:"Service",mobile:"Service",hint:"Choose your session"},
  {Icon:Layers,label:"Package",mobile:"Package",hint:"Select your package"},
  {Icon:CalendarDays,label:"Date & Time",mobile:"Date",hint:"Find a suitable time"},
  {Icon:UserRound,label:"Your Details",mobile:"Details",hint:"Almost there"},
  {Icon:Check,label:"Confirmation",mobile:"Confirm",hint:"Review & book"},
];
const services=[
  {id:"animals",title:"Animal Photography",description:"Dogs, pets and their unique personalities",src:"/images/hero.webp",Icon:PawPrint},
  {id:"portraits",title:"Portraits",description:"Authentic, natural and expressive portraits",src:"/images/gallery-portrait.webp",Icon:UserRound},
  {id:"weddings",title:"Weddings",description:"Real moments, genuine emotions and timeless stories",src:"/images/gallery-wedding.webp",Icon:Heart},
  {id:"outdoor",title:"Outdoor / Lifestyle",description:"Adventure, nature and story-driven sessions",src:"/images/page-background-4k.webp",Icon:Mountain},
];
const packages=[
  {id:"essential",title:"Essential",description:"A focused photography session.",Icon:Camera},
  {id:"signature",title:"Signature",description:"An extended photography session.",Icon:Images},
  {id:"premium",title:"Premium",description:"A tailored creative experience.",Icon:Sparkles},
];
const headings=["Choose Your Photography Session","Choose Your Package","Choose Your Date & Location","Tell Me About Yourself","Review Your Booking"];
const mobileHeadings=["Choose Your Session","Choose Your Package","Date & Location","Your Details","Review Your Booking"];
const nextLabels=["Continue to Package","Continue to Date & Time","Continue to Your Details","Review Booking"];
function localDate(){
  const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
}
function displayDate(value:string){
  return value?new Intl.DateTimeFormat("en-IE",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(value+"T00:00:00Z")):"—";
}

export default function BookingFlow(){
  const [step,setStep]=useState(0);
  const [serviceId,setServiceId]=useState("animals");
  const [packageId,setPackageId]=useState("");
  const [date,setDate]=useState("");
  const [time,setTime]=useState("");
  const [location,setLocation]=useState("");
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [phone,setPhone]=useState("");
  const [notes,setNotes]=useState("");
  const [minDate,setMinDate]=useState("");
  const [error,setError]=useState("");
  const form=useRef<HTMLFormElement>(null);
  const heading=useRef<HTMLHeadingElement>(null);
  const hasNavigated=useRef(false);
  useEffect(()=>{setMinDate(localDate());},[]);
  useEffect(()=>{if(hasNavigated.current)heading.current?.focus({preventScroll:true});},[step]);
  const service=services.find(s=>s.id===serviceId)!;
  const chosen=packages.find(p=>p.id===packageId);
  const complete=step===0?!!serviceId:step===1?!!packageId:step===2?!!(date&&time&&location.trim()):step===3?!!(name.trim()&&email.trim()):false;
  function go(n:number){hasNavigated.current=true;setError("");setStep(n);}
  function advance(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(step===4||!complete)return;
    if(step===2&&date<localDate()){setError("Please choose today or a future date.");return;}
    go(step+1);
  }
  const summaryRows=[
    {Icon:Layers,label:"Package",value:chosen?.title||"—"},
    {Icon:CalendarDays,label:"Date",value:displayDate(date)},
    {Icon:Clock,label:"Time",value:time||"—"},
    {Icon:MapPin,label:"Location",value:location||"—"},
  ];
  return <section className="bk-shell" aria-label="Photography booking">
    <ol className="bk-progress" aria-label="Booking steps">
      {steps.map(({Icon,label,mobile,hint},index)=><li className={index===step?"current":index<step?"done":""} key={label}>
        <button type="button" disabled={index>step} aria-current={index===step?"step":undefined} aria-label={label} onClick={()=>go(index)}>
          <span className="bk-step-icon">{index<step?<Check size={21}/>:<Icon size={21} strokeWidth={1.5}/>}</span>
          <span className="bk-step-label">{label}</span><span className="bk-step-mobile">{mobile}</span><small>{hint}</small>
        </button>
      </li>)}
    </ol>
    <div className="bk-columns">
      <form className="bk-stage" ref={form} onSubmit={advance}>
        <h2 className="bk-heading" tabIndex={-1} ref={heading}><span className="bk-desktop-heading">{step+1}. {headings[step]}</span><span className="bk-mobile-heading">{step+1}. {mobileHeadings[step]}</span></h2>
        {step===0&&<div className="bk-service-grid" role="group" aria-label="Choose a photography service">
          {services.map(({id,title,description,src,Icon})=><button type="button" key={id} className={"bk-service"+(serviceId===id?" selected":"")} aria-pressed={serviceId===id} onClick={()=>{setServiceId(id);setPackageId("");}}>
            <img src={src} alt=""/><span className="bk-service-shade" aria-hidden="true"/>
            <span className="bk-service-copy"><Icon size={36} strokeWidth={1.6} aria-hidden="true"/><span><strong>{title}</strong><small>{description}</small></span></span>
            <span className="bk-radio" aria-hidden="true">{serviceId===id&&<Check size={17} strokeWidth={3}/>}</span>
          </button>)}
        </div>}
        {step===1&&<div className="bk-package-grid" role="group" aria-label="Choose a photography package">
          {packages.map(({id,title,description,Icon})=><button key={id} className={"bk-package"+(packageId===id?" selected":"")} type="button" aria-pressed={packageId===id} onClick={()=>setPackageId(id)}>
            <Icon size={30} strokeWidth={1.5}/><strong>{title}</strong><small>{description}</small><span className="bk-package-price">Price to be confirmed</span><span className="bk-radio" aria-hidden="true">{packageId===id&&<Check size={17}/>}</span>
          </button>)}
        </div>}
        {step===2&&<div className="bk-fields">
          <p className="bk-help">Select your preferred date, time and location. Availability has not been connected yet.</p>
          <label>Preferred date<input type="date" value={date} min={minDate||undefined} required onChange={e=>setDate(e.target.value)}/></label>
          <label>Preferred time<input type="time" value={time} required onChange={e=>setTime(e.target.value)}/></label>
          <label className="bk-wide">Location<input value={location} onChange={e=>setLocation(e.target.value)} placeholder="e.g. Bray, Wicklow" required maxLength={200}/></label>
        </div>}
        {step===3&&<div className="bk-fields">
          <label>Your name<input value={name} onChange={e=>setName(e.target.value)} autoComplete="name" required maxLength={120} placeholder="Full name"/></label>
          <label>Email address<input value={email} onChange={e=>setEmail(e.target.value)} type="email" autoComplete="email" required maxLength={254} placeholder="Email address"/></label>
          <label className="bk-wide">Phone (optional)<input value={phone} onChange={e=>setPhone(e.target.value)} type="tel" autoComplete="tel" maxLength={40} placeholder="Phone number"/></label>
          <label className="bk-wide">Tell me more (optional)<textarea value={notes} onChange={e=>setNotes(e.target.value)} maxLength={5000} rows={4} placeholder="Ideas, subjects or anything you'd like me to know"/></label>
          <p className="bk-help">This preview keeps your details only in this page's temporary state. Nothing is submitted.</p>
        </div>}
        {step===4&&<div className="bk-review">
          <p className="bk-help">Review your preferred session. This is a preview, not a confirmed booking.</p>
          <dl><div><dt>Service</dt><dd>{service.title}</dd></div>{summaryRows.map(r=><div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}<div><dt>Name</dt><dd>{name}</dd></div><div><dt>Email</dt><dd>{email}</dd></div>{phone&&<div><dt>Phone</dt><dd>{phone}</dd></div>}{notes&&<div><dt>Session notes</dt><dd>{notes}</dd></div>}</dl>
          <p className="bk-help">No payment is taken and no request is sent. Online booking is not open yet.</p>
        </div>}
        {error&&<p role="alert" className="bk-error">{error}</p>}
        {step>0&&<button type="button" className="bk-back" onClick={()=>go(step-1)}><ArrowLeft size={17}/> Back</button>}
        <div className="bk-mobile-action">
          <button type="submit" className="ir-btn bk-primary" disabled={!complete||step===4}>{step===4?"Booking not yet open":nextLabels[step]} <ArrowRight size={17}/></button>
        </div>
      </form>
      <aside className="bk-summary" aria-label="Your booking summary">
        <h2 className="bk-heading">Your Booking</h2>
        <div className="bk-summary-service"><img src={service.src} alt=""/><strong>{service.title}</strong></div>
        <dl>{summaryRows.map(({Icon,label,value})=><div key={label}><Icon size={23} strokeWidth={1.5}/><dt>{label}:</dt><dd>{value}</dd></div>)}</dl>
        <div className="bk-total"><span>Total</span><strong>To be confirmed</strong></div>
        <button type="button" className="ir-btn bk-primary" disabled={!complete||step===4} onClick={()=>form.current?.requestSubmit()}>{step===4?"Booking not yet open":nextLabels[step]} <ArrowRight size={17}/></button>
      </aside>
    </div>
  </section>;
}
