const icons=document.querySelectorAll('.faq .questions  i')
const answers=document.querySelectorAll('.faq .questions .answer')

icons.forEach((icon, index) => {
    icon.addEventListener('click',()=>{
        const answer=answers[index]        
      if(answer.style.display=='block'){
                answer.style.display='none'
      }
      else{
                answer.style.display='block'
      }
    
               icon.classList.toggle('icon')
    });
});
