import {
  Container,
  Row,
  Col,
  TabContainer,
  TabContent,
  TabPane,
} from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import projImg1 from "../assets/img/quizz-app1.png";
import projImg2 from "../assets/img/yogaApp-img1.png";
import projImg22 from "../assets/img/yogaApp-img2.png";
import projImg3 from "../assets/img/projet-img.png";
import projImg4 from "../assets/img/project-img4.png";
import projImg5 from "../assets/img/project-img5.png";
import projImg6 from "../assets/img/projet-img6.png";
import projImg7 from "../assets/img/Screenshot 2026-11-27 182819.png";
import projImg8 from "../assets/img/todolist.png";

export const Projects = () => {
  const projects = [
    {
      title: "Moviepedia",
      description:
        "Création d'une page web dynamique qui récupère et recense les dernières sorties de films, ainsi que leur note, à partir d'une API en ligne.",
      imgURL: projImg7,
      link: "https://zaza28.github.io/MovieApp",
    },
    {
      title: "Argent Bank",
      description:
        "Implémentation du front-end de l'application bancaire Argent Bank, en utilisant React et Redux Toolkit pour la gestion de l'état du système d'authentification.",
      imgURL: projImg5,
      link: "https://github.com/Zaza28/Projet11",
    },
    {
      title: "Yoga App",

      description:
        "Création d'une application de yoga qui permet de créer une routine avec des exercices sur mesure et la durée que l'on souhaite. La logique a été principalement créée avec JavaScript.",
      imgURL: projImg2,
      projImg22,
      link: "https://zaza28.github.io/YogaApp/",
    },
    {
      title: "Quiz App",
      description:
        "Création d'un quiz de quatre questions qui permet de tester ses connaissances en JavaScript et de donner une note totale des réponses choisies dans le quiz.",
      imgURL: projImg1,
      link: "https://zaza28.github.io/QuizzApp/",
    },

    {
      title: "Kasa",
      description:
        "Création de l'application web de location immobilière Kasa avec React.",
      imgURL: projImg4,
      link: "https://github.com/Zaza28/Projet8",
    },
    {
      title: "To Do List",
      description:
        "Création d'une petite application qui permet de lister nos tâches à faire de la journée. Application créée avec JavaScript.",
      imgURL: projImg8,
      link: "https://zaza28.github.io/todolist/",
    },

    {
      title: "Sophie Bluel",
      description:
        "Création d'une page web dynamique pour le site internet d'une architecte d'intérieur Sophie Bluel.",
      imgURL: projImg6,
      link: "https://zaza28.github.io/Projet6b/",
    },
    {
      title: "Nina Carducci",
      description:
        "Optimisation du référencement SEO du site de la photographe Nina Carducci.",
      imgURL: projImg3,
      link: "https://zaza28.github.io/ninacarducci/",
    },
  ];

  return (
    <section className="project" id="project">
      <Container>
        <TabContainer id="projects-tabs" defaultActiveKey="first">
          <h2>Projects</h2>
          <p>Mes projets de développement front-end.</p>
          <TabContent>
            <TabPane eventKey="first" className="projects-list">
              {projects.map((project, index) => {
                return <ProjectCard key={index} {...project} />;
              })}
            </TabPane>
          </TabContent>
        </TabContainer>
      </Container>
    </section>
  );
};
