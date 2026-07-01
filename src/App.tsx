import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import Logo from "/fm.png"
import Fletcher from "/lawyer.jpg"

const practiceAreas = [
  {
    title: "criminal law:",
    bg: "bg-yellow-200",
    textColor: "text-zinc-600",
    description:
      "Criminal Appeals, Drug Crimes, Expungement, Fraud, Gun Crimes, Internet Crimes, Sex Crimes, Theft, Violent Crimes",
  },
  {
    title: "finance law",
    bg: "bg-cyan-200",
    textColor: "text-zinc-600",
    description:
      "Counterfeiting, Bankruptcy Fraud, Ponzi Schemes and Investment Fraud, Identity Theft, Tax Evasion, Money Laundering, Embezzlement",
  },
  {
    title: "real estate law",
    bg: "bg-orange-200",
    textColor: "text-zinc-600",
    description:
      "Real estate escrow fraud, Real estate investment fraud, Property flipping fraud Real estate broker fraud, Title fraud",
  },
  {
    title: "Business law",
    bg: "bg-purple-200",
    textColor: "text-zinc-600",
    description:
      "We assist clients in matters concerning notably sales law, contract law, employment law, corporate law, acquitents creditors rights and dispute resolution",
  },
];

const legalTeam = [
  {
    name: "Michael Fletcher",
    image: "michael_f.jpeg",
    position: "center center",
    practice: "Criminal Law, Real Estate Law, Finance Law",
  },
  {
    name: "John Daniel Richardson",
    image: "john_richardson.jpeg",
    position: "center top",
    practice: "Corporate Law, Business Law, Insolvency Law",
  },
  {
    name: "Francesca Roussels",
    image: "woman_lawyer1.jpg",
    position: "30% center",
    practice: "Real Estate Law, Inheritance Law",
  },
  {
    name: "Olivia Smith",
    image: "woman_lawyer2.jpg",
    position: "center top",
    practice: "Criminal Law, General Law",
  },
];

const navLinks = [
  { label: "home", href: "#home" },
  { label: "business", href: "#business" },
  { label: "legal team", href: "#coworkers" },
  { label: "contact", href: "#contact" },
];

const iconPersonPath =
  "M117.9 62.4c-16.8-5.6-25.8-23.7-20.2-40.5s23.7-25.8 40.5-20.2l113 37.7C265 15.8 290.7 0 320 0c44.2 0 80 35.8 80 80c0 3-.2 5.9-.5 8.8l122.6 40.9c16.8 5.6 25.8 23.7 20.2 40.5s-23.7 25.8-40.5 20.2L366.4 145.2c-4.5 3.2-9.3 5.9-14.4 8.2V480c0 17.7-14.3 32-32 32H128c-17.7 0-32-14.3-32-32s14.3-32 32-32H288V153.3c-21-9.2-37.2-27-44.2-49l-125.9-42zM200.4 288L128 163.8 55.6 288H200.4zM128 384C65.1 384 12.8 350 2 305.1c-2.6-11 1-22.3 6.7-32.1l95.2-163.2c5-8.6 14.2-13.8 24.1-13.8s19.1 5.3 24.1 13.8l95.2 163.2c5.7 9.8 9.3 21.1 6.7 32.1C243.2 350 190.9 384 128 384zm382.8-92.2L438.4 416H583.3L510.8 291.8zm126 141.3C626 478 573.7 512 510.8 512s-115.2-34-126-78.9c-2.6-11 1-22.3 6.7-32.1l95.2-163.2c5-8.6 14.2-13.8 24.1-13.8s19.1 5.3 24.1 13.8l95.2 163.2c5.7 9.8 9.3 21.1 6.7 32.1z";

// Where client messages should be sent. Update this to the firm's inbox.
const RECIPIENT_EMAIL = "Michaelfletcherconsultinglawfirm@outlook.com";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const emptyForm: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

function ChatButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open message form"
      className="flex items-center justify-center w-[38px] h-[38px] sm:w-[42px] sm:h-[42px] rounded-full bg-yellow-600 text-white hover:bg-yellow-700 transition-colors shrink-0"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px]"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8-1.06 0-2.077-.16-3.02-.457L3 21l1.502-4.505A7.947 7.947 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
    </button>
  );
}

interface ChatFormModalProps {
  open: boolean;
  onClose: () => void;
}

function ChatFormModal({ open, onClose }: ChatFormModalProps) {
  const [formData, setFormData] = useState<ContactFormData>(emptyForm);
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [submitted, setSubmitted] = useState(false);

  // Lock background scroll while the modal is open.
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape key.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleChange = (
    field: keyof ContactFormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const nextErrors: Partial<ContactFormData> = {};
    if (!formData.name.trim()) nextErrors.name = "Name is required";
    if (!formData.email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      nextErrors.email = "Enter a valid email";
    }
    if (!formData.phone.trim()) nextErrors.phone = "Phone number is required";
    if (!formData.message.trim()) nextErrors.message = "Message is required";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    // No backend is wired up here. This opens the visitor's email client
    // with the message pre-filled. Swap this out for a real API call
    // (e.g. EmailJS, Formspree, or your own /api/contact endpoint) when
    // you're ready to send messages without leaving the page.
    const subject = encodeURIComponent(`New message from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setFormData(emptyForm);
    setErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[50] flex items-end sm:items-center justify-center">
      <div
        className="absolute inset-0 bg-gray-900/70"
        onClick={handleClose}
      />

      <div className="relative z-[51] w-full sm:w-[90%] sm:max-w-[440px] max-h-[92vh] overflow-y-auto bg-white rounded-t-2xl sm:rounded-2xl shadow-xl p-[24px] sm:p-[28px]">
        <div className="flex items-start justify-between mb-[16px]">
          <div>
            <span className="block text-[18px] sm:text-[20px] font-[600] text-gray-800">
              Send us a message
            </span>
            <span className="block text-[12px] sm:text-[13px] text-zinc-500 mt-[2px]">
              We usually respond within one business day.
            </span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close form"
            className="text-zinc-400 hover:text-zinc-700 transition-colors shrink-0"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center text-center gap-[10px] py-[20px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-[42px] h-[42px] text-yellow-600"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
            <span className="text-[15px] font-[600] text-gray-800">
              Your email app should now be open
            </span>
            <p className="text-[13px] text-zinc-500 max-w-[300px]">
              Please review and send the pre-filled email to reach our team
              at {RECIPIENT_EMAIL}.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-[10px] px-[20px] py-[10px] rounded-md bg-yellow-600 text-white text-[14px] hover:bg-yellow-700 transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-[14px]">
            <div className="flex flex-col gap-[4px]">
              <label htmlFor="cf-name" className="text-[12px] uppercase tracking-[.5px] text-zinc-500">
                Full name
              </label>
              <input
                id="cf-name"
                type="text"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="John Doe"
                className={`w-full border rounded-md px-[12px] py-[10px] text-[14px] outline-none focus:ring-2 focus:ring-yellow-600 ${errors.name ? "border-red-400" : "border-zinc-300"
                  }`}
              />
              {errors.name && (
                <span className="text-[12px] text-red-500">{errors.name}</span>
              )}
            </div>

            <div className="flex flex-col gap-[4px]">
              <label htmlFor="cf-email" className="text-[12px] uppercase tracking-[.5px] text-zinc-500">
                Email address
              </label>
              <input
                id="cf-email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="john@example.com"
                className={`w-full border rounded-md px-[12px] py-[10px] text-[14px] outline-none focus:ring-2 focus:ring-yellow-600 ${errors.email ? "border-red-400" : "border-zinc-300"
                  }`}
              />
              {errors.email && (
                <span className="text-[12px] text-red-500">{errors.email}</span>
              )}
            </div>

            <div className="flex flex-col gap-[4px]">
              <label htmlFor="cf-phone" className="text-[12px] uppercase tracking-[.5px] text-zinc-500">
                Phone number
              </label>
              <input
                id="cf-phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="+1 (555) 000-0000"
                className={`w-full border rounded-md px-[12px] py-[10px] text-[14px] outline-none focus:ring-2 focus:ring-yellow-600 ${errors.phone ? "border-red-400" : "border-zinc-300"
                  }`}
              />
              {errors.phone && (
                <span className="text-[12px] text-red-500">{errors.phone}</span>
              )}
            </div>

            <div className="flex flex-col gap-[4px]">
              <label htmlFor="cf-message" className="text-[12px] uppercase tracking-[.5px] text-zinc-500">
                Message
              </label>
              <textarea
                id="cf-message"
                rows={4}
                value={formData.message}
                onChange={(e) => handleChange("message", e.target.value)}
                placeholder="Tell us briefly about your case..."
                className={`w-full border rounded-md px-[12px] py-[10px] text-[14px] outline-none focus:ring-2 focus:ring-yellow-600 resize-none ${errors.message ? "border-red-400" : "border-zinc-300"
                  }`}
              />
              {errors.message && (
                <span className="text-[12px] text-red-500">{errors.message}</span>
              )}
            </div>

            <button
              type="submit"
              className="mt-[6px] w-full px-[20px] py-[12px] rounded-md bg-yellow-600 text-white text-[14px] font-[600] hover:bg-yellow-700 transition-colors"
            >
              Send message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showFullBio, setShowFullBio] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [position, setPosition] = useState(0);


  useEffect(() => {
    const handleScroll = () => {
      setPosition(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [])

  return (
    <main className="font-sans">
      {/* header */}
      <header className={`fixed w-full z-[11] ${position > 0 ? "bg-gray-800/90 backdrop-blur-sm" : "bg-transparent"}`}>
        <div className="max-w-[1100px] w-[90%] mx-auto py-[16px] sm:py-[20px] flex justify-between items-center gap-[10px]">
          <div className="uppercase text-[12px] font-[600] tracking-[1px] text-white flex flex-col">
            <a href="/">
              <img src={Logo} alt="Logo" className="w-37.5 md:w48" />
            </a>

          </div>

          <nav className="text-[14px] capitalize hidden md:flex gap-[20px] text-white">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-[10px] sm:gap-[12px]">
            <a
              href="#contact"
              className="p-[10px_20px] rounded-md bg-yellow-600 text-white hidden md:block"
            >
              Get a lawyer
            </a>

            <ChatButton onClick={() => setChatOpen(true)} />

            {/* hamburger / close */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="md:hidden"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-6 h-6 text-white"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18 18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-6 h-6 text-white"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 9h16.5m-16.5 6.75h16.5"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      {menuOpen && (
        <aside className="fixed w-full h-screen z-[9]">
          <div
            className="w-full h-full absolute inset-0 bg-gray-800 opacity-[.8]"
            onClick={() => setMenuOpen(false)}
          />
          <div className="h-[60px] sm:h-[65.25px] md:h-[84px]" />
          <nav className="relative z-[10]">
            <div className="w-[95%] mx-auto bg-white p-[10px] flex flex-col items-start gap-[5px] capitalize text-[14px]">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}

              <a
                href="#contact"
                className="p-[10px_20px] rounded-md bg-yellow-600 text-white"
                onClick={() => setMenuOpen(false)}
              >
                Get a lawyer
              </a>
            </div>
          </nav>
        </aside>
      )}

      {/* chat / message form modal */}
      <ChatFormModal open={chatOpen} onClose={() => setChatOpen(false)} />

      {/* hero */}
      <section
        style={{
          backgroundImage: "url(law.jpg)",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
        className="relative h-[380px] sm:h-[420px] md:h-[70vh] after:absolute after:content-[''] after:inset-0 after:bg-gray-800 after:opacity-[.8] flex justify-center items-center"
        id="home"
      >
        <div className="relative z-[2] flex flex-col items-center gap-[10px] px-[16px]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 512"
            className="w-[32px] h-[32px] sm:w-[40px] sm:h-[40px] fill-yellow-600"
          >
            <path d={iconPersonPath} />
          </svg>
          <span className="text-[22px] sm:text-[28px] md:text-[35px] text-white text-center">
            On your side
          </span>
          <p className="text-zinc-300 text-center text-[12px] sm:text-[13px] md:text-[14px] max-w-[800px] w-[90%] leading-[1.6]">
            Criminal Defense Attorney <b>Michael L Fletcher</b>, is a former
            prosecutor at the Manhattan District Attorney&apos;s Office with a
            practice conveniently located in midtown Manhattan...{" "}
            <a href="#profession" className="underline text-yellow-600">
              Continue reading
            </a>
          </p>
        </div>
      </section>

      {/* about */}
      <section className="h-auto w-full bg-white" id="profession">
        <div className="h-full grid grid-cols-1 md:grid-cols-2">
          <div className="w-full h-full bg-gray-200 flex flex-col md:flex-row justify-center items-center py-[30px] md:py-0">

            {!showFullBio ? <div className="flex flex-col max-w-[400px] w-[90%] gap-[10px] py-[20px] md:py-[0]">
              <span className="text-[26px] sm:text-[32px] md:text-[50px] leading-[1.1]">
                About Michael Fletcher:
              </span>
              <p
                className="text-[14px] md:text-[16px] text-zinc-500"
                id="business"
              >
                While working for the District Attorney, Mr. Fletcher handled
                thousands of cases, litigated hundreds of motions, and
                conducted numerous trials. His primary practice areas include
                Criminal Defense, DWI / DUI defense, and desk appearance
                tickets.
              </p>

              {!showFullBio && (
                <span
                  className="text-[14px] cursor-pointer hover:underline"
                  onClick={() => setShowFullBio(true)}
                >
                  Read more &gt;
                </span>
              )}
            </div> : <div className="flex flex-col max-w-[400px] w-[90%] gap-[10px] py-[20px] md:py-[0]">
              <p className="text-[14px] md:text-[16px] text-zinc-500">
                Since leaving the District Attorney&apos;s Office, Mr.
                Fletcher has successfully defended over a thousand clients
                in the New York City area from a wide range of charges
                including shoplifting, burglary, grand larceny, DWI, and
                criminal sale of a controlled substance. Drawing from years
                of experience both in and out of the courtroom, Mr.
                Fletcher will work tirelessly to get you what you are
                entitled to. When you meet with Mr. Fletcher, he will give
                you a frank overview of the situation you are facing,
                explore your legal options, formulate a winning strategy
                and help you choose the right course of action.
              </p>

              <span
                className="text-[14px] cursor-pointer hover:underline"
                onClick={() => setShowFullBio(false)}
              >
                Read less &gt;
              </span>
            </div>}



          </div>
          <img
            src={Fletcher}
            alt="Michael Fletcher"
            className="w-full h-[260px] sm:h-[320px] md:h-full object-cover"
          />
        </div>
      </section>

      {/* practice areas */}
      <section>
        <div className="max-w-[1200px] w-[90%] mx-auto py-[20px] md:py-[60px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[10px]">
            {practiceAreas.map((area) => (
              <div key={area.title} className={`shadow p-[20px] ${area.bg}`}>
                <span className="font-[600] uppercase text-[12px] leading-[1]">
                  {area.title}
                </span>
                <p className={`${area.textColor} text-[14px]`}>
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* legal team */}
      <section id="coworkers">
        <div
          className="h-[220px] sm:h-[250px] md:h-[300px] relative w-full after:absolute after:inset-0 after:bg-gray-800 after:opacity-[.8] flex justify-center items-center"
          style={{
            backgroundImage: "url(lawyers.jpg)",
            backgroundPosition: "top",
            backgroundSize: "cover",
            backgroundAttachment: "fixed",
          }}
        >
          <div className="relative z-[2] flex flex-col items-center px-[16px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 512"
              className="w-[32px] h-[32px] sm:w-[40px] sm:h-[40px] fill-yellow-600"
            >
              <path d={iconPersonPath} />
            </svg>
            <span className="text-[20px] sm:text-[28px] md:text-[35px] text-white inline-block text-center leading-[1.1] mt-[10px]">
              Michael Fletcher <br /> And His Legal Team
            </span>
          </div>
        </div>

        <div className="max-w-[1200px] w-[90%] mx-auto py-[30px] md:py-[60px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-[20px]">
          {legalTeam.map((member) => (
            <div
              key={member.name}
              className="relative cursor-pointer w-full h-[300px] sm:h-[350px] md:h-[450px] p-[20px] group after:absolute after:inset-0 after:bg-gray-800 after:opacity-[0.6] after:z-[1] hover:after:opacity-[.9]"
              style={{
                backgroundImage: `url(${member.image})`,
                backgroundPosition: member.position,
                backgroundSize: "cover",
              }}
            >
              <div className="relative z-[2]">
                <span className="text-[12px] text-white font-[600] inline-block mb-[10px] uppercase">
                  {member.name}
                </span>
                <p className="text-white text-[12px] font-[300]">
                  {member.practice}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* footer */}
      <footer className="bg-gray-800" id="contact">
        <div className="py-[40px] md:py-[60px] max-w-[1200px] w-[90%] mx-auto grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-[20px]">
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[20px] md:gap-[100px] mb-[10px]">
              <p className="text-white text-[14px]">
                <b className="text-zinc-400 italic">A: </b>1700 Broadway,{" "}
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;NY 10019, USA
                <br />
                <b className="text-zinc-400 italic">T: </b> +1 (838) 900 2735{" "}
                <br />
                <b className="text-zinc-400 italic">E: </b>
                <span>Michaelfletcherconsultinglawfirm@outlook.com</span>
              </p>

              <p className="text-white text-[14px]">
                <b className="text-zinc-400 italic">A: </b>30 Crown Place,{" "}
                <br />
                Earl Street London <br />
                ENG EC2A 4ES <br />
              </p>
            </div>
          </div>

          <div className="w-full h-[220px] sm:h-[260px] md:h-[300px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d405689.30636006757!2d-122.37074380876837!3d37.402891530350736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb68ad0cfc739%3A0x7eb356b66bd4b50e!2sSilicon%20Valley%2C%20CA%2C%20USA!5e0!3m2!1sen!2sng!4v1714591079604!5m2!1sen!2sng"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Office location map"
            />
          </div>
        </div>
      </footer>
    </main>
  );
}