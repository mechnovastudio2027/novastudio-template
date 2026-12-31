const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false')}));document.getElementById('year').textContent=new Date().getFullYear();const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Forminit contact form integration — preserves the existing website design.
const contactForm=document.getElementById('contactForm');
if(contactForm){
  const forminit=new Forminit();
  const FORM_ID='k2oqc9xp9na';
  const formStatus=document.getElementById('form-status');
  const submitButton=contactForm.querySelector('button[type="submit"]');
  const serviceSelect=contactForm.querySelector('select[name="fi-select-service"]');

  // Selecting a service card takes the visitor to the enquiry form
  // and preselects the matching service in the form.
  document.querySelectorAll('.service-row').forEach(row=>{
    row.addEventListener('click',()=>{
      const serviceName=row.querySelector('.service-copy h3')?.textContent.trim();
      if(!serviceName || !serviceSelect) return;
      const matchingOption=[...serviceSelect.options].find(option=>
        option.value===serviceName || option.textContent.trim()===serviceName
      );
      if(matchingOption) serviceSelect.value=matchingOption.value;
    });
  });
  const showFormStatus=(message,state='')=>{
    formStatus.textContent=message;
    formStatus.className=`form-note${state ? ` status-${state}` : ''}`;
  };
  contactForm.addEventListener('submit',async(e)=>{
    e.preventDefault();
    const originalButtonText=submitButton.innerHTML;
    submitButton.disabled=true;
    submitButton.textContent='Sending...';
    showFormStatus('Sending your enquiry...', 'sending');
    try{
      const formData=new FormData(contactForm);
      const {data,error}=await forminit.submit(FORM_ID,formData);
      if(error){
        showFormStatus(error.message || 'Sorry, your enquiry could not be sent. Please try again.', 'error');
        return;
      }
      contactForm.reset();
      showFormStatus('Thank you for contacting MechNova Technologies. Your enquiry has been received. Our team will review your message and get back to you shortly.', 'success');
    }catch(err){
      showFormStatus('Something went wrong. Your enquiry could not be sent. Please try again in a moment.', 'error');
    }finally{
      submitButton.disabled=false;
      submitButton.innerHTML=originalButtonText;
    }
  });
}
