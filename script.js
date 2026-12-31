const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false')}));document.getElementById('year').textContent=new Date().getFullYear();const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Forminit contact form integration — preserves the existing website design.
const contactForm=document.getElementById('contactForm');
if(contactForm){
  const forminit=new Forminit();
  const FORM_ID='k2oqc9xp9na';
  const formStatus=document.getElementById('form-status');
  const submitButton=contactForm.querySelector('button[type="submit"]');
  contactForm.addEventListener('submit',async(e)=>{
    e.preventDefault();
    const originalButtonText=submitButton.innerHTML;
    submitButton.disabled=true;
    submitButton.textContent='Sending...';
    formStatus.textContent='Sending your enquiry...';
    try{
      const formData=new FormData(contactForm);
      const {data,error}=await forminit.submit(FORM_ID,formData);
      if(error){
        formStatus.textContent=error.message || 'Sorry, your enquiry could not be sent. Please try again.';
        return;
      }
      formStatus.textContent='Thank you! Your enquiry has been sent successfully.';
      contactForm.reset();
    }catch(err){
      formStatus.textContent='Something went wrong. Please try again in a moment.';
    }finally{
      submitButton.disabled=false;
      submitButton.innerHTML=originalButtonText;
    }
  });
}
