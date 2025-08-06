let  btn=document.querySelector(".joke");
let section=document.querySelector(".main");


async function generate_api(){
    section.innerHTML=`please wait for a sec .......`;
try{

   let api=await fetch(`https://v2.jokeapi.dev/joke/Any?type=single`);
   let api_result=await api.json();
   section.innerHTML=`Finding Jokes`;
   console.log(api_result)
   let ANSWER=api_result.joke;
   section.innerHTML=ANSWER;
}
catch(error)
{
    console.log(error);
}
}
btn.addEventListener("click",()=>{
    console.log("click")
   generate_api()

})