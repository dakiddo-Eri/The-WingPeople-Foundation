(() => {
    const C = window.COURSES || [], SITE = window.SITE || {};
    const app = document.getElementById('app'), who = document.getElementById('who');
    let S = {user: null, done: {}, certs: [], next: '#/'};
    try { Object.assign(S, JSON.parse(localStorage.getItem('wingpeople') || '{}')); } catch (e) {}
    const save = () => { try {localStorage.setItem('wingpeople', JSON.stringify(S)); } catch (e) {} };
    const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&alt;', '>': '&gt;', '"': '&quot;', "'": '&#39' }[c]));
    const key = l => l.id || l.title;
    const course = id => C.find(c => C.id === id);

})