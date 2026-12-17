let todoData = [];
const input = document.querySelector('input');
const btnAdd = document.querySelector('.btn_add');
const list = document.querySelector('.list');

btnAdd.addEventListener('click', function (e) {
    e.preventDefault();
    const test = input.value.trim();
    if (test === '') {
        alert('請輸入代辦事項');
        return;
    } todoData.push({id: Date.now(), content: test, done: false});
    input.value = '';
    render();
});
              
list.addEventListener('click', function (e) {
    const li = e.target.closest('li');
    if (!li) return;
    const id = Number(li.dataset.id);

    if (e.target.classList.contains('delete')) {
        todoData = todoData.filter((item) => item.id !== id);
        render();
        return;
    }

    if (e.target.type === 'checkbox') {
        const todo = todoData.find((item) => item.id === id);
        todo.done = !todo.done;
        render();
    }
});

let currentTab = 'all';
const tab = document.querySelector('.tab');
const todoCount = document.querySelector('.todo_count');
const btnClear = document.querySelector('.btn_clear');

tab.addEventListener('click', function (e) {
    if (e.target.nodeName !== "LI") return;
    currentTab = e.target.dataset.tab;
    tab.querySelectorAll("li").forEach((li) => li.classList.remove("active"));
    e.target.classList.add("active");
    render();  
});

function render() {
    let showData = todoData;
    if (currentTab === 'todo') 
        showData = todoData.filter((item) => !item.done);
    if (currentTab === 'done') 
        showData = todoData.filter((item) => item.done);
    
    let str = '';
    showData.forEach(function (item) {
        str += `<li data-id="${item.id}">
            <label class="checkbox">
                <input type="checkbox" ${item.done ? 'checked' : ''}>
                <span>${item.content}</span>
            </label>
            <a href="#" class="delete"></a>
        </li>`;
    });
    list.innerHTML = str;
    todoCount.textContent = todoData.filter((item) => !item.done).length;
}

btnClear.addEventListener('click', function (e) {
    e.preventDefault();
    todoData = todoData.filter((item) => !item.done);
    render();
});
    