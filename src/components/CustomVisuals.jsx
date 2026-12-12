import React from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Database,
  HeartHandshake,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';

export function ProjectPreviewMockup({ projectId, playing = true }) {
  if (projectId === 'spark') {
    return (
      <div className="project-mockup-shell relative min-h-[15rem] w-full overflow-hidden rounded-2xl p-4 sm:p-5">
        {playing && <div className="project-reel-scan" />}
        <div className="mb-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF2E88]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#00D4FF]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F8FAFC]/40" />
          </div>
          <span className="rounded-full border border-[#00D4FF]/35 bg-[#00D4FF]/15 px-3 py-0.5 font-mono-code text-[10px] text-[#00D4FF]">
            spark.react.ui
          </span>
        </div>

        <motion.div
          animate={playing ? { y: [0, -2, 0] } : {}}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="rounded-xl border border-[#00D4FF]/25 bg-[#06070B]/90 p-3"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2 text-xs font-semibold text-[#F8FAFC]">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#FF2E88]" />
              <span className="truncate">Find Top Freelance Talent</span>
            </div>
            <motion.div
              animate={playing ? { scale: [1, 1.06, 1] } : {}}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="flex shrink-0 items-center gap-1 rounded-lg bg-gradient-to-r from-[#00D4FF] to-[#FF2E88] px-2.5 py-1 text-[10px] font-bold text-[#F8FAFC]"
            >
              <Search className="h-2.5 w-2.5" />
              Explore
            </motion.div>
          </div>
        </motion.div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          {[
            { role: 'React Developer', tag: 'Frontend', delay: 0 },
            { role: 'UI Designer', tag: 'Marketplace', delay: 0.4 },
          ].map((item) => (
            <motion.div
              key={item.role}
              animate={playing ? { y: [0, -4, 0] } : {}}
              transition={{ duration: 3, delay: item.delay, repeat: Infinity, ease: 'easeInOut' }}
              className="rounded-xl border border-[#00D4FF]/20 bg-[#0B0D14]/90 p-3"
            >
              <Briefcase className="h-4 w-4 text-[#00D4FF]" />
              <div className="mt-2 truncate text-xs font-semibold text-[#F8FAFC]">{item.role}</div>
              <div className="mt-1 inline-block rounded bg-[#FF2E88]/20 px-2 py-0.5 font-mono-code text-[9.5px] text-[#FF2E88]">
                {item.tag}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (projectId === 'student-management-system') {
    return (
      <div className="project-mockup-shell relative min-h-[15rem] w-full overflow-hidden rounded-2xl p-4 sm:p-5">
        {playing && <div className="project-reel-scan" />}
        <div className="mb-3.5 flex items-center justify-between gap-2 border-b border-[#00D4FF]/25 pb-2.5">
          <span className="truncate font-mono-code text-[11px] font-semibold text-[#F8FAFC]">
            StudentManagement.exe
          </span>
          <span className="shrink-0 rounded bg-[#FF2E88]/20 px-2.5 py-0.5 font-mono-code text-[9.5px] text-[#FF2E88]">
            .NET WinForms
          </span>
        </div>

        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-4 space-y-1.5 rounded-xl border border-[#00D4FF]/20 bg-[#06070B]/90 p-2">
            {['Dashboard', 'Students', 'Records', 'SQL Sync'].map((nav, i) => (
              <motion.div
                key={nav}
                animate={playing && i === 1 ? { opacity: [0.8, 1, 0.8] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
                className={`truncate rounded-md px-2 py-1 text-[10px] ${
                  i === 1
                    ? 'bg-gradient-to-r from-[#00D4FF]/25 to-[#FF2E88]/25 font-semibold text-[#F8FAFC]'
                    : 'text-[#94A3B8]'
                }`}
              >
                {nav}
              </motion.div>
            ))}
          </div>

          <div className="col-span-8 space-y-2.5">
            <div className="flex items-center justify-between rounded-xl border border-[#00D4FF]/20 bg-[#0B0D14]/90 px-3 py-2">
              <span className="flex items-center gap-1.5 text-[11px] text-[#F8FAFC]">
                <Users className="h-3.5 w-3.5 shrink-0 text-[#FF2E88]" />
                <span className="truncate">Student Directory</span>
              </span>
              <Database className="h-3.5 w-3.5 shrink-0 text-[#00D4FF]" />
            </div>

            <div className="space-y-1.5 rounded-xl border border-[#00D4FF]/20 bg-[#06070B]/90 p-2.5 font-mono-code text-[10px]">
              <div className="flex justify-between text-[#00D4FF]">
                <span>ID</span>
                <span>STUDENT</span>
                <span>COURSE</span>
              </div>
              <motion.div
                animate={playing ? { x: [0, 3, 0] } : {}}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="flex justify-between text-[#F8FAFC]/90"
              >
                <span>#101</span>
                <span>Record A</span>
                <span className="text-[#FF2E88]">BCA</span>
              </motion.div>
              <div className="flex justify-between text-[#F8FAFC]/80">
                <span>#102</span>
                <span>Record B</span>
                <span className="text-[#00D4FF]">BCA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'moneytrack') {
    return (
      <div className="project-mockup-shell relative min-h-[15rem] w-full overflow-hidden rounded-2xl p-4 sm:p-5">
        {playing && <div className="project-reel-scan" />}
        <div className="mb-3.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold text-[#F8FAFC]">
            <HeartHandshake className="h-4 w-4 text-[#FF2E88]" />
            MoneyTrack Ledger
          </span>
          <span className="rounded bg-[#00D4FF]/20 px-2.5 py-0.5 font-mono-code text-[9.5px] text-[#00D4FF]">
            Planned Full Stack
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[#00D4FF]/25 bg-[#06070B]/90 p-3">
            <div className="text-[10px] text-[#94A3B8]">Transparency</div>
            <div className="mt-1 flex items-center gap-1.5 text-xs font-bold text-[#00D4FF]">
              <ShieldCheck className="h-4 w-4 text-[#FF2E88]" />
              Verified Flow
            </div>
          </div>
          <div className="rounded-xl border border-[#00D4FF]/25 bg-[#06070B]/90 p-3">
            <div className="text-[10px] text-[#94A3B8]">Architecture</div>
            <div className="mt-1 font-mono-code text-xs font-bold text-[#FF2E88]">
              React + ASP.NET
            </div>
          </div>
        </div>

        <div className="mt-3 rounded-xl border border-[#00D4FF]/20 bg-[#0B0D14]/90 p-3 font-mono-code text-[10px]">
          <div className="flex justify-between text-[#94A3B8]">
            <span>Donor → Fund Allocation</span>
            <span className="text-[#00D4FF]">SQL Audited</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              animate={playing ? { width: ['35%', '85%', '60%', '85%'] } : {}}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full rounded-full bg-gradient-to-r from-[#00D4FF] to-[#FF2E88]"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-mockup-shell relative min-h-[15rem] w-full overflow-hidden rounded-2xl p-4 sm:p-5">
      {playing && <div className="project-reel-scan" />}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-lg border border-[#00D4FF]/35 bg-[#06070B] px-2.5 py-1 font-mono-code text-[10px] text-[#00D4FF]">
          /Students/Index
        </span>
        <div className="flex items-center gap-1.5">
          <motion.span
            animate={playing ? { scale: [1, 1.07, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center gap-1 rounded-md bg-gradient-to-r from-[#00D4FF] to-[#FF2E88] px-2 py-0.5 text-[10px] font-bold text-[#F8FAFC]"
          >
            <Plus className="h-2.5 w-2.5" /> Create
          </motion.span>
          <span className="rounded-md bg-[#00D4FF]/20 px-2 py-0.5 text-[10px] font-semibold text-[#F8FAFC]">
            ASP.NET MVC
          </span>
        </div>
      </div>

      <div className="rounded-xl border border-[#00D4FF]/20 bg-[#06070B]/90 p-3 font-mono-code text-[10.5px]">
        <div className="mb-2 grid grid-cols-4 border-b border-white/10 pb-1 text-[#94A3B8]">
          <span>Record</span>
          <span>State</span>
          <span>DB</span>
          <span className="text-right">Actions</span>
        </div>
        {[
          { id: 'STU-01', status: 'Active', color: '#00D4FF' },
          { id: 'STU-02', status: 'Synced', color: '#FF2E88' },
          { id: 'STU-03', status: 'Updated', color: '#00D4FF' },
        ].map((row) => (
          <div key={row.id} className="grid grid-cols-4 items-center py-1 text-[#F8FAFC]">
            <span>{row.id}</span>
            <span style={{ color: row.color }}>{row.status}</span>
            <span className="text-[#94A3B8]">SQL</span>
            <div className="flex justify-end gap-1 text-[9px]">
              <span className="rounded bg-[#00D4FF]/25 px-1.5 py-0.5 text-[#00D4FF]">Edit</span>
              <span className="rounded bg-[#FF2E88]/25 px-1.5 py-0.5 text-[#FF2E88]">View</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
