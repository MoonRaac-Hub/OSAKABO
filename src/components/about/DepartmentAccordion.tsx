import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Users } from 'lucide-react';
import type { DepartmentItem } from '../../types';
import { SilhouetteAvatar } from '../ui/SilhouetteAvatar';
import { ACCORDION_TRANSITION, CINEMATIC_EASE } from '../motion/motionConfig';

interface DepartmentAccordionProps {
  departments: DepartmentItem[];
  expandedId: string | null;
  onToggle: (id: string) => void;
}

export function DepartmentAccordion({
  departments,
  expandedId,
  onToggle,
}: DepartmentAccordionProps) {
  return (
    <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
      {departments.map((dept) => {
        const isOpen = expandedId === dept.id;
        return (
          <div key={dept.id} className="bg-[#0B0C0F]/60">
            <h3>
            <button
              type="button"
              onClick={() => onToggle(dept.id)}
              aria-expanded={isOpen}
              aria-controls={`panel-${dept.id}`}
              className={`group flex w-full items-start justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8 py-6 sm:py-7 text-left transition-colors duration-200 ${
                isOpen ? 'bg-[#111316]' : 'hover:bg-[#111316]/60'
              }`}
            >
              <span className="flex items-start gap-4 sm:gap-6 min-w-0">
                <span
                  className={`mt-0.5 inline-flex min-w-[44px] sm:min-w-[54px] shrink-0 items-center justify-center rounded-full border px-2.5 py-1 font-display text-[11px] sm:text-xs font-bold tracking-[0.12em] uppercase transition-colors ${
                    isOpen
                      ? 'border-[#FF690D] bg-[#FF690D] text-[#08090B]'
                      : dept.isCore
                      ? 'border-[#FF690D]/45 bg-[#FF690D]/10 text-[#FF9A43]'
                      : 'border-white/12 bg-[#16181D] text-[#A5A5A5] group-hover:border-white/25 group-hover:text-[#F5F5F3]'
                  }`}
                >
                  {dept.code}
                </span>

                <span className="block min-w-0">
                  <span className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`font-display text-lg sm:text-2xl font-bold tracking-[-0.02em] transition-colors ${
                        isOpen
                          ? 'text-[#F5F5F3]'
                          : 'text-[#F5F5F3]/92 group-hover:text-[#FF9A43]'
                      }`}
                    >
                      {dept.name}
                    </span>
                    {dept.group === 'MPK' && !dept.isCore && (
                      <span className="font-body text-[10px] font-semibold tracking-[0.18em] uppercase text-[#FF9A43]/85">
                        Komisi {dept.code}
                      </span>
                    )}
                  </span>
                  <span className="mt-1.5 block max-w-2xl font-body text-sm leading-relaxed text-[#A5A5A5]">
                    {dept.description}
                  </span>
                </span>
              </span>

              <span className="flex items-center gap-3 sm:gap-4 shrink-0 pt-1">
                {dept.members.some((m) => !m.isPlaceholder) && (
                <span className="hidden md:inline-flex items-center gap-1.5 font-body text-xs text-[#A5A5A5]">
                  <Users aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{dept.members.length} Orang</span>
                </span>
                )}
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full border transition duration-300 ${
                    isOpen
                      ? 'border-[#FF690D]/60 bg-[#FF690D]/15 text-[#FF9A43] rotate-180'
                      : 'border-white/12 bg-[#14161A] text-[#A5A5A5] group-hover:border-white/25 group-hover:text-[#F5F5F3]'
                  }`}
                >
                  <ChevronDown aria-hidden="true" className="h-4.5 w-4.5" />
                </span>
              </span>
            </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`panel-${dept.id}`}
                  key={`panel-${dept.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={ACCORDION_TRANSITION}
                  className="overflow-hidden bg-[#111316]"
                >
                  <div className="border-t border-white/[0.07] px-4 sm:px-6 lg:px-8 pt-6 pb-8">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                      <p className="font-body text-[11px] font-semibold tracking-[0.18em] uppercase text-[#FF9A43]">
                        Daftar Pengurus • {dept.name}
                      </p>
                      <p className="font-body text-[11px] text-[#A5A5A5]">
                        {dept.members.every((m) => m.isPlaceholder)
                          ? 'Foto dan nama pengurus belum diumumkan'
                          : `${dept.members.length} Pengurus`}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6 sm:gap-4">
                      {dept.members.map((member, idx) => (
                        <motion.article
                          key={member.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: idx * 0.04,
                            duration: 0.3,
                            ease: CINEMATIC_EASE,
                          }}
                          className="group overflow-hidden border border-white/[0.08] bg-[#0B0C0F] transition-colors hover:border-[#FF690D]/40"
                        >
                          <SilhouetteAvatar
                            src={member.foto}
                            alt={member.nama}
                            slotIndex={idx}
                          />

                          <div className="border-t border-white/[0.07] p-3 sm:p-3.5 space-y-1.5">
                            <div>
                              <h4 className="font-display text-sm font-bold leading-snug text-[#F5F5F3] truncate">
                                {member.nama}
                              </h4>
                              <p className="font-body text-[11px] text-[#FF9A43] truncate">
                                Panggilan: {member.panggilan}
                              </p>
                            </div>
                            <dl className="pt-1.5 border-t border-white/[0.06] space-y-0.5 font-body text-[11px] text-[#A5A5A5]">
                              <div className="flex justify-between gap-2">
                                <dt className="sr-only">Jabatan</dt>
                                <dd className="truncate">{member.jabatan}</dd>
                              </div>
                              <div className="flex justify-between gap-2">
                                <dt className="sr-only">Kelas</dt>
                                <dd className="truncate text-[#A5A5A5]/80">
                                  {member.kelas}
                                </dd>
                              </div>
                            </dl>
                          </div>
                        </motion.article>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
