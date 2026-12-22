import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import { useToast } from "@/hooks/use-toast";
import { CONTACT_EMAIL, profiles } from "@/data/portfolio-data";

const ContactSection = () => {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
    } catch {
      toast({ title: "Couldn't copy the address", description: `You can write to ${CONTACT_EMAIL}.` });
    }
  };

  return (
    <section id="contact" className="border-t">
      <div className="container-custom grid gap-6 py-16 lg:grid-cols-12">
        <div className="panel flex flex-col justify-between gap-8 p-5 sm:p-8 lg:col-span-7">
          <div className="flex flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.6px] text-sky">04 // Collaborate</p>
            <h2 className="text-balance text-[30px] font-bold leading-9 tracking-[-0.75px] sm:text-4xl sm:leading-[42px]">
              Let's build something reliable, fast, and intelligent together.
            </h2>
            <p className="max-w-[693px] leading-[26px] text-muted-foreground">
              Based in Giza, Egypt and currently engineering full-stack systems at IBM Egypt. Open to engineering
              collaborations, AI architecture discussions, and technical opportunities.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn-primary">
              <Icon name="mail" />
              {CONTACT_EMAIL}
            </a>
            <button type="button" onClick={copyAddress} className="btn-outline">
              <Icon name={copied ? "check" : "content_copy"} />
              <span aria-live="polite">{copied ? "Copied!" : "Copy Address"}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded border bg-raised p-5 sm:p-6 lg:col-span-5">
          <div className="flex flex-col gap-1">
            <p className="label-mono uppercase text-sky">Channels & profiles</p>
            <h3 className="text-xl font-semibold">Find me online</h3>
          </div>
          <ul className="flex flex-col gap-2">
            {profiles.map((profile) => (
              <li key={profile.label}>
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-sm border bg-card p-4 transition-colors hover:border-primary"
                >
                  <span className="flex items-center gap-2 text-sm font-semibold leading-5 tracking-[0.1px]">
                    <Icon
                      name={profile.icon}
                      size={20}
                      className={profile.tone === "sky" ? "text-sky" : "text-primary"}
                    />
                    {profile.label}
                  </span>
                  <span className="label-mono text-muted-foreground">{profile.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
