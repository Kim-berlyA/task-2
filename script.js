const menu = document.getElementById('menu');
const closeButton = document.getElementById('close');
const sidebar = document.getElementById('sidebar');

function openSideBar() {
  menu.addEventListener('click', () => {
    sidebar.classList.remove('hide');
    menu.classList.add('hide');
    menu.classList.remove('show');
    sidebar.classList.add('show');
  })
}

function closeSideBar() {
  closeButton.addEventListener('click', () => {
    sidebar.classList.remove('show');
    menu.classList.remove('hide');
    menu.classList.add('show');
    sidebar.classList.add('hide');
  })
}

openSideBar();
closeSideBar();