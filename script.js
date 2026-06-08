const i1 = document.getElementById('i1');
const i2 = document.getElementById('i2');
const i3 = document.getElementById('i3');
const btn = document.getElementById('btn');
const todoList = document.getElementById('TodoList');
const AD = document.getElementById('AllDelete');
let array = [];


function add(){
    let i1value = i1.value;
    let i2value = i2.value;
    let i3value = i3.value;

    let tli = document.createElement('li');

    /* if(i1value, i2value, i3value == "") {
        alert("내용을 입력해 주세요")
        return
    }
 */
    tli.innerHTML = `
<div>${i1value}</div>
<div>${i2value}</div>
<div>${i3value}</div>
`;

const remove = document.createElement("button")

tli.appendChild(remove)

remove.textContent = "삭제";

remove.addEventListener('click', () => {
    tli.remove();
});

todoList.appendChild(tli);

array.push({
    우선순위: i1value,
    날짜: i2value,
    할일: i3value
});

console.log(array)
};


btn.addEventListener('click', add)

AD.addEventListener('click', () => {
    todoList.remove();
});
