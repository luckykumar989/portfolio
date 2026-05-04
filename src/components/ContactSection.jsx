import { useState } from "react";
import Container from "./Container";
import SectionHeading from "./SectionHeading";

const initialFormState = {
  name: "",
  email: "",
  message: "",
};

function ContactSection({ email, socials }) {
  const [formData, setFormData] = useState(initialFormState);
  const [status, setStatus] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(`Portfolio enquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setStatus("Your message is ready in your email client.");
    setFormData(initialFormState);
  };

  return (
    <section id="contact" className="bg-slate-50/70 dark:bg-slate-950">
      <Container className="py-16 sm:py-20">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something thoughtful together."
          description="Whether it is a frontend role, a collaborative project, or a freelance conversation, I'm always happy to connect."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">
            <form className="grid gap-4" onSubmit={handleSubmit}>
              <label className="grid gap-2 text-sm text-stone-700 dark:text-slate-200">
                Name
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-stone-950 outline-none transition-colors duration-200 focus:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  placeholder="Your name"
                />
              </label>

              <label className="grid gap-2 text-sm text-stone-700 dark:text-slate-200">
                Email
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-stone-950 outline-none transition-colors duration-200 focus:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  placeholder="you@example.com"
                />
              </label>

              <label className="grid gap-2 text-sm text-stone-700 dark:text-slate-200">
                Message
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-stone-950 outline-none transition-colors duration-200 focus:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  placeholder="Tell me a bit about your project or opportunity."
                />
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-xl bg-stone-900 px-5 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-stone-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-300 sm:w-auto"
              >
                Send Message
              </button>
            </form>

            {status ? <p className="mt-4 text-sm text-stone-500 dark:text-slate-400">{status}</p> : null}
          </div>

          <div className="grid gap-4">
            <div className="rounded-3xl border border-sky-100 bg-sky-50 p-6 shadow-sm dark:border-sky-900 dark:bg-sky-950/50 dark:shadow-black/20">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500 dark:text-slate-400">Email</p>
              <a
                href={`mailto:${email}`}
                className="mt-3 inline-block text-lg font-semibold text-stone-950 transition-colors duration-200 hover:text-stone-600 dark:text-slate-50 dark:hover:text-sky-300"
              >
                {email}
              </a>
              <p className="mt-3 text-sm leading-6 text-stone-600 dark:text-slate-300">
                Prefer direct communication? Reach out anytime and I'll get back as soon as I can.
              </p>
            </div>

            <div className="rounded-3xl border border-emerald-100 bg-emerald-50/60 p-6 shadow-sm dark:border-emerald-900 dark:bg-emerald-950/40 dark:shadow-black/20">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500 dark:text-slate-400">Socials</p>
              <div className="mt-5 grid gap-3">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-white/80 bg-white/80 px-4 py-4 text-sm font-medium text-stone-700 transition-colors duration-200 hover:bg-white hover:text-stone-950 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-slate-50"
                  >
                    <span>{social.label}</span>
                    <span>Visit</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ContactSection;
