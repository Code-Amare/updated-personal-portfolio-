import { createContext, useContext } from "react";
import { SiReact, SiDjango, SiJavascript, SiHtml5, SiCss3 } from "react-icons/si";
import CsssTemplate from "../assets/templates/csss.png"
import BlogNetTemplate from "../assets/templates/blognet.png"
import CsssItPortalTemplate from "../assets/templates/csss-it-club-portal-admin-page.png"

const ProjectsContext = createContext([]);

export const ProjectsProvider = ({ children }) => {
    const projects = [
        {
            id: 1,
            title: "BlogNet",
            description: "A full-stack blogging platform built with Django backend and React frontend, featuring user authentication and CRUD operations.",
            image: CsssTemplate,
            techStack: [
                { icon: <SiDjango />, iconLabel: "Django", link: "https://www.djangoproject.com" },
                { icon: <SiJavascript />, iconLabel: "JavaScript", link: "https://developer.mozilla.org" },
            ],
            gitLink: "https://github.com/Amare-Misgana/comboni_fullstack_webiste/tree/main"
        },
        {
            id: 2,
            title: "Blog Net",
            description: "This project is made to simulate blog in attractive way.",
            image: BlogNetTemplate,
            techStack: [
                { icon: <SiReact />, iconLabel: "React", link: "https://react.dev" },
                { icon: <SiDjango />, iconLabel: "Django", link: "https://www.djangoproject.com" },
                { icon: <SiCss3 />, iconLabel: "CSS3", link: "https://developer.mozilla.org" },
            ],
            gitLink: "https://github.com/Amare-Misgana/BlogNet-Django-React"
        },
        {
            id: 3,
            title: "CSSS IT Club Portal",
            description: "This portal is made for IT club members to learn programming faster.",
            image: CsssItPortalTemplate,
            techStack: [
                { icon: <SiReact />, iconLabel: "React", link: "https://react.dev" },
                { icon: <SiDjango />, iconLabel: "Django", link: "https://www.djangoproject.com" },
                { icon: <SiCss3 />, iconLabel: "CSS3", link: "https://developer.mozilla.org" },
            ],
            gitLink: "https://csss-it-club-portal.up.railway.app"
        },
    ];

    return (
        <ProjectsContext.Provider value={projects}>
            {children}
        </ProjectsContext.Provider>
    );
};

export const useProjects = () => useContext(ProjectsContext);
