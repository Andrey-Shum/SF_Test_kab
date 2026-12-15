interface FooterProps {
  activeTasks: number;
  finishedTasks: number;
}

const Footer = ({ activeTasks, finishedTasks }: FooterProps) => {
  return (
    <footer className="app-footer">
      <div className="footer-tasks">
        <span>Active tasks: {activeTasks}</span>
        <span>Finished tasks: {finishedTasks}</span>
      </div>
      <p className="app-footer__text">Kanban board by Andrey, 2026</p>
    </footer>
  );
};

export default Footer;
