import { useNavigate, useParams } from "react-router-dom";
import { projects } from "../../data/portfolio";
import ProjectCaseLayout from "./ProjectCaseLayout";
import Cipher from "./Cipher";

// Finds the project whose slug is in the address, such as /projects/cipher-visualizer.
export default function ProjectDetailRouter({ mode = "page" }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <div className="p-12 text-center">
        <p className="mb-4">There is no project at this address.</p>
        <a className="underline" href="/">Go to the home page</a>
      </div>
    );
  }

  return (
    <ProjectCaseLayout
      project={project}
      mode={mode}
      closeLabel={mode === "modal" ? "Close" : "Back to home"}
      onClose={() => (mode === "modal" ? navigate(-1) : navigate("/"))}
      preFeatureSection={project.demo && <Cipher />}
    />
  );
}
