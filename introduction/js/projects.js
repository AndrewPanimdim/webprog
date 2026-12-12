/* ========================================
   PROJECT DATA
======================================== */

// CHANGE: Edit this array to add, remove, or update projects.
// Each object represents one project card.
// Set websiteUrl to null or omit it if a project has no live site.

const PROJECTS = [

    {
        number: '01',
        category: 'WEB DEVELOPMENT',
        title: 'practice website',
        description:
            'A personal website to practice ts vite frameworks.',
        stack: 'Typescript · HTML/CSS · JavaScript · Python · Vite',
        image: 'assets/images/projects/andrewpanimdim.gif',
        imageAlt: 'Personal portfolio website preview',
        speed: 0.32,
        repoUrl: 'https://github.com/AndrewPanimdim/andrewpanimdim',
        repoText: 'VIEW REPO ',
        websiteUrl: 'https://andrewpanimdim.vercel.app',
        
    },

    {
        number: '02',
        category: 'SOFTWARE DEVELOPMENT',
        title: 'N-Routes',
        description:
            'a Data Structures and Algorithms subject requirement, created mainly to show the realistic usecase of path finding algorithms',
        stack: 'Python · JavaScript · Render · Nominatim',
        image: 'assets/images/projects/nroutes.gif',
        imageAlt: 'N-Routes project preview',
        speed: 0.34,
        repoUrl: 'https://github.com/AndrewPanimdim/nroute',
        repoText: 'VIEW REPO ',
        websiteUrl: 'https://nroutes.onrender.com/',
        
    },

    {
        number: '03',
        category: 'MACHINE LEARNING',
        title: 'ASL Reader',
        description:
            'An experiment i did during break to explore machine learning, an American Sign Language recognition through machine learning mediapipe hand landmarks.',
        stack: 'PYTHON · MACHINE LEARNING',
        image: 'assets/images/projects/asl.gif',
        imageAlt: 'ASL Reader project preview',
        speed: 0.30,
        repoUrl: 'https://github.com/AndrewPanimdim/mini-ASL-reader-ML-',
        repoText: 'VIEW REPO ',
        websiteUrl: null,
    },

    {
        number: '04',
        category: 'SOFTWARE DEVELOPMENT',
        title: 'first year website practice',
        description:
            'A little hardcoded project to mainly experiment and learn JavaScript and HTML/CSS during my first year college.',
        stack: 'JavaScript · HTML/CSS',
        image: 'assets/images/projects/portfolio.gif',
        imageAlt: 'Appliance Control project preview',
        speed: 0.33,
        repoUrl: 'https://andrewspracticewebsite.vercel.app',
        repoText: 'VIEW REPO ',
        websiteUrl: null,
    },

    {
        number: '05',
        category: 'WEB DEVELOPMENT',
        title: 'Other Experiments',
        description:
            'A collection of smaller experiments and applications created while learning and exploring new ideas.',
        stack: 'HTML · CSS · JAVASCRIPT',
        image: 'assets/images/projects/experiment.gif',
        imageAlt: 'Web development experiment preview',
        speed: 0.31,
        repoUrl: 'https://github.com/AndrewPanimdim?tab=repositories',
        repoText: 'VIEW REPO',
        websiteUrl: null,
    }

];


/* ========================================
   PROJECT ELEMENT CREATION
======================================== */

// Creates an HTML element with an optional class and text.
function createElement(tag, className, text) {

    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}

// Configures external link attributes consistently.
function createExternalLink(href, text, className = '') {

    const anchor = createElement('a', className, text);

    anchor.href = href;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';

    return anchor;
}


// Creates one complete project card.
function createProjectCard(project) {

    const article = createElement('article', 'project reveal');

    // Project image container.
    const imageContainer = createElement('div', 'project-image');

    const image = document.createElement('img');

    image.className = 'parallax-image';
    image.src = project.image;
    image.alt = project.imageAlt;
    image.loading = 'lazy';

    // CHANGE: Individual image movement speed.
    image.style.setProperty('--speed', project.speed);

    // Prefer websiteUrl for the image link when available, otherwise fall back to repoUrl.
    const primaryUrl = project.websiteUrl || project.repoUrl;

    if (primaryUrl) {
        const imageLink = createExternalLink(primaryUrl, '', 'project-image-link');
        imageLink.setAttribute('aria-label', `${project.title} preview`);
        imageLink.appendChild(image);
        imageContainer.appendChild(imageLink);
    } else {
        imageContainer.appendChild(image);
    }


    // Project information.
    const info = createElement('div', 'project-info');

    const category = createElement(
        'span',
        '',
        `${project.number} / ${project.category}`
    );

    const title = createElement('h3', '', project.title);

    const description = createElement(
        'p',
        '',
        project.description
    );

    const stack = createElement(
        'span',
        'project-stack',
        project.stack
    );

    const linksContainer = createElement('div', 'project-links');

    if (project.repoUrl) {
        const repoLink = createExternalLink(
            project.repoUrl,
            project.repoText || 'VIEW ON GITHUB',
            'project-link repo-link'
        );
        linksContainer.appendChild(repoLink);
    }

    if (project.websiteUrl) {
        const websiteLink = createExternalLink(
            project.websiteUrl,
            project.websiteText || '',
            'project-link website-link'
        );
        linksContainer.appendChild(websiteLink);
    }


    // Assemble project information.
    info.append(
        category,
        title,
        description,
        stack
    );

    if (linksContainer.childNodes.length > 0) {
        info.appendChild(linksContainer);
    }

    // Assemble the complete card.
    article.append(
        imageContainer,
        info
    );

    return article;
}


/* ========================================
   PROJECT RENDERING
======================================== */

document.addEventListener('DOMContentLoaded', () => {

    const projectList = document.querySelector('#project-list');

    if (!projectList) return;

    // Generate all project cards.
    const fragment = document.createDocumentFragment();

    PROJECTS.forEach(project => {

        const card = createProjectCard(project);

        fragment.appendChild(card);

    });

    projectList.appendChild(fragment);


    // CHANGE: Observe dynamically generated project cards.
    // main.js cannot observe these because they did not exist
    // when its initial reveal observer was created.
    const projectObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add('visible');
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });


    projectList.querySelectorAll('.reveal').forEach(project => {
        projectObserver.observe(project);
    });

});