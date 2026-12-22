"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const questions = [
  {
    question: "How do I book an appointment?",
    answer:
      "Choose a service and send your preferred date and time through the booking form. We will confirm with you on WhatsApp.",
  },
  {
    question: "What do services cost?",
    answer: "Message us on WhatsApp and we will help.",
  },
  {
    question: "Can I change or cancel my request?",
    answer: "Message us on WhatsApp and we will help.",
  },
  {
    question: "Is there anything I should prepare?",
    answer: "Message us on WhatsApp and we will help.",
  },
  {
    question: "Where is the studio?",
    answer: "Sundar Marg, Mandi Gali, Pokhara.",
  },
];

export function FaqAccordion() {
  const [openItems, setOpenItems] = useState(
    () => new Set(questions.map((_, index) => index)),
  );
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const firstEffectRef = useRef(true);

  useEffect(() => {
    const panels = panelRefs.current;
    if (firstEffectRef.current) {
      firstEffectRef.current = false;
      panels.forEach((panel, index) => {
        if (panel) panel.hidden = !openItems.has(index);
      });
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    panels.forEach((panel, index) => {
      if (!panel) return;
      gsap.killTweensOf(panel);

      if (openItems.has(index)) {
        panel.hidden = false;
        if (reducedMotion) {
          gsap.set(panel, { clearProps: "height,opacity,overflow" });
        } else {
          gsap.fromTo(
            panel,
            { height: 0, opacity: 0, overflow: "hidden" },
            {
              height: "auto",
              opacity: 1,
              duration: 0.35,
              ease: "power2.out",
              clearProps: "height,opacity,overflow",
            },
          );
        }
      } else if (reducedMotion) {
        panel.hidden = true;
        gsap.set(panel, { clearProps: "height,opacity,overflow" });
      } else {
        gsap.to(panel, {
          height: 0,
          opacity: 0,
          duration: 0.25,
          ease: "power2.inOut",
          onComplete: () => {
            panel.hidden = true;
            gsap.set(panel, { clearProps: "height,opacity,overflow" });
          },
        });
      }
    });

    return () => {
      panels.forEach((panel) => {
        if (panel) gsap.killTweensOf(panel);
      });
    };
  }, [openItems]);

  function toggleItem(index: number) {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  return (
    <div className="faq-list">
      {questions.map((item, index) => (
        <article className="faq-item" key={item.question}>
          <h3>
            <button
              aria-controls={`faq-answer-${index}`}
              aria-expanded={openItems.has(index)}
              className="faq-trigger"
              onClick={() => toggleItem(index)}
              type="button"
            >
              {item.question}
              <span aria-hidden="true" className="faq-indicator" />
            </button>
          </h3>
          <div
            className="faq-answer"
            id={`faq-answer-${index}`}
            ref={(element) => {
              panelRefs.current[index] = element;
            }}
          >
            <p>{item.answer}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
