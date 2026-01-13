document.addEventListener('DOMContentLoaded', function () {
    const homeContent = document.getElementById('homeContent');
    const aboutContent = document.getElementById('aboutContent');
    const experienceContent = document.getElementById('experienceContent');
    const projectsContent = document.getElementById('projectsContent');

    const homeLink = document.getElementById('HomeLink');
    const aboutLink = document.getElementById('AboutLink');
    const experienceLink = document.getElementById('ExperienceLink');
    const projectsLink = document.getElementById('ProjectsLink');

    const aboutPreview = document.getElementById('aboutPreview');
    const experiencePreview = document.getElementById('experiencePreview');
    const projectsPreview = document.getElementById('projectsPreview');

    // Function to show only the selected section
    function showSection(sectionToShow) {
        // Hide all sections
        homeContent.style.display = 'none';
        aboutContent.style.display = 'none';
        experienceContent.style.display = 'none';
        projectsContent.style.display = 'none';

        // Show the selected section
        sectionToShow.style.display = 'block';
    }

    // Set default view to show home content
    showSection(homeContent);

    // Add event listeners to each link
    homeLink.addEventListener('click', function() {
        showSection(homeContent);
    });
    
    aboutLink.addEventListener('click', function() {
        showSection(aboutContent);
    });
    aboutPreview.addEventListener('click', function() {
        showSection(aboutContent);
    });

    experienceLink.addEventListener('click', function() {
        showSection(experienceContent);
    });
    experiencePreview.addEventListener('click', function() {
        showSection(experienceContent);
    });

    projectsLink.addEventListener('click', function() {
        showSection(projectsContent);
    });
    projectsPreview.addEventListener('click', function() {
        showSection(projectsContent);
    });
});


window.addEventListener('scroll', function() {
    const para1 = document.getElementById('para1');
    const para1Pic = document.querySelector('.mypic');
    const para1Contents = document.getElementById('para1contents');
    
    // Adjust these values to control the amount of sliding
    const maxTranslateX = 1000; // Maximum translation in pixels
    const triggerHeight = 100; // Scroll position to start the effect

    // Calculate the scroll position
    const scrollPosition = window.scrollY;

    // Calculate percentage of scroll beyond the trigger height
    const scrollBeyondTrigger = Math.max(0, scrollPosition - triggerHeight);
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = Math.min(scrollBeyondTrigger / (scrollHeight - triggerHeight), 1);

    // Calculate translation values
    const translatePicX = -maxTranslateX * scrollPercent;
    const translateContentsX = maxTranslateX * scrollPercent;

    // Apply translation to the elements
    para1Pic.style.transform = `translateX(${translatePicX}px)`;
    para1Contents.style.transform = `translateX(${translateContentsX}px)`;
});

document.addEventListener("DOMContentLoaded", () => {
    const toggleButton = document.getElementById('blackandwhite');
    
    toggleButton.addEventListener('click', () => {
        document.documentElement.classList.toggle('light-mode');
    });
});


