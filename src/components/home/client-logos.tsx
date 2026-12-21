import Image from "next/image";
import { CLIENT_LOGOS } from "@/data/site";
import { Reveal } from "@/components/motion/reveal";

export function ClientLogosSection() {
  return (
    <section
      aria-labelledby="clients-heading"
      className="border-b border-[#E4E7F0] bg-[#F7F8FA] py-12 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <p
            id="clients-heading"
            className="text-center text-[12px] font-semibold uppercase tracking-[0.14em] text-[#525B6F]"
          >
            Clients featured in the Sas It Technology portfolio
          </p>

          <div className="mt-7 grid grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {CLIENT_LOGOS.map((client) => (
              <div
                key={client.id}
                className="group flex h-[86px] items-center justify-center rounded-[18px] border border-[#E4E7F0] bg-white px-5 py-3.5 transition-all duration-200 hover:border-[#4F2FDA]/30 hover:shadow-[0_12px_30px_-20px_rgba(7,15,36,0.2)] last:col-span-2 sm:last:col-span-1"
              >
                <Image
                  src={client.src}
                  alt={client.name}
                  width={client.width}
                  height={client.height}
                  className="max-h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
