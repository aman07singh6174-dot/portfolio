document.addEventListener('DOMContentLoaded', () => {
    console.log("Portfolio Loaded Successfully!");
    
    const nodes = document.querySelectorAll('.node, .contact-card');
    nodes.forEach((node, index) => {
        node.style.opacity = '0';
        node.style.transition = 'opacity 1s ease-in-out';
        setTimeout(() => {
            node.style.opacity = '1';
        }, 400 * index);
    });
});