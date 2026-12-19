import nuance from "@/assets/nuance.png";
import intesa from "@/assets/intesa.svg";
import reply from "@/assets/reply.png";
import opentech from "@/assets/opentech.svg";
import spindox from "@/assets/spindox.png";
import isybank from "@/assets/isy.png";
import telepass from "@/assets/telepass.png";
import piksel from "@/assets/piksel.png";
import hoc from "@/assets/hoc.png";

type Client = {
  name: string;
  logo: string;
  url: string;
  /** Height in px: the files carry different amounts of padding, so each logo is tuned to look the same size. */
  height: number;
  /** The name is cut out of a filled shape. */
  knockout?: boolean;
};

const clients: Client[] = [
  { name: "Intesa Sanpaolo", logo: intesa, url: "https://www.intesasanpaolo.com", height: 22 },
  { name: "Telepass", logo: telepass, url: "https://www.telepass.com/it", height: 26, knockout: true },
  { name: "Nuance Audio", logo: nuance, url: "https://www.nuanceaudio.com/it-it", height: 30 },
  { name: "Reply", logo: reply, url: "https://www.reply.com/it", height: 30 },
  { name: "isybank", logo: isybank, url: "https://www.isybank.com/it/", height: 20 },
  { name: "Spindox", logo: spindox, url: "https://makeamark.spindox.it", height: 30 },
  { name: "Piksel", logo: piksel, url: "https://piksel.com", height: 24 },
  { name: "Opentech", logo: opentech, url: "https://opentech.com", height: 28 },
  { name: "House of Creators", logo: hoc, url: "https://houseofcreators.com", height: 38 },
];

const Logo = ({ client, hidden = false }: { client: Client; hidden?: boolean }) => (
  <li className="flex shrink-0 items-center pr-12 sm:pr-16" aria-hidden={hidden || undefined}>
    <a
      href={client.url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={hidden ? -1 : undefined}
      className="block rounded transition-opacity hover:opacity-100 [&:hover>img]:opacity-100"
    >
      <img
        src={client.logo}
        alt={client.name}
        style={{ height: client.height }}
        className={`client-logo ${client.knockout ? "client-logo-knockout" : ""} w-auto max-w-[150px] object-contain transition-opacity`}
        loading="lazy"
        draggable={false}
      />
    </a>
  </li>
);

/**
 * The companies I've shipped with, scrolling as one endless strip. The list
 * is drawn twice and moved by exactly half its width, so the loop has no
 * seam. With reduced motion it sits still and wraps instead.
 */
const Clients = () => {
  return (
    <section id="clients" aria-labelledby="clients-title" className="py-14 md:py-16">
      <h2 id="clients-title" className="px-5 text-center text-sm font-medium text-muted-foreground">
        Companies I've shipped apps with
      </h2>

      <div className="client-strip fade-x group mt-8 overflow-hidden motion-reduce:hidden">
        <ul className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {clients.map((client) => (
            <Logo key={client.name} client={client} />
          ))}
          {clients.map((client) => (
            <Logo key={`${client.name}-again`} client={client} hidden />
          ))}
        </ul>
      </div>

      <ul className="client-strip mx-auto mt-8 hidden max-w-4xl flex-wrap items-center justify-center gap-x-10 gap-y-6 px-5 motion-reduce:flex">
        {clients.map((client) => (
          <Logo key={client.name} client={client} />
        ))}
      </ul>
    </section>
  );
};

export default Clients;
