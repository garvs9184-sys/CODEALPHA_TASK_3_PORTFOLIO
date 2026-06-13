document.addEventListener('DOMContentLoaded', () => {
    console.log("Welcome to Garv Sharma's Professional Portfolio!");
    
    // नेविगेशन लिंक्स पर स्मूथ स्क्रॉल का एक एक्स्ट्रा लॉजिक
    const links = document.querySelectorAll('.nav-links a');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            // कंसोल में क्लिक ट्रैक करने के लिए
            console.log(`Navigating to: ${link.getAttribute('href')}`);
        });
    });
});