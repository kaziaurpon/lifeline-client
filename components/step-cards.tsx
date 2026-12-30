"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ClipboardList, HandHeart, Search } from "lucide-react";

const steps = [
  {
    icon: HandHeart,
    n: "01",
    title: "Become a donor",
    text: "Create your donor profile and share your blood group and location.",
    href: "/register",
    link: "Join the network",
  },
  {
    icon: Search,
    n: "02",
    title: "Find a donor",
    text: "Search by blood group and location to find a potential match.",
    href: "/search",
    link: "Search donors",
  },
  {
    icon: ClipboardList,
    n: "03",
    title: "Share a request",
    text: "Explore current requests or create one when someone needs blood.",
    href: "/donation-requests",
    link: "View requests",
  },
];

export function StepCards() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="steps-grid">
      {steps.map(({ icon: Icon, ...step }, index) => (
        <motion.div
          key={step.n}
          initial={reduceMotion ? false : { opacity: 1, y: 14 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: index * 0.07, ease: "easeOut" }}
          style={{ height: "100%" }}
        >
          <Link className="step-card" href={step.href}>
            <div className="card-top">
              <span className="icon-box">
                <Icon size={23} strokeWidth={1.7} />
              </span>
              <span className="card-number">{step.n} / 03</span>
            </div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            <span className="text-link">
              {step.link} <ArrowUpRight size={16} />
            </span>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
