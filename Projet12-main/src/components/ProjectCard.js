import { Col } from "react-bootstrap";

export const ProjectCard = ({ title, description, imgURL, link }) => {
  return (
    <div className="proj-card">
      {/* Colonne gauche : l'image */}
      <div className="proj-imgbx">
        <img
          src={imgURL}
          alt={title}
          className="image-projet-bx"
          loading="lazy"
        />
        <div className="proj-txtx">
          <h4>{title}</h4>
        </div>
      </div>

      {/* Colonne droite : la description + lien */}
      <div className="proj-desc">
        <h4>{title}</h4>
        <p>{description}</p>
        <a href={link} target="_blank" rel="noreferrer" className="lien-projet">
          Voir le projet
        </a>
      </div>
    </div>
  );
};
