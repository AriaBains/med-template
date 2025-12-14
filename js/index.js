/* ---- Hiding NavBar on scroll ---- */
var prevScrollpos = window.pageYOffset;

window.onscroll = function() {
var currentScrollPos = window.pageYOffset;

if (prevScrollpos > currentScrollPos) {
    document.getElementById("navbar").style.top = "0";
} else {
    if(window.scrollY < 100) return;
    document.getElementById("navbar").style.top = "-100px";
}

prevScrollpos = currentScrollPos;
}

/* ---- Fixing border radius when expanding NavBar ---- */
var expandBtn = document.getElementsByClassName('navbar-toggler')[0];

var navbarContainer = document.getElementById('nav_container');

expandBtn.addEventListener('click', () => {
    if(navbarContainer.classList.contains('rounded-pill')) {
        navbarContainer.classList.replace('rounded-pill', 'rounded-4');
    }
    else {
        setTimeout(()=>{navbarContainer.classList.replace('rounded-4', 'rounded-pill')}, 290);
    }
})

/* ---- Category filter Buttons in services.html ---- */
document.addEventListener('click', e => {
    if(e.target.classList.contains('service_category_btn')) {
        var parent = e.target.closest('.container');
        var activeBtn = parent.querySelector('button.active_btn');
        
        // Updates the active button
        activeBtn.classList.remove('active_btn');
        e.target.classList.add('active_btn');
        
        // Hide current service category
        parent.querySelector(`.${activeBtn.dataset.category}`).classList.toggle('active_category');

        // Show clicked service category
        parent.querySelector(`.${e.target.dataset.category}`).classList.toggle('active_category');
    }
})




/* var icons = document.querySelectorAll('.icon');
var count = 0;
icons.forEach(i => {
    var width = i.getBoundingClientRect().width;
    var height = i.getBoundingClientRect().height;
    console.log(`${count}: ${width}, ${height}`)
    count++;
    if(count == icons.length) count = 0;

    if(width == height) {
        return;
    }
    else if (width > height) {
        console.log('adding height')
        console.log(width + 'px')
        i.style.height = width + 'px';
    } else {
        console.log('adding width')
        console.log(height + 'px')
        i.style.width = height + 'px';
    }
})
icons.forEach(i => {
    var width = i.getBoundingClientRect().width;
    var height = i.getBoundingClientRect().height;
    console.log(`${count}: ${width}, ${height}`)
    count++;
    if(count == icons.length) count = 0;
}) */