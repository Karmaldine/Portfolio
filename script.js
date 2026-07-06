document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.matrix-item');
    const sections = document.querySelectorAll('.matrix-view');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetId = item.getAttribute('data-target');
            
            // Remove active indicator classes from links
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Hide and display modules smoothly
            sections.forEach(section => section.classList.remove('active'));
            
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
            }

            // Bring user perspective gracefully to the start of views
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });
});

// Structural workflow button navigation shortcut
function navigateTo(targetPageId) {
    const targetTab = document.querySelector(`[data-target="${targetPageId}"]`);
    if (targetTab) {
        targetTab.click();
    }
}
