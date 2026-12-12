
/* ========================================
   PROJECT DATA
======================================== */

// CHANGE: Edit this array to add, remove, or update projects.
// Each object represents one project card.

const PROJECTS = [

    {
        number: '01',
        category: 'WEB DEVELOPMENT',
        title: 'Personal Portfolio',
        description:
            'A personal website showcasing my background, projects, and development journey.',
        stack: 'HTML · CSS · JAVASCRIPT',
        image: 'assets/images/projects/portfolio.gif',
        imageAlt: 'Personal portfolio website preview',
        speed: 0.12,
        link: 'https://github.com/AndrewPanimdim',
        linkText: 'VIEW ON GITHUB'
    },

    {
        number: '02',
        category: 'SOFTWARE DEVELOPMENT',
        title: 'N-Routes',
        description:
            'A project exploring data structures, algorithms, and route-related problem solving.',
        stack: 'TYPESCRIPT · JAVASCRIPT',
        image: 'assets/images/projects/nroutes.gif',
        imageAlt: 'N-Routes project preview',
        speed: 0.14,
        link: 'https://github.com/AndrewPanimdim',
        linkText: 'VIEW ON GITHUB'
    },

    {
        number: '03',
        category: 'MACHINE LEARNING',
        title: 'ASL Reader',
        description:
            'An experimental application exploring American Sign Language recognition through machine learning.',
        stack: 'PYTHON · MACHINE LEARNING',
        image: 'assets/images/projects/asl.gif',
        imageAlt: 'ASL Reader project preview',
        speed: 0.10,
        link: 'https://github.com/AndrewPanimdim',
        linkText: 'VIEW ON GITHUB'
    },

    {
        number: '04',
        category: 'SOFTWARE DEVELOPMENT',
        title: 'Appliance Control',
        description:
            'A project exploring appliance control and software-based interaction.',
        stack: 'PYTHON · SOFTWARE DEVELOPMENT',
        image: 'assets/images/projects/appliance-control.png',
        imageAlt: 'Appliance Control project preview',
        speed: 0.13,
        link: 'https://github.com/AndrewPanimdim',
        linkText: 'VIEW ON GITHUB'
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
        speed: 0.11,
        link: 'https://github.com/AndrewPanimdim',
        linkText: 'VIEW ON GITHUB'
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

    imageContainer.appendChild(image);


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

    const link = createElement(
        'a',
        '',
        `${project.linkText} ↗`
    );

    link.href = project.link;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';


    // Assemble project information.
    info.append(
        category,
        title,
        description,
        stack,
        link
    );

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
