import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import { PolaroidStack } from '../components/PolaroidStack';
import { matesData } from '../data/mates';

export function MatesSection() {
  return (
    <section
      id="mates"
      className="relative py-24 sm:py-32 bg-[#0B1014] border-t border-[rgba(180,200,205,0.12)] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        <SectionHeader
          index="05 / COMPANIONS"
          title="Mates."
          preserveCase
        />

        <Reveal className="pt-2 sm:pt-4">
          <PolaroidStack mates={matesData} />
        </Reveal>
      </div>
    </section>
  );
}
