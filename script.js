// -------------------- Utility helpers --------------------
if(!validateAge(age)){ showError('err-age','Enter a whole number between 13 and 120.'); valid = false; }
if(!validateMessage(message)){ showError('err-message','Message must be at least 10 characters.'); valid = false; }
if(!terms){ showError('err-terms','You must agree to the terms.'); valid = false; }


if(!valid){
// focus first error field
const firstErr = document.querySelector('.error:not(:empty)');
if(firstErr){
const sibling = firstErr.previousElementSibling;
if(sibling && (sibling.tagName === 'INPUT' || sibling.tagName === 'TEXTAREA')) sibling.focus();
}
return;
}


// If valid, simulate form submission and show success message
$('#form-success').textContent = 'Thanks! Your message was sent successfully.';
form.reset();
// reset dynamic UI pieces
$('#greeting').textContent = 'Welcome to the Interactive Demo';
$('#char-count').textContent = '0';
;


// Reset button behavior
$('#reset-btn')?.addEventListener('click', ()=>{
form.reset();
clearErrors();
$('#greeting').textContent = 'Welcome to the Interactive Demo';
$('#char-count').textContent = '0';
});


// Inline validation on input (helps UX)
$('#email')?.addEventListener('input', ()=>{
if(validateEmail($('#email').value)) showError('err-email','');
});
$('#name')?.addEventListener('input', ()=>{
if(validateName($('#name').value)) showError('err-name','');
});
$('#age')?.addEventListener('input', ()=>{
if(validateAge($('#age').value)) showError('err-age','');
});
$('#message')?.addEventListener('input', ()=>{
if(validateMessage($('#message').value)) showError('err-message','');
});



// -------------------- Extra: keyboard shortcut example --------------------
// Press Ctrl+K (or Cmd+K on Mac) to focus the name input quickly
(function initShortcuts(){
const nameInput = $('#name');
document.addEventListener('keydown', (e)=>{
if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'){
e.preventDefault();
nameInput?.focus();
}
});
})();