const tl = [{
    name: 'a',
    due: '2026-02-30' },
    {name:'b',
    due: '2026-06-06'}
];

rtl();
function rtl(){
    //displaying each value in the page
    let tlhtml = '';
    for(let i =0;i<tl.length;i++){
        const to = tl[i];
        //const name = to.name; we can write it as line 16 also
        //const due = to.due;
        const {name, due} = to;
        const html = `
        <div> ${name} </div>
        <div> ${due} </div>
        
        <button onclick = "tl.splice(${i}, 1); 
        rtl(); // calling function
        "
        class= "delete-todo-button" > Delete </button> 
        
        `;
        tlhtml += html;
    }
    

    document.querySelector('.todo-list')
    .innerHTML = tlhtml;

}

function addtodo(){
    const ie = document.querySelector('.js-name');
    const name = ie.value;
    const die = document.querySelector('.due');
    const due = die.value;
    tl.push({
        // name: name,
        // due: due, does the same as line 43
        name,due
    });
    

    ie.value ='';

    rtl();
    
}