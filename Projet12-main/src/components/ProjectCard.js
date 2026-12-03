export const ProjectCard = ({ title, description, imgURL, link }) => {
  return (
    <div className="proj-card">
      <div className="proj-imgbx">
        <img
          src={imgURL}
          alt={title}
          className="image-projet-bx"
          loading="lazy"
        />
      </div>

      <div className="proj-desc">
        <h4>{title}</h4>
        <p>{description}</p>
        <span className="link-proj-parent">
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="lien-projet"
          >
            Voir le projet
          </a>
        </span>
      </div>
    </div>
  );
};
