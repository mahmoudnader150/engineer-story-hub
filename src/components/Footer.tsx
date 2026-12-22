import Icon from "@/components/Icon";

const Footer = () => (
  <footer className="border-t bg-lowest/85 backdrop-blur-sm">
    <div className="container-custom label-mono flex flex-col gap-3 py-6 uppercase text-muted-foreground lg:flex-row lg:items-center lg:justify-between">
      <p>© {new Date().getFullYear()} Mahmoud Nader Ali · Software Engineer @ IBM Egypt</p>
      <div className="flex items-center justify-between gap-6">
        <p>Giza, Egypt · Full-Stack · AI Engineering</p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0 })}
          aria-label="Back to top"
          className="flex items-center gap-1 uppercase text-primary transition-colors hover:text-foreground"
        >
          Top
          <Icon name="arrow_upward" size={14} />
        </button>
      </div>
    </div>
  </footer>
);

export default Footer;
