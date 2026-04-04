import React from 'react';
import { motion } from 'framer-motion';
import '../../styles/dashboard-tokens.css';

export default function DashboardLayout({
  topNav,
  sideRail,
  hero,
  overviewSection,
  lowerSection,
  profileMenu,
}) {
  return (
    <div className="lumi-dash-app min-h-screen bg-[var(--lumi-dash-bg)] px-4 py-5 text-[var(--lumi-dash-text)] transition-colors duration-300 md:px-6 md:py-6 lg:px-8 lg:py-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="lumi-dash-shell-content mx-auto flex w-full max-w-[1320px] flex-col gap-6"
      >
        {topNav}

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <section className="flex flex-col gap-6">
            {hero}
            {overviewSection}
            {lowerSection}
          </section>

          <aside className="flex flex-col gap-6">{sideRail}</aside>
        </div>
      </motion.div>

      {profileMenu}
    </div>
  );
}
