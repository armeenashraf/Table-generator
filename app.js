document.getElementById('generate').addEventListener('click' , ()=>{

    let number = Number(document.getElementById('number').value) ;
    let range = Number(document.getElementById('range').value);


for(let i = 1; i <= range; i++){
    document.writeln(number , ' X ' , i , ' = ' , number*i  , '<br>')
}
}
)