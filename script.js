const toggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("enquiry-form").addEventListener("submit",e=>{
 e.preventDefault();
 const data=new FormData(e.currentTarget);
 const subject=encodeURIComponent("Website enquiry — SN Technologies");
 const body=encodeURIComponent(
  `Name: ${data.get("name")}\nBusiness email: ${data.get("email")}\nPhone: ${data.get("phone")||"-"}\nCompany: ${data.get("company")||"-"}\n\nRequirement:\n${data.get("message")}`
 );
 // Replace this placeholder with the confirmed SN Technologies business email before launch.
 const recipient="YOUR-BUSINESS-EMAIL@example.com";
 document.getElementById("form-note").textContent="Opening your email app. Please review and send the prepared enquiry.";
 window.location.href=`mailto:${recipient}?subject=${subject}&body=${body}`;
});