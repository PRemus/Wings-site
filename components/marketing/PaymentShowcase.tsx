"use client";

import Localized from "@/components/i18n/Localized";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Wallet } from "lucide-react";
import ProductPhone from "./ProductPhone";
import type { ScreenshotKey } from "@/lib/marketing";
const paymentScreens: {
  screen: ScreenshotKey;
  title: string;
  description: string;
}[] = [
  {
    screen: "packageList",
    title: "Your coaching packages",
    description: "Prices, included features and assigned clients.",
  },
  {
    screen: "packages",
    title: "Your business at a glance",
    description: "Revenue, paying clients and active packages.",
  },
  {
    screen: "paymentHistory",
    title: "Every client's payment history",
    description: "Active packages, past purchases and payment status.",
  },
];
export default function PaymentShowcase() {
  const gallery = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState({
    previous: false,
    next: true,
  });
  useEffect(() => {
    const element = gallery.current;
    if (!element) return;
    const update = () =>
      setAvailable({
        previous: element.scrollLeft > 2,
        next:
          element.scrollLeft + element.clientWidth < element.scrollWidth - 2,
      });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, {
      passive: true,
    });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, []);
  function move(direction: number) {
    const element = gallery.current;
    const first = element?.firstElementChild;
    if (!element || !first) return;
    const step =
      first.getBoundingClientRect().width +
      parseFloat(getComputedStyle(element).columnGap);
    element.scrollBy({
      left: direction * step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }
  return (
    <Localized>
      <section
        id="payments"
        className="payments-showcase"
        aria-labelledby="payments-title"
      >
        <div className="payments-heading reveal">
          <div>
            <p className="section-eyebrow">
              <Wallet size={20} aria-hidden="true" />
              PACKAGES &amp; PAYMENTS
            </p>
            <h2 id="payments-title">Coach. And run a business.</h2>
            <p className="payments-description">
              Create coaching packages and keep an eye on payments. Your
              packages, business overview and each client&apos;s payment
              history, organized alongside your coaching.
            </p>
          </div>
          <div
            className="payments-controls"
            role="group"
            aria-label="Payment screenshots navigation"
          >
            <button
              type="button"
              title="Previous payment screenshot"
              aria-label="Previous payment screenshot"
              aria-controls="payments-gallery"
              disabled={!available.previous}
              onClick={() => move(-1)}
            >
              <ArrowLeft size={19} aria-hidden="true" />
            </button>
            <button
              type="button"
              title="Next payment screenshot"
              aria-label="Next payment screenshot"
              aria-controls="payments-gallery"
              disabled={!available.next}
              onClick={() => move(1)}
            >
              <ArrowRight size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div
          id="payments-gallery"
          ref={gallery}
          className="payments-gallery"
          role="region"
          aria-label="Wings coaching packages and payment screenshots"
          tabIndex={0}
        >
          {paymentScreens.map((item, index) => (
            <figure key={item.screen} className="payment-shot">
              <ProductPhone screen={item.screen} />
              <figcaption>
                <span>0{index + 1}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="payments-provider">Stripe-powered coaching payments</p>
      </section>
    </Localized>
  );
}
